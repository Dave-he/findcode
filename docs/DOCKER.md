# Docker 部署指南

## 使用 Docker Compose 运行 Ollama

### 前置条件
- Docker 已安装
- Docker Compose 已安装
- （可选）NVIDIA Docker 驱动（用于 GPU 加速）

### 启动 Ollama 服务

```bash
# 启动服务
docker-compose up -d ollama

# 查看日志
docker-compose logs -f ollama

# 停止服务
docker-compose down ollama
```

### 安装模型

```bash
# 进入 Ollama 容器
docker-compose exec ollama bash

# 安装模型
ollama pull codellama:7b

# 退出容器
exit
```

或直接使用 Docker 命令：

```bash
docker exec github-analyzer-ollama ollama pull codellama:7b
```

### 验证服务

```bash
curl http://localhost:11434/api/tags
```

### 构建和运行前端应用

创建 `Dockerfile`：

```dockerfile
FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --production

COPY --from=builder /app/dist ./dist

EXPOSE 5173

CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0"]
```

构建镜像：

```bash
docker build -t github-analyzer:latest .
```

运行容器：

```bash
docker run -d \
  --name github-analyzer \
  -p 5173:5173 \
  --env-file .env \
  github-analyzer:latest
```

### 完整 Docker Compose 部署

更新 `docker-compose.yml`，添加前端服务：

```yaml
version: '3.8'

services:
  ollama:
    image: ollama/ollama:latest
    container_name: github-analyzer-ollama
    ports:
      - "11434:11434"
    volumes:
      - ollama_data:/root/.ollama
    environment:
      - OLLAMA_ORIGINS=*
    restart: unless-stopped
    networks:
      - github-analyzer

  frontend:
    build: .
    container_name: github-analyzer-frontend
    ports:
      - "5173:5173"
    env_file:
      - .env
    depends_on:
      - ollama
    restart: unless-stopped
    networks:
      - github-analyzer

volumes:
  ollama_data:
    driver: local

networks:
  github-analyzer:
    driver: bridge
```

启动所有服务：

```bash
docker-compose up -d
```

访问 http://localhost:5173

### GPU 加速（可选）

如果使用 NVIDIA GPU，确保安装了 NVIDIA Docker：

```bash
# 安装 NVIDIA Container Toolkit
distribution=$(. /etc/os-release;echo $ID$VERSION_ID)
curl -s -L https://nvidia.github.io/nvidia-docker/gpgkey | sudo apt-key add -
curl -s -L https://nvidia.github.io/nvidia-docker/$distribution/nvidia-docker.list | sudo tee /etc/apt/sources.list.d/nvidia-docker.list

sudo apt-get update && sudo apt-get install -y nvidia-container-toolkit
sudo systemctl restart docker
```

验证 GPU 支持：

```bash
docker run --rm --gpus all nvidia/cuda:11.0-base nvidia-smi
```

### 数据持久化

Ollama 模型数据存储在 Docker volume 中，重启容器不会丢失数据。

查看 volumes：

```bash
docker volume ls
```

清理 volumes（⚠️ 谨慎使用）：

```bash
docker-compose down -v
```

### 监控和日志

查看日志：

```bash
# 查看所有日志
docker-compose logs

# 实时查看日志
docker-compose logs -f

# 查看特定服务日志
docker-compose logs ollama
```

进入容器调试：

```bash
# 进入 Ollama 容器
docker-compose exec ollama bash

# 进入前端容器
docker-compose exec frontend sh
```

### 性能优化

1. **使用 GPU**: 取消 `docker-compose.yml` 中的 GPU 配置注释
2. **调整资源限制**: 修改 `deploy` 部分
3. **使用更小的模型**: 安装 `deepseek-coder:6.7b` 而非 `codellama:7b`
4. **增加内存**: Docker 设置中增加容器内存限制

### 备份和恢复

备份模型数据：

```bash
docker run --rm \
  -v ollama_data:/data \
  -v $(pwd):/backup \
  alpine tar czf /backup/ollama-backup.tar.gz /data
```

恢复模型数据：

```bash
docker run --rm \
  -v ollama_data:/data \
  -v $(pwd):/backup \
  alpine tar xzf /backup/ollama-backup.tar.gz
```

### 故障排除

**问题: Ollama 容器无法启动**

```bash
# 查看容器状态
docker-compose ps

# 查看日志
docker-compose logs ollama

# 重启容器
docker-compose restart ollama
```

**问题: 模型下载失败**

```bash
# 手动进入容器下载
docker-compose exec ollama ollama pull codellama:7b

# 或使用代理
docker-compose exec ollama ollama pull codellama:7b
```

**问题: 端口冲突**

修改 `docker-compose.yml` 中的端口映射：

```yaml
ports:
  - "11434:11434"  # 改为 "11435:11434"
```

### 生产部署

对于生产环境，建议：

1. 使用 Nginx 反向代理
2. 配置 HTTPS
3. 使用环境变量管理工具（如 Docker Secrets）
4. 设置自动重启策略
5. 配置日志收集
6. 使用健康检查

示例 Nginx 配置：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5173;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /ollama {
        proxy_pass http://localhost:11434;
        proxy_http_version 1.1;
        proxy_set_header Connection '';
        proxy_buffering off;
        proxy_read_timeout 3600s;
    }
}
```

## 相关资源

- Docker 官方文档: https://docs.docker.com
- Docker Compose 文档: https://docs.docker.com/compose
- Ollama Docker 镜像: https://hub.docker.com/r/ollama/ollama
- NVIDIA Docker: https://github.com/NVIDIA/nvidia-docker
