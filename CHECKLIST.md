# 启动检查清单

使用此清单确保所有配置正确后再启动应用。

## ✅ 环境检查

- [ ] Node.js 18+ 已安装
  ```bash
  node --version  # 应该显示 v18.x.x 或更高
  ```

- [ ] npm 已安装
  ```bash
  npm --version
  ```

- [ ] Git 已安装（可选，用于克隆）
  ```bash
  git --version
  ```

## ✅ 依赖安装

- [ ] 项目依赖已安装
  ```bash
  npm install
  ```

- [ ] 无安装错误
  ```bash
  npm list  # 查看已安装的包
  ```

## ✅ 环境变量配置

- [ ] `.env` 文件已创建
  ```bash
  cp .env.example .env
  ```

- [ ] Supabase URL 已配置
  ```bash
  # .env 文件中
  VITE_SUPABASE_URL=https://your-project.supabase.co
  ```

- [ ] Supabase Anon Key 已配置
  ```bash
  # .env 文件中
  VITE_SUPABASE_ANON_KEY=your-anon-key
  ```

- [ ] （可选）GitHub Token 已配置
  ```bash
  VITE_GITHUB_TOKEN=your_github_token
  ```

## ✅ Supabase 配置

- [ ] Supabase 项目已创建
  - 访问 https://supabase.com/dashboard 创建项目

- [ ] 数据库表已创建
  - 登录 Supabase Dashboard
  - 进入 SQL Editor
  - 执行 `supabase/schema.sql` 中的内容

- [ ] 表结构验证
  ```sql
  SELECT * FROM project_analyses LIMIT 1;
  ```

- [ ] （可选）RLS 策略已配置
  ```sql
  SELECT * FROM pg_policies WHERE tablename = 'project_analyses';
  ```

## ✅ Ollama 配置

### 方式 1: 本地安装

- [ ] Ollama 已安装
  ```bash
  ollama --version
  ```

- [ ] Ollama 服务正在运行
  ```bash
  # 在一个终端启动
  ollama serve

  # 在另一个终端测试
  curl http://localhost:11434/api/tags
  ```

- [ ] Codellama 模型已安装
  ```bash
  ollama pull codellama:7b
  ollama list  # 应该看到 codellama:7b
  ```

- [ ] 模型可以正常使用
  ```bash
  curl http://localhost:11434/api/generate -d '{
    "model": "codellama:7b",
    "prompt": "Hello",
    "stream": false
  }'
  ```

### 方式 2: Docker 运行

- [ ] Docker 已安装
  ```bash
  docker --version
  docker-compose --version
  ```

- [ ] Ollama 容器正在运行
  ```bash
  docker-compose up -d ollama
  docker-compose ps
  ```

- [ ] 模型已安装
  ```bash
  docker exec github-analyzer-ollama ollama pull codellama:7b
  docker exec github-analyzer-ollama ollama list
  ```

- [ ] 服务可访问
  ```bash
  curl http://localhost:11434/api/tags
  ```

## ✅ 应用启动

- [ ] 开发服务器可以启动
  ```bash
  npm run dev
  ```

- [ ] 浏览器可以访问 http://localhost:5173

- [ ] 页面正常加载，无控制台错误

## ✅ 功能测试

### GitHub API 测试

- [ ] 可以搜索项目
  - 输入星标数（如 10000）
  - 点击"搜索项目"
  - 应该显示项目列表

- [ ] 项目信息显示正确
  - 项目名称
  - 描述
  - 星标数
  - Fork 数
  - 语言

### Ollama 分析测试

- [ ] 可以分析单个项目
  - 点击项目上的"分析项目"
  - 等待分析完成
  - 显示"已分析"状态

- [ ] 可以查看分析结果
  - 点击"查看分析"
  - 弹出模态框
  - 显示 Markdown 内容

- [ ] Markdown 渲染正常
  - 标题格式正确
  - 列表格式正确
  - 链接可点击

### Supabase 缓存测试

- [ ] 可以保存分析结果
  - 分析项目后
  - 查看 Supabase 数据库
  - 应该有新记录

- [ ] 可以加载缓存
  - 刷新页面
  - 点击"加载缓存"
  - 应该显示之前的分析结果

- [ ] 避免重复分析
  - 已分析的项目应显示"已分析"状态
  - 可以选择重新分析

## ✅ 性能检查

- [ ] 页面加载速度正常（< 3s）
- [ ] 分析响应时间合理（< 30s，取决于模型大小）
- [ ] 批量分析不会卡顿
- [ ] 内存使用正常

## ✅ 浏览器兼容性

在以下浏览器中测试（至少 2 个）:

- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

## ✅ 移动端测试（可选）

- [ ] 响应式布局正常
- [ ] 触摸操作可用
- [ ] 在小屏幕上可读性好

## ✅ 生产构建测试

- [ ] 构建成功
  ```bash
  npm run build
  ```

- [ ] 预览正常
  ```bash
  npm run preview
  ```

- [ ] 访问 http://localhost:4173
- [ ] 所有功能正常

## 🔧 故障排除

### 问题: 找不到模块

```bash
# 解决方案：重新安装依赖
rm -rf node_modules package-lock.json
npm install
```

### 问题: Ollama 连接失败

```bash
# 检查服务是否运行
curl http://localhost:11434/api/tags

# 重启 Ollama
pkill ollama
ollama serve
```

### 问题: Supabase 连接失败

```bash
# 检查 .env 文件
cat .env

# 验证 Supabase 项目
# 登录 Supabase Dashboard 检查 URL 和 Key
```

### 问题: GitHub API 限制

```bash
# 创建 Personal Access Token
# https://github.com/settings/tokens
# 添加到 .env 文件
```

### 问题: 端口被占用

```bash
# 查找占用端口的进程
lsof -i :5173  # Vite
lsof -i :11434 # Ollama

# 杀死进程
kill -9 <PID>
```

## 📝 额外配置（可选）

- [ ] 自定义 Ollama 模型
  - 编辑 `src/stores/github.js`
  - 修改 `model` 参数

- [ ] 修改 GitHub API 参数
  - 编辑 `src/stores/github.js`
  - 修改查询参数

- [ ] 配置 GitHub Token
  - 增加请求限制
  - 避免速率限制

- [ ] 启用 HTTPS（生产环境）
  - 配置 Nginx
  - 使用 SSL 证书

- [ ] 配置 CDN（生产环境）
  - 静态资源缓存
  - CDN 加速

## 🎯 启动成功标志

如果以上所有检查项都通过，说明应用已成功配置！

✅ 可以正常使用所有功能
✅ 数据持久化正常
✅ 性能表现良好
✅ 无重大错误

## 📚 后续步骤

1. 阅读 [README.md](./README.md) 了解完整功能
2. 查看 [ARCHITECTURE.md](./docs/ARCHITECTURE.md) 了解架构设计
3. 参考 [QUICKSTART.md](./QUICKSTART.md) 快速上手
4. 查看 [DOCKER.md](./docs/DOCKER.md) 部署到生产环境

## 💡 提示

- 首次使用建议先分析 1-2 个项目测试
- 批量分析建议分批进行（每次 5-10 个）
- 定期清理 Supabase 中的旧数据
- 监控 Ollama 的 GPU/CPU 使用率
- 备份重要的分析结果

## 🆘 需要帮助？

- 查看 README.md 的常见问题部分
- 检查浏览器控制台错误
- 查看 Ollama 日志
- 查看 Supabase 日志
- 提交 Issue

---

**祝你使用愉快！** 🚀
