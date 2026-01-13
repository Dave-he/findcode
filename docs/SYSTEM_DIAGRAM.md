# 系统架构图

## 整体架构

```mermaid
graph TB
    subgraph "客户端"
        User[用户]
        Browser[浏览器]
    end

    subgraph "前端应用"
        App[Vue 3 应用]
        Pinia[Pinia Store]
        UI[用户界面]
    end

    subgraph "外部服务"
        GitHub[GitHub API]
        Supabase[Supabase]
        Ollama[Ollama API]
    end

    subgraph "基础设施"
        Vite[Vite 开发服务器]
        Docker[Docker 容器]
    end

    User --> Browser
    Browser --> Vite
    Vite --> App
    App --> Pinia
    App --> UI
    Pinia --> GitHub
    Pinia --> Supabase
    Pinia --> Ollama
    Ollama -.-> Docker

    style User fill:#f9f,stroke:#333,stroke-width:2px
    style App fill:#bbf,stroke:#333,stroke-width:2px
    style GitHub fill:#f96,stroke:#333,stroke-width:2px
    style Supabase fill:#9f6,stroke:#333,stroke-width:2px
    style Ollama fill:#6f9,stroke:#333,stroke-width:2px
```

## 数据流

```mermaid
sequenceDiagram
    participant U as 用户
    participant V as Vue 应用
    participant P as Pinia Store
    participant G as GitHub API
    participant O as Ollama API
    participant S as Supabase

    U->>V: 点击"搜索项目"
    V->>P: fetchProjects()
    P->>G: GET /search/repositories
    G-->>P: 返回项目列表
    P-->>V: 更新 projects state
    V-->>U: 显示项目列表

    U->>V: 点击"分析项目"
    V->>P: analyzeProject()
    P->>O: POST /api/generate
    O-->>P: 返回分析结果
    P->>S: upsert analysis
    S-->>P: 确认保存
    P-->>V: 返回分析结果
    V-->>U: 显示"已分析"状态

    U->>V: 点击"查看分析"
    V->>P: 获取 analysisResults
    P-->>V: 返回 Markdown
    V->>U: 显示分析结果
```

## 组件层次结构

```mermaid
graph TB
    App[App.vue]

    subgraph "子组件（预留）"
        Navbar[Navbar]
        SearchPanel[SearchPanel]
        ProjectList[ProjectList]
        ProjectCard[ProjectCard]
        AnalysisModal[AnalysisModal]
        LoadingSpinner[LoadingSpinner]
        ErrorMessage[ErrorMessage]
    end

    App --> Navbar
    App --> SearchPanel
    App --> ProjectList
    App --> AnalysisModal
    App --> LoadingSpinner
    App --> ErrorMessage

    ProjectList --> ProjectCard

    style App fill:#4CAF50,stroke:#333,stroke-width:3px
    style Navbar fill:#2196F3,stroke:#333,stroke-width:2px
    style SearchPanel fill:#FF9800,stroke:#333,stroke-width:2px
    style ProjectList fill:#9C27B0,stroke:#333,stroke-width:2px
```

## 数据库 Schema

```mermaid
erDiagram
    project_analyses {
        BIGINT id PK
        BIGINT github_id UK
        TEXT project_name
        TEXT project_url
        TEXT analysis_markdown
        INTEGER stars
        TEXT language
        TIMESTAMP analyzed_at
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    project_analyses {
        INDEX idx_github_id
        INDEX idx_analyzed_at
        INDEX idx_stars
    }
```

## Store 状态管理

```mermaid
graph LR
    subgraph "State"
        projects[projects: Array]
        loading[loading: Boolean]
        analyzing[analyzing: Boolean]
        selectedProject[selectedProject: Object]
        analysisResults[analysisResults: Object]
        error[error: String]
    end

    subgraph "Getters"
        analyzedProjects[analyzedProjects]
        projectCount[projectCount]
    end

    subgraph "Actions"
        fetchProjects[fetchProjects]
        analyzeProject[analyzeProject]
        analyzeAllProjects[analyzeAllProjects]
        saveAnalysisToSupabase[saveAnalysisToSupabase]
        loadCachedAnalyses[loadCachedAnalyses]
        selectProject[selectProject]
        clearError[clearError]
    end

    projects --> analyzedProjects
    projects --> projectCount
    analysisResults --> analyzedProjects

    fetchProjects --> projects
    fetchProjects --> loading
    fetchProjects --> error

    analyzeProject --> analyzing
    analyzeProject --> analysisResults
    analyzeProject --> error
    analyzeProject --> saveAnalysisToSupabase

    analyzeAllProjects --> analyzeProject
    loadCachedAnalyses --> analysisResults

    selectProject --> selectedProject
    clearError --> error

    style projects fill:#f96,stroke:#333
    style analysisResults fill:#9f6,stroke:#333
    style analyzedProjects fill:#6f9,stroke:#333
```

## 部署架构

```mermaid
graph TB
    subgraph "开发环境"
        DevUser[开发者]
        DevBrowser[浏览器]
        DevVite[Vite Dev Server<br/>localhost:5173]
        DevOllama[Ollama<br/>localhost:11434]
        DevSupabase[Supabase Cloud]
    end

    subgraph "生产环境"
        ProdUser[用户]
        ProdBrowser[浏览器]
        Nginx[Nginx/CDN]
        AppServer[App Server<br/>PM2/K8s]
        ProdOllama[Ollama<br/>Docker]
        ProdSupabase[Supabase Cloud]
    end

    DevUser --> DevBrowser
    DevBrowser --> DevVite
    DevVite --> DevOllama
    DevVite --> DevSupabase

    ProdUser --> ProdBrowser
    ProdBrowser --> Nginx
    Nginx --> AppServer
    AppServer --> ProdOllama
    AppServer --> ProdSupabase

    style DevVite fill:#2196F3,stroke:#333
    style AppServer fill:#4CAF50,stroke:#333
    style Nginx fill:#FF9800,stroke:#333
```

## 技术栈关系

```mermaid
mindmap
    root((GitHub<br/>项目分析器))
        前端
            Vue 3
                Composition API
                Reactivity System
            Vite
                HMR
                构建优化
            Tailwind CSS
                响应式设计
                深色主题
            Pinia
                状态管理
                持久化
        后端服务
            Supabase
                PostgreSQL
                实时订阅
                认证
            Ollama
                Codellama 模型
                本地部署
                GPU 加速
            GitHub API
                项目搜索
                REST API
        数据处理
            Marked.js
                Markdown 解析
                HTML 渲染
            Axios
                HTTP 客户端
                请求拦截
        部署
            Docker
                容器化
                Docker Compose
            CI/CD
                自动化部署
                版本管理
```

## 功能模块

```mermaid
graph TB
    subgraph "核心功能"
        Search[项目搜索]
        Analyze[AI 分析]
        Cache[数据缓存]
        Display[结果展示]
    end

    subgraph "辅助功能"
        Batch[批量操作]
        Filter[筛选过滤]
        Export[导出功能<br/>（计划中）]
        Favorites[收藏功能<br/>（计划中）]
    end

    subgraph "用户界面"
        Dashboard[控制面板]
        ProjectList[项目列表]
        AnalysisView[分析视图]
        Settings[设置<br/>（计划中）]
    end

    Search --> ProjectList
    Analyze --> AnalysisView
    Cache --> Display
    Batch --> Search
    Batch --> Analyze

    Search --> Dashboard
    Analyze --> Dashboard
    Display --> Dashboard

    style Search fill:#f96,stroke:#333
    style Analyze fill:#9f6,stroke:#333
    style Cache fill:#6f9,stroke:#333
    style Display fill:#96f,stroke:#333
```

## 错误处理流程

```mermaid
flowchart TD
    Start[开始操作] --> Try{尝试执行}
    Try --> Success[成功]
    Try --> Error[失败]

    Error --> CheckError{错误类型}
    CheckError -->|网络错误| Network[检查网络连接]
    CheckError -->|API 错误| API[检查 API 配置]
    CheckError -->|Ollama 错误| Ollama[检查 Ollama 服务]
    CheckError -->|Supabase 错误| Supabase[检查数据库配置]

    Network --> Retry[重试操作]
    API --> Retry
    Ollama --> Retry
    Supabase --> Retry

    Retry --> Try
    Success --> End[结束]

    Retry -->|重试失败| ShowError[显示错误信息]
    ShowError --> LogError[记录错误日志]
    LogError --> End

    style Start fill:#4CAF50,stroke:#333
    style Error fill:#f44336,stroke:#333
    style Success fill:#2196F3,stroke:#333
    style ShowError fill:#FF9800,stroke:#333
```

## 性能优化策略

```mermaid
graph TB
    subgraph "前端优化"
        LazyLoad[懒加载]
        Debounce[防抖]
        Memoize[记忆化]
        VirtualScroll[虚拟滚动<br/>（计划中）]
    end

    subgraph "网络优化"
        Cache[缓存策略]
        BatchRequests[批量请求]
        Compression[数据压缩]
        CDN[CDN 加速<br/>（计划中）]
    end

    subgraph "AI 优化"
        ModelSelection[模型选择]
        GPUAcceleration[GPU 加速]
        ModelQuantization[模型量化<br/>（计划中）]
        ResultCache[结果缓存]
    end

    Cache --> LazyLoad
    BatchRequests --> Debounce
    ResultCache --> Memoize
    ModelSelection --> VirtualScroll

    GPUAcceleration --> ModelQuantization

    style Cache fill:#9f6,stroke:#333
    style ModelSelection fill:#6f9,stroke:#333
    style ResultCache fill:#96f,stroke:#333
```
