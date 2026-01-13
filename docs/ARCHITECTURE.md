# 项目架构文档

## 概述

GitHub 项目分析器是一个现代化的 Web 应用，用于查询和分析高星标的 GitHub 项目。它集成了多个现代技术栈，提供流畅的用户体验和强大的 AI 分析能力。

## 技术栈

### 前端
- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite 5.x
- **状态管理**: Pinia
- **样式**: Tailwind CSS
- **Markdown 渲染**: Marked.js

### 后端服务
- **数据库**: Supabase (PostgreSQL)
- **AI 引擎**: Ollama (本地部署)
- **API**: GitHub REST API

### 基础设施
- **容器化**: Docker & Docker Compose
- **包管理**: npm

## 项目结构

```
github-project-analyzer/
├── public/                 # 静态资源
├── src/
│   ├── components/         # 可复用组件（预留）
│   ├── config/
│   │   └── supabase.js    # Supabase 客户端配置
│   ├── stores/
│   │   └── github.js      # Pinia store（状态管理）
│   ├── App.vue            # 主应用组件
│   ├── main.js            # 应用入口
│   └── style.css          # 全局样式
├── docs/                   # 文档
│   ├── ARCHITECTURE.md    # 本文档
│   └── DOCKER.md          # Docker 部署指南
├── scripts/
│   └── setup-ollama.sh   # Ollama 设置脚本
├── supabase/
│   └── schema.sql         # Supabase 数据库 schema
├── .env.example           # 环境变量模板
├── .gitignore            # Git 忽略文件
├── docker-compose.yml    # Docker Compose 配置
├── index.html            # HTML 入口
├── package.json          # 项目配置
├── postcss.config.js     # PostCSS 配置
├ ├── README.md            # 项目说明
├ ├── QUICKSTART.md        # 快速启动指南
├ ├── tailwind.config.js   # Tailwind CSS 配置
└ └── vite.config.js       # Vite 配置
```

## 核心模块

### 1. 应用入口 (src/main.js)

应用的入口点，负责：
- 创建 Vue 应用实例
- 配置 Pinia store
- 挂载应用到 DOM

```javascript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './style.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.mount('#app')
```

### 2. 主应用组件 (src/App.vue)

主要 UI 组件，包含：
- 项目搜索和筛选
- 项目列表展示
- 分析结果显示
- 批量操作控制

### 3. GitHub Store (src/stores/github.js)

核心业务逻辑，使用 Pinia 管理状态：

#### State
- `projects`: GitHub 项目列表
- `loading`: 加载状态
- `analyzing`: 分析状态
- `selectedProject`: 当前选中的项目
- `analysisResults`: 分析结果缓存
- `error`: 错误信息

#### Actions
- `fetchProjects(minStars)`: 从 GitHub API 获取项目
- `analyzeProject(project)`: 使用 Ollama 分析单个项目
- `analyzeAllProjects()`: 批量分析所有项目
- `saveAnalysisToSupabase(project, analysis)`: 保存到数据库
- `loadCachedAnalyses()`: 加载缓存的分析结果
- `selectProject(project)`: 选择项目
- `clearError()`: 清除错误

### 4. Supabase 配置 (src/config/supabase.js)

Supabase 客户端初始化：
```javascript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
```

## 数据流

### 1. 搜索项目流程

```mermaid
sequenceDiagram
    participant User as 用户
    participant UI as App.vue
    participant Store as GitHub Store
    participant GitHub as GitHub API

    User->>UI: 输入最小星标数
    User->>UI: 点击"搜索项目"
    UI->>Store: fetchProjects(minStars)
    Store->>GitHub: GET /search/repositories
    GitHub-->>Store: 返回项目列表
    Store->>Store: 更新 projects state
    Store-->>UI: 返回 projects
    UI->>User: 显示项目列表
```

### 2. 分析项目流程

```mermaid
sequenceDiagram
    participant User as 用户
    participant UI as App.vue
    participant Store as GitHub Store
    participant Ollama as Ollama API
    participant Supabase as Supabase DB

    User->>UI: 点击"分析项目"
    UI->>Store: analyzeProject(project)
    Store->>Store: 设置 analyzing=true
    Store->>Ollama: POST /api/generate
    Ollama-->>Store: 返回分析结果
    Store->>Store: 保存到 analysisResults
    Store->>Supabase: upsert analysis
    Supabase-->>Store: 确认保存
    Store->>Store: 设置 analyzing=false
    Store-->>UI: 返回分析结果
    UI->>User: 显示"已分析"状态
```

### 3. 加载缓存流程

```mermaid
sequenceDiagram
    participant User as 用户
    participant UI as App.vue
    participant Store as GitHub Store
    participant Supabase as Supabase DB

    User->>UI: 点击"加载缓存"
    UI->>Store: loadCachedAnalyses()
    Store->>Supabase: SELECT * FROM project_analyses
    Supabase-->>Store: 返回缓存数据
    Store->>Store: 更新 analysisResults
    Store-->>UI: 返回缓存数据
    UI->>User: 显示已分析状态
```

## 数据库设计

### project_analyses 表

| 字段 | 类型 | 说明 |
|------|------|------|
| id | BIGINT | 主键（自增） |
| github_id | BIGINT | GitHub 项目 ID（唯一） |
| project_name | TEXT | 项目全名 (owner/repo) |
| project_url | TEXT | GitHub 项目 URL |
| analysis_markdown | TEXT | AI 分析结果（Markdown） |
| stars | INTEGER | 星标数 |
| language | TEXT | 主要编程语言 |
| analyzed_at | TIMESTAMP | 分析时间 |
| created_at | TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | 更新时间 |

### 索引
- `idx_github_id`: github_id（唯一索引）
- `idx_analyzed_at`: analyzed_at DESC
- `idx_stars`: stars DESC

### 触发器
- `update_project_analyses_updated_at`: 自动更新 updated_at

## API 交互

### GitHub API

**端点**: `https://api.github.com/search/repositories`

**参数**:
- `q`: 搜索查询（如 `stars:>10000`）
- `sort`: 排序方式（stars, forks, updated）
- `order`: 排序顺序（desc, asc）
- `per_page`: 每页数量（最大 100）

**示例**:
```javascript
fetch(
  `https://api.github.com/search/repositories?q=stars:>10000&sort=stars&order=desc&per_page=20`
)
```

### Ollama API

**端点**: `http://localhost:11434/api/generate`

**请求**:
```json
{
  "model": "codellama:7b",
  "prompt": "...",
  "stream": false
}
```

**响应**:
```json
{
  "model": "codellama:7b",
  "response": "...",
  "done": true
}
```

### Supabase API

**插入/更新**:
```javascript
const { data, error } = await supabase
  .from('project_analyses')
  .upsert({
    github_id: project.id,
    project_name: project.fullName,
    analysis_markdown: analysis
  }, { onConflict: 'github_id' })
```

**查询**:
```javascript
const { data, error } = await supabase
  .from('project_analyses')
  .select('*')
  .order('analyzed_at', { ascending: false })
  .limit(100)
```

## 状态管理

### Pinia Store 模式

使用 Vue 3 Composition API 风格的 store：

```javascript
export const useGitHubStore = defineStore('github', () => {
  // State
  const projects = ref([])
  const loading = ref(false)

  // Getters
  const analyzedProjects = computed(() => {
    return projects.value.filter(p => analysisResults.value[p.id])
  })

  // Actions
  const fetchProjects = async (minStars) => {
    // ...
  }

  return {
    projects,
    loading,
    analyzedProjects,
    fetchProjects
  }
})
```

## 样式系统

### Tailwind CSS 配置

使用 Tailwind CSS 实现响应式设计：

- **颜色系统**: 基于 gray 的深色主题
- **布局**: Flexbox 和 Grid
- **响应式**: 断点（sm, md, lg）
- **动画**: Transition 和 transform

### 自定义样式

- Markdown 渲染样式（`.prose`）
- 滚动条美化
- 渐变背景
- 毛玻璃效果（backdrop-blur）

## 性能优化

### 1. 数据缓存
- 分析结果存储在 Supabase
- 避免重复分析相同项目
- Local Storage 备份（可选）

### 2. 请求优化
- 批量分析时添加延迟
- 避免同时发起多个请求
- 使用 Vite 代理减少跨域问题

### 3. 渲染优化
- Vue 3 的响应式系统
- Computed 缓存计算结果
- 虚拟滚动（大数据量时）

### 4. 模型优化
- 使用较小的模型（7b）
- GPU 加速（NVIDIA Docker）
- 模型量化（可选）

## 安全考虑

### 1. API Keys
- 使用环境变量存储敏感信息
- `.env` 文件不提交到 Git
- Supabase 使用 anon key（限制权限）

### 2. RLS 策略
生产环境建议配置 Row Level Security：

```sql
-- 示例：只允许 authenticated 用户读取
ALTER TABLE project_analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow read access for authenticated users"
  ON project_analyses FOR SELECT
  TO authenticated
  USING (true);
```

### 3. CORS 配置
- Ollama 配置 `OLLAMA_ORIGINS=*` 允许跨域
- 生产环境应限制来源

## 扩展性

### 1. 添加新模型

在 `src/stores/github.js` 中修改模型名称：

```javascript
{
  model: 'deepseek-coder:6.7b',
  prompt: prompt,
  stream: false
}
```

### 2. 添加新功能

- 项目收藏功能
- 导出分析结果
- 项目对比功能
- 历史记录查看

### 3. 多语言支持

使用 Vue I18n 添加国际化：

```javascript
import { createI18n } from 'vue-i18n'

const i18n = createI18n({
  locale: 'zh',
  messages: {
    zh: { ... },
    en: { ... }
  }
})
```

## 部署架构

### 开发环境
```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Vite Dev  │ (localhost:5173)
└──────┬──────┘
       │
       ├──────────────┐
       ▼              ▼
┌─────────────┐ ┌─────────────┐
│  Ollama     │ │  Supabase   │
│ (localhost  │ │  (Cloud)    │
│   :11434)   │ │             │
└─────────────┘ └─────────────┘
```

### 生产环境
```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Nginx/CDN  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   App Server│ (PM2/K8s)
└──────┬──────┘
       │
       ├──────────────┐
       ▼              ▼
┌─────────────┐ ┌─────────────┐
│  Ollama     │ │  Supabase   │
│ (Docker/VM) │ │  (Cloud)    │
└─────────────┘ └─────────────┘
```

## 监控和日志

### 1. 应用日志
- Vite 开发服务器日志
- 浏览器 Console 日志
- Supabase 日志（Dashboard）

### 2. 性能监控
- Lighthouse 性能评分
- Network 面板分析
- API 响应时间

### 3. 错误监控（可选）
- Sentry 集成
- 错误边界
- 用户反馈

## 测试策略

### 1. 单元测试
- Store 方法测试
- 工具函数测试
- 组件测试

### 2. 集成测试
- API 交互测试
- 数据流测试

### 3. E2E 测试（可选）
- Playwright/Cypress
- 用户流程测试

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交改动
4. 推送到分支
5. 创建 Pull Request

## 许可证

MIT License
