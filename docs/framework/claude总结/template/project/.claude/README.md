# Claude Code 模板配置 - React + Umi + Ant Design

## 概述

本模板为中国前端开发者量身定制，基于 React + Umi + TypeScript + Ant Design 技术栈，提供了一套完整的 Claude Code 配置方案。

## 技术栈

- **框架**: React 18
- **构建工具**: Umi 4
- **语言**: TypeScript
- **UI 库**: Ant Design 5 + Pro Components
- **状态管理**: Redux Toolkit + React Query
- **测试**: Jest + React Testing Library
- **工程化**: ESLint + Prettier + Husky

## 目录结构

```
template/
├── .claude-system-prompt.md    # 系统提示词
├── .claude-user-settings.json  # 用户配置
├── .claude-permissions.json   # 权限配置
├── project/                   # 项目级配置
│   ├── .claude-project-config.json
│   ├── .claude-prompts/       # 项目提示词模板
│   │   ├── code-review.tsx
│   │   ├── feature-impl.tsx
│   │   └── bug-fix.tsx
│   ├── .claude-agents.json    # 项目代理配置
│   ├── .claude-functions/     # 项目函数
│   │   ├── umi-helper.js
│   │   └── antd-helper.js
│   ├── .claude-skills/        # 项目技能
│   │   ├── umi.js
│   │   ├── antd.js
│   │   └── code.js
│   ├── .claude-memory/        # 项目记忆
│   │   ├── project-memory.md
│   │   └── patterns.md
│   ├── .claude-mcp.json       # MCP 配置
│   └── .claude-mcp-servers/  # MCP 服务器
│       ├── github.js
│       ├── react-devtools.js
│       └── performance.js
└── .claude/                   # 本地配置
    └── README.md
```

## 快速开始

### 1. 复制模板

```bash
# 复制用户配置到本地
cp template/.claude-system-prompt.md ~/.claude/system-prompt.md
cp template/.claude-user-settings.json ~/.claude/user-settings.json
cp template/.claude-permissions.json ~/.claude/permissions.json
```

### 2. 创建新项目

```bash
# 1. 创建 Umi 项目
npx create-umi my-app

# 2. 复制项目配置
cp -r template/project/.claude/ my-app/.claude/

# 3. 初始化 Claude Code
cd my-app
claude init
```

### 3. 配置项目记忆

```bash
# 复制项目记忆
cp template/project/.claude-memory/* my-app/.claude/memory/

# 更新项目记忆中的特定信息
echo "项目名称: 我的项目" >> my-app/.claude/memory/project-memory.md
```

## 使用指南

### 代码审查

使用代码审查模板进行代码质量检查：

```bash
# 使用 Agent 进行代码审查
Task --description "代码审查" --prompt "使用 code-review 模板审查 src/components/UserCard.tsx" --subagent_type "general-purpose"
```

### 功能开发

使用功能实现模板快速创建功能：

```bash
# 描述需求，使用模板
"使用 feature-impl 模板创建一个用户管理功能，包含列表、新增、编辑、删除功能"
```

### 修复 Bug

使用 Bug 修复模板快速定位和修复问题：

```bash
# 描述 Bug 和复现步骤
"使用 bug-fix 模式修复用户列表无法加载的问题，错误信息是..."
```

### 快捷命令

使用内置的快捷技能：

```bash
# Umi 相关命令
/umi dev              # 启动开发服务器
/umi build            # 构建项目
/umi plugin add name   # 添加插件
/umi route create /user  # 创建路由

# Ant Design 相关命令
/antd install         # 安装 Ant Design
/antd theme --colorPrimary="#1890ff"  # 更新主题
/antd pro create --component=form --name=LoginForm  # 创建 ProForm
/antd component table UserTable  # 创建表格组件

# 代码管理命令
/code lint            # 运行 ESLint
/code format          # 格式化代码
/code optimize performance  # 性能优化
/code test --coverage  # 运行测试
```

### Agent 使用

项目预配置了多个专业 Agent：

- **react-explore**: React 代码库探索
- **umi-architect**: Umi 架构设计
- **antd-specialist**: Ant Design 专家
- **ts-type-checker**: TypeScript 类型检查

```bash
# 使用 React 探索代理
Task --description "探索组件" --prompt "查找所有包含表单的组件" --subagent_type "react-explore"

# 使用 Ant Design 专家
Task --description "组件问题" --prompt "分析 ProForm 的性能问题" --subagent_type "antd-specialist"
```

### MCP 服务器

集成了多个专业 MCP 服务器：

- **GitHub**: 管理 PR 和 Issue
- **React DevTools**: 分析组件性能
- **Performance**: 性能分析和优化
- **Database**: 数据库操作（需要配置）

```bash
# 使用 GitHub MCP
mcp__github__create_issue --title "Bug 报告" --body "详细描述"

# 使用 React DevTools
mcp__react-devtools__analyze_component --componentPath="src/components/UserCard.tsx"

# 使用性能分析
mcp__performance__analyze_bundle --buildPath="dist" --analyzeType="both"
```

### 项目记忆

系统会自动学习和记忆项目信息：

- **项目约定**: 目录结构、命名规范、代码风格
- **最佳实践**: 常见问题的解决方案
- **模式库**: 可复用的代码模式
- **历史决策**: 技术选型和架构决策

## 自定义配置

### 1. 修改系统提示词

编辑 `~/.claude/system-prompt.md` 更新您的专业信息和技术栈。

### 2. 添加自定义函数

在 `project/.claude-functions/` 添加您的工具函数：

```javascript
// custom-helper.js
exports.customFunction = async (param) => {
  // 实现您的逻辑
  return result;
};
```

### 3. 创建自定义技能

在 `project/.claude-skills/` 添加您的命令：

```javascript
// custom.js
module.exports = {
  name: "custom",
  description: "自定义命令",
  execute: async (args) => {
    // 实现命令逻辑
  }
};
```

### 4. 扩展 MCP 服务器

在 `project/.claude-mcp-servers/` 添加新的服务器：

```javascript
// custom-server.js
const { Server } = require("@modelcontextprotocol/server/sdk");

const server = new Server({ name: "custom" }, { capabilities: { tools: {} } });

server.setRequestHandler(ToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "custom-tool",
        description: "自定义工具",
        inputSchema: { type: "object", properties: { param: { type: "string" } } }
      }
    ]
  };
});

server.run();
```

## 最佳实践

### 1. 提示词优化

- 使用清晰的指令和具体的上下文
- 采用结构化格式（列表、步骤等）
- 提供示例和期望的输出格式

### 2. Agent 使用

- 选择合适的 Agent 类型处理特定任务
- 设置适当的超时和重试策略
- 监控 Agent 执行状态和性能

### 3. 代码质量

- 使用 ESLint 和 Prettier 保持代码风格
- 编写单元测试确保代码质量
- 使用 TypeScript 增强类型安全

### 4. 性能优化

- 使用 React.memo 优化组件重渲染
- 使用 useMemo 和 useCallback 优化计算
- 实现代码分割减少首屏加载时间

## 故障排除

### 常见问题

1. **MCP 连接失败**
   - 检查服务器配置和网络连接
   - 确认 API 密钥已正确配置

2. **技能未找到**
   - 确认技能文件已放入正确目录
   - 重启 Claude Code 重新加载

3. **Agent 超时**
   - 调整超时设置或优化任务复杂度
   - 使用 `--isolation worktree` 创建独立工作环境

### 日志和调试

```bash
# 查看日志
claude --debug

# 查看任务状态
/tasks

# 查看输出
TaskOutput --task_id "task-123"
```

## 更新和维护

### 1. 定期更新

- 更新依赖版本
- 更新最佳实践
- 添加新的模式库

### 2. 备份配置

```bash
# 备份配置
tar -czf claude-config-backup.tar.gz ~/.claude/

# 恢复配置
tar -xzf claude-config-backup.tar.gz
```

### 3. 分享配置

```bash
# 导出配置
claude export-config my-config.json

# 导入配置
claude import-config my-config.json
```

## 贡献

欢迎提交 Issue 和 Pull Request 来改进这个模板。

## 许可证

MIT License