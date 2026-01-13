# 更新日志

所有重要的项目更改都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)，
版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [1.0.0] - 2024-01-XX

### 新增

#### 功能
- ✨ GitHub 项目搜索功能（默认查询 10k+ Star 项目）
- ✨ 使用 Ollama 的 codellama 模型进行 AI 分析
- ✨ 项目分析结果展示（Markdown 格式）
- ✨ 数据缓存功能（Supabase 存储）
- ✨ 批量分析项目
- ✨ 单个项目分析
- ✨ 加载缓存功能
- ✨ 响应式 UI 设计
- ✨ 深色主题界面
- ✨ 项目列表展示
- ✨ 项目详细信息（名称、描述、语言、Fork 数等）
- ✨ 话题标签展示
- ✨ 分析进度显示
- ✨ 错误提示和处理

#### 技术栈
- 🎨 Vue 3 (Composition API)
- 📦 Vite 5.x
- 🗄️ Pinia 状态管理
- 🎯 Tailwind CSS 样式
- 🗃️ Supabase 数据库
- 🤖 Ollama AI 模型
- 📝 Marked.js Markdown 渲染

#### 文档
- 📚 README.md - 完整项目说明
- 🚀 QUICKSTART.md - 快速启动指南
- ✅ CHECKLIST.md - 启动检查清单
- 🏗️ ARCHITECTURE.md - 架构设计文档
- 🐳 DOCKER.md - Docker 部署指南
- 🤝 CONTRIBUTING.md - 贡献指南
- 📋 PROJECT_SUMMARY.md - 项目总结
- 📝 CHANGELOG.md - 更新日志（本文件）

#### 配置文件
- ⚙️ package.json - 项目配置
- ⚙️ vite.config.js - Vite 配置
- ⚙️ tailwind.config.js - Tailwind CSS 配置
- ⚙️ postcss.config.js - PostCSS 配置
- ⚙️ docker-compose.yml - Docker Compose 配置
- ⚙️ .env.example - 环境变量模板
- ⚙️ .gitignore - Git 忽略规则

#### 脚本工具
- 🔧 scripts/setup-ollama.sh - Ollama 设置脚本
- 🔧 supabase/schema.sql - 数据库结构

### 改进

- 💡 使用 Pinia 进行状态管理，代码更清晰
- 💡 使用 Vite 实现快速热更新
- 💡 使用 Tailwind CSS 实现快速样式开发
- 💡 使用 Supabase 实现数据持久化
- 💡 使用 Ollama 实现本地 AI 分析，保护隐私

### 安全

- 🔒 环境变量存储敏感信息
- 🔒 .env 文件不提交到 Git
- 🔒 Supabase 使用受限的 anon key

## [Unreleased]

### 计划中
- [ ] 项目收藏功能
- [ ] 导出分析结果为 PDF
- [ ] 项目对比功能
- [ ] 多语言支持
- [ ] 主题切换功能
- [ ] 用户系统
- [ ] TypeScript 支持
- [ ] 单元测试
- [ ] E2E 测试
- [ ] CI/CD 流程

---

## 版本说明

- **[主版本号]**: 不兼容的 API 修改
- **[次版本号]**: 向下兼容的功能性新增
- **[修订号]**: 向下兼容的问题修正

## 变更类型

- `新增`: 新功能
- `变更`: 功能变更
- `弃用`: 即将移除的功能
- `移除`: 已移除的功能
- `修复`: Bug 修复
- `安全`: 安全性改进

---

**注意**: 本项目使用语义化版本规范。
