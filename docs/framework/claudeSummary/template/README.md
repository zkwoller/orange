---
group: 配置
order: 2
toc: content
---
# Claude Code 配置模板

## 概述

这是一个为中国前端开发者量身定制的 Claude Code 完整配置模板，基于 React + Umi + TypeScript + Ant Design 技术栈，提供了从本地配置到项目配置的完整解决方案。

## 目录结构

```
template/
├── local/                    # 本地用户配置
│   ├── .claude-system-prompt.md     # 系统提示词
│   ├── .claude-user-settings.json   # 用户设置
│   ├── .claude-permissions.json    # 权限配置
│   ├── README.md                    # 本地配置说明
│   ├── install.sh                   # Linux/Mac 安装脚本
│   └── install.ps1                  # Windows 安装脚本
├── project/                  # 项目级配置
│   ├── .claude-project-config.json     # 项目配置
│   ├── .claude-prompts/               # 提示词模板
│   │   ├── code-review.tsx
│   │   ├── feature-impl.tsx
│   │   └── bug-fix.tsx
│   ├── .claude-agents.json           # Agent 配置
│   ├── .claude-functions/            # 项目函数
│   │   ├── umi-helper.js
│   │   └── antd-helper.js
│   ├── .claude-skills/               # 项目技能
│   │   ├── umi.js
│   │   ├── antd.js
│   │   └── code.js
│   ├── .claude-memory/               # 项目记忆
│   │   ├── project-memory.md
│   │   └── patterns.md
│   ├── .claude-mcp.json              # MCP 配置
│   ├── .claude-mcp-servers/         # MCP 服务器
│   │   ├── github.js
│   │   ├── react-devtools.js
│   │   └── performance.js
│   └── .claude/README.md             # 项目配置说明
└── README.md                    # 总体说明
```

## 快速开始

### 1. 安装本地配置

#### Windows 用户
```powershell
# 运行 PowerShell 安装脚本
.\template\local\install.ps1

# 或者手动复制
Copy-Item "template\local\*" "$env:USERPROFILE\.claude\" -Recurse -Force
```

#### Linux/Mac 用户
```bash
# 运行 Shell 安装脚本
./template/local/install.sh

# 或者手动复制
cp -r template/local/* ~/.claude/
```

#### 手动安装
```bash
# 创建配置目录
mkdir -p ~/.claude

# 复制配置文件
cp template/local/.claude-system-prompt.md ~/.claude/
cp template/local/.claude-user-settings.json ~/.claude/
cp template/local/.claude-permissions.json ~/.claude/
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

## 配置说明

### 本地配置 (local/)

#### 系统提示词 (`.claude-system-prompt.md`)
- **角色定位**: 中国资深前端工程师
- **技术栈**: React 18+, Umi 4+, TypeScript 5+, Ant Design 5+
- **开发规范**: 代码风格、命名规范、目录结构
- **交互原则**: 中文回复、优先 async/await、完整代码

#### 用户设置 (`.claude-user-settings.json`)
- **基本信息**: 时区、语言、个人偏好
- **开发设置**: TypeScript 配置、编辑器设置
- **功能开关**: 自动导入、格式化等
- **规则配置**: 安全、性能、最佳实践

#### 权限配置 (`.claude-permissions.json`)
- **函数权限**: 控制工具使用
- **文件权限**: 允许访问的文件和目录
- **命令权限**: 允许执行的 shell 命令
- **MCP 权限**: 外部服务器访问控制

### 项目配置 (project/)

#### 提示词模板
- **代码审查**: 专业的 React/TSX 代码质量检查
- **功能实现**: 基于模板快速创建功能
- **Bug 修复**: 系统化的 Bug 分析和修复

#### 专业 Agent
- **react-explore**: React 代码库探索
- **umi-architect**: Umi 架构设计
- **antd-specialist**: Ant Design 组件专家
- **ts-type-checker**: TypeScript 类型检查

#### 快捷技能
- **/umi**: Umi 项目操作（开发、构建、插件管理）
- **/antd**: Ant Design 操作（安装、主题、组件）
- **/code**: 代码管理（检查、格式、优化、测试）

#### MCP 服务器
- **GitHub**: 管理 PR 和 Issue
- **React DevTools**: 组件性能分析
- **Performance**: 性能分析和优化
- **Database**: 数据库操作（可选）

## 使用指南

### 基本使用

```bash
# 代码审查
"使用 code-review 模式审查 src/components/UserCard.tsx"

# 功能开发
"使用 feature-impl 模式创建用户管理功能"

# Bug 修复
"使用 bug-fix 模式修复登录失败的问题"

# 快捷命令
/umi dev                    # 启动开发服务器
/antd theme --color="#1890ff"  # 更新主题
/code lint                  # 运行 ESLint
```

### 高级功能

```bash
# 使用 Agent
Task --description "探索项目" --prompt "查找所有使用表单的组件" --subagent_type "react-explore"

# 使用 MCP
mcp__github__create_issue --title "Bug 报告" --body "详细描述"

mcp__react-devtools__analyze_component --componentPath="src/components/UserCard.tsx"

# 性能分析
mcp__performance__analyze_bundle --buildPath="dist" --analyzeType="both"
```

### 自定义配置

#### 1. 修改系统提示词
编辑 `~/.claude/system-prompt.md` 更新您的专业信息。

#### 2. 添加自定义技能
在项目目录创建 `.claude-skills/custom.js`：
```javascript
module.exports = {
  name: "custom",
  description: "自定义命令",
  execute: async (args) => {
    // 实现逻辑
  }
};
```

#### 3. 扩展 MCP 服务器
在 `.claude/mcp-servers/` 添加新的服务器实现。

## 最佳实践

### 1. 开发流程
1. 使用 `/code lint` 检查代码质量
2. 使用 Agent 进行代码审查
3. 使用技能快速生成代码
4. 使用 MCP 进行性能分析

### 2. 团队协作
- 统一使用本地配置
- 项目配置复制到团队仓库
- 定期更新最佳实践

### 3. 性能优化
- 定期运行性能分析
- 使用 React DevTools 分析组件
- 优化 Bundle 大小

### 4. 安全考虑
- 限制敏感文件访问
- 审批危险操作
- 使用最小权限原则

## 故障排除

### 常见问题

1. **配置不生效**
   - 重启 Claude Code
   - 检查文件位置和权限
   - 查看 `~/.claude/logs/` 日志

2. **权限问题**
   - 检查 `permissions.json`
   - 确认文件在允许列表中

3. **技能不工作**
   - 检查技能文件语法
   - 确认技能已正确注册

### 调试命令
```bash
# 查看日志
claude --debug

# 查看任务
/tasks

# 重置配置
claude config reset
```

## 版本信息

- **模板版本**: 2.0.0
- **兼容版本**: Claude Code 1.x
- **最后更新**: 2024-01-01
- **技术栈**: React 18+, Umi 4+, TypeScript 5+, Ant Design 5+

## 贡献

欢迎提交 Issue 和 Pull Request 来改进这个模板。

## 许可证

MIT License
