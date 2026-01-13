# 快速启动指南

## 5 分钟快速上手

### 前置条件
- Node.js 18+ 已安装
- Ollama 已安装并运行
- Supabase 账户

### 快速启动步骤

#### 1️⃣ 安装依赖

```bash
npm install
```

#### 2️⃣ 配置环境变量

```bash
cp .env.example .env
```

编辑 `.env` 文件，填入你的 Supabase 信息：

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

#### 3️⃣ 设置 Supabase 数据库

登录 [Supabase Dashboard](https://supabase.com/dashboard)，进入 SQL Editor，执行：

```bash
# 复制 supabase/schema.sql 的内容并执行
```

#### 4️⃣ 设置 Ollama（可选，如果还没安装）

```bash
# macOS
brew install ollama

# Linux
curl -fsSL https://ollama.ai/install.sh | sh

# 启动 Ollama
ollama serve

# 安装模型（在新终端）
ollama pull codellama:7b
```

或使用辅助脚本：

```bash
chmod +x scripts/setup-ollama.sh
./scripts/setup-ollama.sh
```

#### 5️⃣ 启动开发服务器

```bash
npm run dev
```

打开浏览器访问 http://localhost:5173

### 使用应用

1. **搜索项目**: 在输入框中设置最小星标数（默认 10000），点击"搜索项目"
2. **分析项目**: 点击项目卡片上的"分析项目"按钮
3. **查看报告**: 分析完成后点击"查看分析"查看详细报告
4. **批量分析**: 点击"分析全部项目"自动分析所有项目
5. **加载缓存**: 点击"加载缓存"从 Supabase 加载之前的分析结果

## 常用命令

```bash
# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 预览生产构建
npm run preview

# 检查 Ollama 状态
curl http://localhost:11434/api/tags

# 查看 Ollama 模型列表
ollama list

# 测试 Ollama
curl http://localhost:11434/api/generate -d '{
  "model": "codellama:7b",
  "prompt": "写一个 Hello World 程序",
  "stream": false
}'
```

## 故障排除

### 问题: Ollama 连接失败

**解决方案:**
```bash
# 确认 Ollama 正在运行
ps aux | grep ollama

# 启动 Ollama
ollama serve

# 在新终端测试
curl http://localhost:11434/api/tags
```

### 问题: Supabase 连接失败

**解决方案:**
1. 检查 `.env` 文件中的 URL 和 Key 是否正确
2. 确认 Supabase 项目已创建 `project_analyses` 表
3. 检查 RLS 策略是否允许匿名访问

### 问题: GitHub API 限制

**解决方案:**
创建 GitHub Personal Access Token:
1. 访问 https://github.com/settings/tokens
2. 创建新 Token，勾选 `public_repo` 权限
3. 将 Token 添加到 `.env`:
   ```bash
   VITE_GITHUB_TOKEN=your_github_token_here
   ```
4. 在 `src/stores/github.js` 中使用该 Token

### 问题: 分析速度慢

**解决方案:**
1. 使用更小的模型：
   ```bash
   ollama pull deepseek-coder:6.7b
   ```
2. 在 `src/stores/github.js` 中修改模型名称
3. 使用 GPU 加速（Ollama 会自动检测）

## 下一步

- 查看 [README.md](./README.md) 了解完整功能
- 自定义 Ollama 模型
- 修改 GitHub API 查询参数
- 部署到生产环境

## 获取帮助

- 查看项目 Issues
- 提交新的 Issue
- 参考 Supabase 文档: https://supabase.com/docs
- 参考 Ollama 文档: https://ollama.ai/docs
