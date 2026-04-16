---
group: 配置
order: 1
toc: content
---
# Claude Code 本地配置

## 说明

这个目录包含 Claude Code 的本地配置文件，这些配置将定义AI助手的行为和偏好。

## 文件说明

### 1. `.claude-system-prompt.md`
**系统提示词** - 定义AI助手的角色定位、技术专长和行为规范。

**主要功能**：
- 设置AI为中国资深前端工程师
- 定义技术栈和开发规范
- 指定交互原则和工作流程
- 包含代码审查和性能优化建议

### 2. `.claude-user-settings.json`
**用户设置** - 个人偏好配置和规则。

**主要配置**：
- 基本信息：时区、语言、名称
- 开发偏好：代码风格、TypeScript设置
- 工具偏好：包管理器、构建工具等
- 功能开关：自动导入、格式化等
- 规则设置：安全、性能、最佳实践

### 3. `.claude-permissions.json`
**权限配置** - 控制AI对文件和命令的访问权限。

**权限分类**：
- **函数权限**：控制哪些工具可以使用
- **文件权限**：允许访问的文件模式和路径
- **命令权限**：允许执行的shell命令
- **MCP权限**：外部服务器的访问控制
- **技能权限**：快捷命令的使用限制

## 使用方法

### 1. 安装配置

```bash
# 复制配置到本地Claude Code目录
cp -r template/local/* ~/.claude/

# 或者手动复制文件
cp template/local/.claude-system-prompt.md ~/.claude/
cp template/local/.claude-user-settings.json ~/.claude/
cp template/local/.claude-permissions.json ~/.claude/
```

### 2. 验证安装

```bash
# 查看配置
claude config list

# 测试配置
claude --debug
```

### 3. 自定义配置

根据需要修改以下配置：

#### 系统提示词
- 更新技术栈版本
- 调整开发规范
- 修改交互原则

#### 用户设置
- 更新个人信息
- 调整工具偏好
- 修改功能开关

#### 权限配置
- 添加/删除允许的文件模式
- 调整命令权限
- 配置新的MCP服务器

## 配置优先级

Claude Code 配置加载优先级（从高到低）：

1. 命令行参数
2. 当前项目配置
3. 本地用户配置（~/.claude/）
4. 默认配置

## 最佳实践

### 1. 定期更新
- 保持技术栈版本最新
- 更新最佳实践
- 调整开发规范

### 2. 安全考虑
- 限制敏感文件访问
- 审批危险操作
- 使用最小权限原则

### 3. 性能优化
- 合理使用记忆功能
- 限制文件访问范围
- 优化命令执行

### 4. 备份配置
```bash
# 备份当前配置
tar -czf claude-config-backup.tar.gz ~/.claude/

# 恢复配置
tar -xzf claude-config-backup.tar.gz
```

## 故障排除

### 常见问题

1. **配置不生效**
   - 确保文件在正确位置
   - 检查JSON格式是否正确
   - 重启Claude Code

2. **权限问题**
   - 检查permissions.json
   - 确认文件路径在允许列表中
   - 查看详细日志

3. **功能异常**
   - 检查settings.json配置
   - 确认相关功能已启用
   - 更新到最新版本

### 调试命令

```bash
# 查看详细日志
claude --debug

# 重置配置
claude config reset

# 导出当前配置
claude config export
```

## 版本历史

### v2.0.0 (2024-01-01)
- 增强TypeScript配置
- 添加更多安全规则
- 支持MCP服务器配置
- 新增技能权限控制
- 优化性能相关配置
