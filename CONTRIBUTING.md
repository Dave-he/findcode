# 贡献指南

感谢你对 GitHub 项目分析器的关注！我们欢迎各种形式的贡献。

## 如何贡献

### 1. 报告 Bug

如果你发现了 bug，请：

1. 检查 [Issues](https://github.com/your-username/github-project-analyzer/issues) 确认问题未被报告
2. 创建新的 Issue，包含：
   - 清晰的标题
   - 详细的问题描述
   - 复现步骤
   - 预期行为 vs 实际行为
   - 截图或错误日志
   - 环境信息（操作系统、Node.js 版本等）

### 2. 提出新功能

如果你有新功能的想法：

1. 先在 Issues 中讨论
2. 说明功能的目的和用途
3. 提供使用场景和示例
4. 等待维护者确认

### 3. 提交代码

#### 开发流程

1. Fork 项目
2. 创建功能分支：
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. 进行开发
4. 遵循代码规范
5. 提交改动：
   ```bash
   git commit -m "feat: 添加某个功能"
   ```

6. 推送到分支：
   ```bash
   git push origin feature/your-feature-name
   ```

7. 创建 Pull Request

#### Commit 消息规范

使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式：

- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整（不影响功能）
- `refactor`: 重构
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建/工具相关

示例：
```bash
git commit -m "feat: 添加项目收藏功能"
git commit -m "fix: 修复 Ollama 连接超时问题"
git commit -m "docs: 更新 README 文档"
```

#### 代码规范

- 使用 2 空格缩进
- 使用单引号
- 组件名使用 PascalCase
- 函数名使用 camelCase
- 常量使用 UPPER_CASE
- 添加必要的注释
- 保持代码简洁清晰

#### Pull Request 规范

PR 标题应遵循以下格式：
- `feat: 添加某个功能`
- `fix: 修复某个问题`
- `docs: 更新文档`

PR 描述应包含：
- 改动说明
- 相关 Issue 编号
- 测试说明
- 截图（如适用）

## 开发环境设置

### 1. 克隆项目

```bash
git clone https://github.com/your-username/github-project-analyzer.git
cd github-project-analyzer
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境

```bash
cp .env.example .env
# 编辑 .env 文件
```

### 4. 启动开发服务器

```bash
npm run dev
```

### 5. 运行测试（未来）

```bash
npm test
```

## 项目结构

```
github-project-analyzer/
├── src/
│   ├── components/     # 可复用组件
│   ├── config/         # 配置文件
│   ├── stores/         # Pinia stores
│   ├── App.vue         # 主组件
│   ├── main.js         # 入口文件
│   └── style.css       # 全局样式
├── docs/               # 文档
├── scripts/            # 脚本工具
├── supabase/           # Supabase schema
└── public/             # 静态资源
```

## 常见开发任务

### 添加新组件

1. 在 `src/components/` 创建组件文件
2. 使用 Vue 3 Composition API
3. 添加必要的 props 和 emits
4. 在 `App.vue` 中引入和使用

### 修改 Store

1. 编辑 `src/stores/github.js`
2. 添加新的 state、getters 或 actions
3. 保持响应式更新
4. 在组件中使用 store

### 添加新页面

1. 安装 Vue Router（如需要）
2. 配置路由
3. 创建页面组件
4. 添加导航链接

### 修改样式

1. 使用 Tailwind CSS 类
2. 保持设计一致性
3. 支持响应式
4. 测试不同屏幕尺寸

## 测试指南

### 单元测试（未来）

```javascript
// 示例：测试 store 方法
import { describe, it, expect } from 'vitest'
import { useGitHubStore } from '@/stores/github'

describe('GitHub Store', () => {
  it('应该能够获取项目', async () => {
    const store = useGitHubStore()
    await store.fetchProjects(10000)
    expect(store.projects.length).toBeGreaterThan(0)
  })
})
```

### 手动测试清单

- [ ] 功能在 Chrome 中正常
- [ ] 功能在 Firefox 中正常
- [ ] 功能在 Safari 中正常
- [ ] 功能在移动设备上正常
- [ ] 无控制台错误
- [ ] 性能良好

## 文档贡献

欢迎改进文档：

1. 修复错误或不准确的地方
2. 添加示例和说明
3. 翻译文档到其他语言
4. 添加截图和图表
5. 改进可读性

提交文档 PR 时：
- 更新相关文档
- 保持格式一致
- 添加必要的截图

## 代码审查

### 审查要点

- 代码是否清晰易读
- 是否遵循项目规范
- 是否有充分的注释
- 是否有性能问题
- 是否有安全隐患

### 反馈建议

- 提供建设性的反馈
- 指出具体问题
- 给出改进建议
- 保持友好和尊重

## 版本发布

### 版本号规范

使用 [语义化版本](https://semver.org/)：
- `MAJOR.MINOR.PATCH`
- 主版本号：不兼容的 API 修改
- 次版本号：向下兼容的功能性新增
- 修订号：向下兼容的问题修正

### 发布流程

1. 更新 `package.json` 中的版本号
2. 更新 `CHANGELOG.md`
3. 创建 git tag
4. 推送到 GitHub
5. 创建 Release

## 常见问题

### Q: 我该如何开始贡献？

A: 从简单的 bug 修复或文档改进开始。查看 Issues 标签为 `good first issue` 的任务。

### Q: 代码风格有严格要求吗？

A: 是的，请遵循项目现有的代码风格。使用 2 空格缩进，单引号等。

### Q: 可以提交大型功能改动吗？

A: 建议先在 Issues 中讨论，拆分为多个小的 PR 提交。

### Q: 如何处理依赖更新？

A: 在 PR 中说明更新的原因，确保向后兼容。

### Q: 测试要求是什么？

A: 目前主要依赖手动测试，未来会添加自动化测试。

## 行为准则

- 尊重所有贡献者
- 保持友好和专业
- 欢迎新手提问
- 避免批评和负面评论
- 专注于技术问题

## 联系方式

- GitHub Issues: 报告 bug 和功能请求
- Email: [your-email@example.com]
- Discord: [链接]

## 许可

通过贡献代码，你同意你的贡献将使用 MIT License 授权。

## 致谢

感谢所有贡献者的努力！

---

再次感谢你的贡献！🎉
