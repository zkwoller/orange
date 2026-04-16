---
group: 基础
order: 2
toc: content
---

# 概念详解

## 一、核心概念详解

### 1. **Prompt（提示词）**
**定义**：向AI模型输入的指令、问题或上下文信息，用于引导模型生成特定输出。

**核心特征**：
- **上下文感知**：可以包含历史对话、文件内容、环境信息
- **结构化**：支持模板变量、条件分支、循环等结构
- **动态生成**：可以根据用户输入动态构建
- **多模态**：支持文本、代码、图像等多种输入

**类型**：
- **系统Prompt**：定义AI的基础行为和约束
- **用户Prompt**：用户的直接输入
- **工具Prompt**：工具生成的临时提示
- **组合Prompt**：多个Prompt的组合

### 2. **Agent（智能体）**
**定义**：具备自主理解、规划、执行能力的AI程序，能够使用工具完成复杂任务。

**核心特征**：
- **自主性**：能够理解目标并自主规划步骤
- **工具使用**：能够调用外部工具和函数
- **上下文管理**：维护对话历史和任务状态
- **学习能力**：可以从执行结果中学习和改进

**内置Agent类型**：
- **general-purpose**：通用研究代理
- **explore**：代码库探索代理
- **plan**：架构设计代理
- **statusline-setup**：状态线配置代理
- **claude-code-guide**：Claude Code使用指南代理

### 3. **Function Call（函数调用）**
**定义**：AI模型将自然语言请求转换为可执行函数调用的能力。

**核心特征**：
- **自动映射**：自然语言→函数参数的智能转换
- **类型安全**：参数类型自动检查和转换
- **错误处理**：异常捕获和优雅降级
- **链式调用**：支持多函数组合调用

**调用流程**：
```
用户输入 → 意图识别 → 函数选择 → 参数提取 → 函数执行 → 结果返回
```

### 4. **Skill（技能）**
**定义**：通过斜杠命令（/）触发的预定义功能集合，提供快速访问特定能力。

**核心特征**：
- **命令驱动**：使用`/command`格式调用
- **即用性**：无需配置即可使用
- **可扩展**：支持自定义技能
- **上下文感知**：基于当前项目环境执行

**内置技能**：
- `/commit`：代码提交
- `/review-pr`：PR审查
- `/pdf`：PDF分析
- `/help`：帮助信息

### 5. **MCP（Model Context Protocol）**
**定义**：连接AI模型与外部工具、数据源的标准协议，提供安全可控的扩展能力。

**核心组成**：
- **Servers**：提供特定功能的服务
- **Tools**：可调用的函数接口
- **Resources**：可访问的数据资源
- **Prompts**：提示词模板

**特点**：
- **标准化**：统一的接口规范
- **可扩展**：第三方服务器支持
- **安全性**：细粒度权限控制
- **隔离性**：独立的沙箱环境

### 6. **Knowledge（知识库）**
**定义**：结构化的领域知识集合，为AI提供专业背景和参考信息。

**核心特征**：
- **组织化**：分类存储的知识结构
- **可更新**：支持动态添加和修改
- **检索性**：快速相关知识查找
- **时效性**：版本控制和更新历史

**类型**：
- **领域知识**：特定行业的专业知识
- **项目知识**：当前项目的上下文信息
- **操作知识**：工具使用方法
- **规则知识**：约束和规范

### 7. **Rules（规则）**
**定义**：定义AI行为边界和约束条件的系统级配置。

**核心特征**：
- **强制性**：必须遵守的硬性约束
- **层次性**：全局、项目、会话三级规则
- **可配置**：支持动态调整
- **可验证**：规则执行监控和日志

**规则类型**：
- **安全规则**：防止有害操作
- **风格规则**：代码和文档规范
- **流程规则**：任务执行流程
- **权限规则**：访问控制策略

### 8. **Memory（记忆）**
**定义**：存储和管理AI交互历史、学习成果和上下文信息的持久化机制。

**核心特征**：
- **持久化**：跨会话保存信息
- **结构化**：按主题和类型组织
- **可查询**：快速检索相关信息
- **可更新**：动态修改和补充

**类型**：
- **短期记忆**：当前会话的上下文
- **长期记忆**：跨会话的重要信息
- **工作记忆**：任务执行中的临时状态
- **程序记忆**：操作模式和偏好设置

## 二、用户层面配置和使用

### 1. **Prompt用户配置**

**基本使用**：
```bash
# 直接输入
"请帮我用Python实现一个快速排序算法"

# 带上下文的输入
"基于之前的代码，添加单元测试。之前的代码在src/sort.py"
```

**高级配置**：
```bash
# 使用系统提示优化
# ~/.claude/system-prompt.md
"""
你是一个专业的Python开发助手，遵循以下原则：
1. 代码必须包含类型注解
2. 添加详细的docstring
3. 考虑异常处理
4. 遵循PEP 8规范
"""

# 使用模板
# ~/.claude/templates/code-review.md
"""
请审查以下{{language}}代码：

{{code}}

重点关注：
- {{focus_areas}}
- 性能问题
- 安全隐患
"""
```

**使用方法**：
```bash
# 应用系统提示
"使用Python专家模式帮我优化这段代码"

# 使用模板
"使用code-review模板审查JavaScript代码，重点关注性能和安全性"
```

### 2. **Agent用户配置**

**基本调用**：
```bash
# 启动探索代理
Task --description "搜索React组件" --prompt "查找所有使用useState的组件" --subagent_type "explore"

# 启动规划代理
Task --description "设计新功能" --prompt "设计用户认证系统的实现方案" --subagent_type "plan"
```

**参数配置**：
```bash
# 设置探索深度
--thoroughness_level "very_thorough"  # quick/medium/very_thorough

# 设置超时时间
--max_turns 50  # 最大交互轮次

# 后台运行
--run_in_background true

# 隔离模式
--isolation "worktree"
```

**监控和管理**：
```bash
# 查看任务列表
/tasks

# 获取任务输出
TaskOutput --task_id "task-123" --block true

# 停止任务
TaskStop --task_id "task-123"
```

### 3. **Function Call用户配置**

**权限配置**：
```json
// ~/.claude/permissions.json
{
  "functions": {
    "read": "allow",
    "write": "allow-with-approval",
    "bash": "allow-with-approval",
    "delete": "deny"
  }
}
```

**别名配置**：
```json
// ~/.claude/function-aliases.json
{
  "ls": "glob --pattern **/*",
  "grep": "grep --output_mode files_with_matches",
  "find": "glob --pattern"
}
```

**使用示例**：
```bash
# 自动触发
"读取package.json文件"

# 手动调用
"使用read工具读取src/app.tsx"

# 函数组合
"搜索包含API调用的文件并读取第一个文件的内容"
```

### 4. **Skill用户配置**

**自定义技能**：
```javascript
// ~/.claude/skills/custom.js
module.exports = {
  name: "my-skill",
  description: "我的自定义技能",
  usage: "/my-skill <action> [options]",
  execute: async (args) => {
    const action = args[0];
    switch (action) {
      case "start":
        return await bash("npm start");
      case "build":
        return await bash("npm run build");
      default:
        "支持的操作: start, build"
    }
  }
};
```

**技能注册**：
```bash
# 将技能文件放入 ~/.claude/skills/ 目录
# 重启Claude Code自动加载
```

**使用方法**：
```bash
# 基本使用
/my-skill start

# 带参数
/my-skill build --prod

# 查看帮助
/my-skill --help
```

### 5. **MCP用户配置**

**服务器配置**：
```json
// ~/.claude/settings.json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem"],
      "env": {
        "HOME": process.env.HOME
      }
    },
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_API_KEY": "your-api-key"
      }
    },
    "github": {
      "command": "node",
      "args": ["~/.claude/mcp-servers/github.js"],
      "env": {
        "GITHUB_TOKEN": process.env.GITHUB_TOKEN
      }
    }
  }
}
```

**工具使用**：
```bash
# Web搜索
mcp__web-search-prime__web_search_prime --search_query "最新AI技术趋势"

# 文件操作
mcp__filesystem__read_file --path "/path/to/file.txt"

# GitHub操作
mcp__github__create_issue --title "Bug报告" --body "详细描述"
```

### 6. **Knowledge用户配置**

**个人知识库**：
```markdown
# ~/.claude/knowledge/personal.md
## 我的技术栈
- 主要语言: JavaScript, Python, Go
- 框架: React, Vue, FastAPI
- 数据库: PostgreSQL, MongoDB
- 工具: Docker, Git, CI/CD

## 项目经验
- 电商系统: 3年
- SaaS平台: 2年
- 移动应用: 1年
```

**领域知识**：
```markdown
# ~/.claude/knowledge/ai.md
## Claude使用技巧
1. 使用明确的指令
2. 提供完整的上下文
3. 使用结构化格式
4. 分步骤请求复杂任务

## 最佳实践
- 代码审查清单
- 测试覆盖率要求
- 文档编写规范
```

### 7. **Rules用户配置**

**全局规则**：
```json
// ~/.claude/rules/global.json
{
  "security": {
    "block_file_deletion": true,
    "require_approval_for_write": true,
    "max_file_size_mb": 10
  },
  "style": {
    "code_indentation": "space",
    "line_length_limit": 100,
    "require_docstrings": true
  },
  "behavior": {
    "always_use_async": true,
    "prefer_const_over_let": true,
    "include_tests_with_features": true
  }
}
```

**会话规则**：
```bash
# 临时规则设置
"接下来的对话中，我使用Python，请使用async/await模式"

# 规则重置
"重置所有对话规则"
```

### 8. **Memory用户配置**

**记忆配置文件**：
```json
// ~/.claude/memory/config.json
{
  "storage": {
    "type": "file",
    "path": "~/.claude/memory/",
    "max_size_mb": 100
  },
  "retention": {
    "short_term_days": 7,
    "long_term_days": 365,
    "auto_cleanup": true
  },
  "organization": {
    "by_project": true,
    "by_topic": true,
    "tags_enabled": true
  }
}
```

**记忆管理命令**：
```bash
# 查看记忆内容
/memory list

# 添加记忆
/memory add --tag "重要" --content "项目使用PostgreSQL数据库"

# 搜索记忆
/memory search "认证系统"

# 清理记忆
/memory cleanup --older_than 30d
```

**自动记忆设置**：
```json
// ~/.claude/memory/auto-save.json
{
  "prompts": {
    "save_context": true,
    "save_decisions": true,
    "save_solutions": true
  },
  "interactions": {
    "save_code_changes": true,
    "save_test_results": true,
    "save_error_solutions": true
  },
  "preferences": {
    "save_style_choices": true,
    "save_tool_preferences": true,
    "save_workflow_patterns": true
  }
}
```

## 三、项目层面配置和使用

### 1. **Prompt项目配置**

**项目提示词模板**：
```bash
# 项目根目录/.claude/prompts/
├── code-review.md
├── feature-impl.md
├── bug-fix.md
└── api-docs.md
```

```markdown
# .claude/prompts/code-review.md
"""
请按照以下标准审查{{language}}代码：

{{code}}

审查项目：
1. 代码质量
   - 可读性和可维护性
   - 设计模式使用
   - 代码复用

2. 性能考虑
   - 时间复杂度
   - 空间复杂度
   - 潜在瓶颈

3. 安全性
   - 输入验证
   - 权限检查
   - 防御编程

4. 测试覆盖
   - 单元测试
   - 集成测试
   - 边界情况

请提供具体的改进建议。
"""
```

**项目提示词配置**：
```json
// .claude/project-prompts.json
{
  "default_template": "code-review",
  "templates": {
    "feature": "feature-impl.md",
    "bug": "bug-fix.md",
    "docs": "api-docs.md"
  },
  "variables": {
    "project_name": "MyApp",
    "tech_stack": ["React", "TypeScript", "Node.js"],
    "coding_standards": "ESLint + Prettier"
  }
}
```

### 2. **Agent项目配置**

**项目Agent定义**：
```json
// .claude/agents.json
{
  "project_explore": {
    "type": "explore",
    "thoroughness": "medium",
    "focus": ["src", "lib", "components"],
    "exclusions": ["node_modules", "dist", "build"]
  },
  "code_review": {
    "type": "general-purpose",
    "prompt_template": "code-review",
    "tools": ["read", "write", "grep"],
    "timeout": 300
  },
  "architect": {
    "type": "plan",
    "scope": "project",
    "deliverables": ["architecture-docs", "implementation-plan"]
  }
}
```

**Agent使用配置**：
```bash
# 项目特定Agent调用
Task --description "代码审查" --prompt "审查src/components/" --subagent_type "project_explore"

# 使用项目模板
Task --description "新功能设计" --prompt "设计用户管理功能" --subagent_type "architect"
```

### 3. **Function Call项目配置**

**项目函数定义**：
```javascript
// .claude/functions/project.js
const path = require("path");
const fs = require("fs");

exports.getProjectInfo = async () => {
  const pkg = await read("package.json");
  return {
    name: pkg.name,
    version: pkg.version,
    scripts: pkg.scripts,
    dependencies: pkg.dependencies
  };
};

exports.runTests = async (env = "test") => {
  const script = `npm test:${env}`;
  return await bash(script);
};

exports.createFeature = async (name) => {
  const featurePath = `src/features/${name}`;
  await ensureDir(featurePath);

  // 创建文件模板
  await write(`${featurePath}/index.ts`, generateFeatureTemplate(name));
  await write(`${featurePath}/test.ts`, generateTestTemplate(name));

  return `Feature ${name} created successfully`;
};
```

**函数权限配置**：
```json
// .claude/project-permissions.json
{
  "functions": {
    "project.getProjectInfo": "allow",
    "project.runTests": "allow",
    "project.createFeature": "allow-with-approval",
    "project.deploy": "deny"
  },
  "approvals": {
    "required": ["project.createFeature"],
    "channels": ["slack", "email"]
  }
}
```

### 4. **Skill项目配置**

**项目技能定义**：
```javascript
// .claude/skills/deploy.js
module.exports = {
  name: "deploy",
  description: "部署项目到指定环境",
  usage: "/deploy <env> [options]",
  execute: async (args, options) => {
    const env = args[0] || "production";
    const { dryRun = false } = options;

    if (dryRun) {
      return await bash(`echo "Would deploy to ${env}"`);
    }

    // 部署流程
    await bash("npm run build");
    await bash(`npm run deploy:${env}`);

    return { success: true, env };
  }
};

// .claude/skills/test.js
module.exports = {
  name: "test",
  description: "运行项目测试",
  usage: "/test [suite]",
  execute: async (args) => {
    const suite = args[0] || "all";
    return await bash(`npm test --${suite}`);
  }
};
```

**技能注册配置**：
```json
// .claude/project-skills.json
{
  "skills": {
    "deploy": {
      "file": "deploy.js",
      "permissions": ["lead", "devops"]
    },
    "test": {
      "file": "test.js",
      "permissions": ["developer", "tester"]
    },
    "lint": {
      "file": "lint.js",
      "permissions": ["developer"]
    }
  }
}
```

### 5. **MCP项目配置**

**项目MCP服务器**：
```javascript
// .claude/mcp-servers/project.js
const { Server } = require("@modelcontextprotocol/server/sdk");

const server = new Server(
  {
    name: "project-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// 项目工具
server.setRequestHandler(ToolsRequestSchema, async (request) => {
  return {
    tools: [
      {
        name: "get-metrics",
        description: "获取项目指标",
        inputSchema: {
          type: "object",
          properties: {
            metric: {
              type: "string",
              enum: ["coverage", "performance", "security"]
            }
          }
        }
      },
      {
        name: "deploy-feature",
        description: "部署新功能",
        inputSchema: {
          type: "object",
          properties: {
            branch: { type: "string" },
            environment: { type: "string" }
          }
        }
      }
    ]
  };
});

// 资源处理器
server.setRequestHandler(ResourcesRequestSchema, async (request) => {
  return {
    resources: [
      {
        uri: "project://config",
        name: "Project Configuration",
        description: "项目配置文件",
        mimeType: "application/json"
      }
    ]
  };
});

server.run();
```

**项目MCP配置**：
```json
// .claude/project-mcp.json
{
  "servers": {
    "project": {
      "command": "node",
      "args": ["./mcp-servers/project.js"],
      "env": {
        "PROJECT_ROOT": process.cwd(),
        "NODE_ENV": "development"
      }
    },
    "database": {
      "command": "node",
      "args": ["./mcp-servers/database.js"],
      "env": {
        "DB_URL": process.env.DB_URL,
        "DB_NAME": process.env.DB_NAME
      }
    }
  }
}
```

### 6. **Knowledge项目配置**

**项目知识库结构**：
```bash
# .claude/knowledge/
├── project.md          # 项目概述
├── architecture.md    # 架构设计
├── api.md            # API文档
├── deployment.md     # 部署指南
└── troubleshooting.md # 故障排除
```

```markdown
# .claude/knowledge/project.md
## 项目概述

 MyApp是一个基于React的电商平台，使用TypeScript开发。

### 技术栈
- 前端: React 18, TypeScript, Redux Toolkit
- 后端: Node.js, Express, TypeScript
- 数据库: PostgreSQL, Redis
- 部署: Docker, Kubernetes, AWS

### 核心功能
- 用户认证和授权
- 商品管理和展示
- 购物车和订单处理
- 支付集成

### 项目结构
```
src/
├── components/     # 可复用组件
├── features/       # 功能模块
├── hooks/          # 自定义Hook
├── services/       # API服务
├── store/          # 状态管理
└── utils/          # 工具函数
```
```

**知识库管理脚本**：
```javascript
// .claude/scripts/knowledge-manager.js
const fs = require("fs");
const path = require("path");

class KnowledgeManager {
  constructor(projectRoot) {
    this.projectRoot = projectRoot;
    this.knowledgeDir = path.join(projectRoot, ".claude", "knowledge");
  }

  // 添加知识条目
  addEntry(category, title, content) {
    const file = path.join(this.knowledgeDir, `${category}.md`);
    const entry = `\n\n## ${title}\n\n${content}`;

    if (fs.existsSync(file)) {
      fs.appendFileSync(file, entry);
    } else {
      fs.writeFileSync(file, `## ${title}\n\n${content}`);
    }
  }

  // 搜索知识
  search(query) {
    const results = [];
    const files = fs.readdirSync(this.knowledgeDir);

    files.forEach(file => {
      const content = fs.readFileSync(path.join(this.knowledgeDir, file), 'utf8');
      if (content.toLowerCase().includes(query.toLowerCase())) {
        results.push({ file, content });
      }
    });

    return results;
  }
}
```

### 7. **Rules项目配置**

**项目规则定义**：
```json
// .claude/rules/project.json
{
  "code_style": {
    "max_line_length": 120,
    "use_typescript": true,
    "require_jest_tests": true,
    "enforce_eslint": true
  },
  "architecture": {
    "component_structure": "functional",
    "state_management": "redux-toolkit",
    "api_layer": "axios"
  },
  "security": {
    "escape_user_input": true,
    "validate_routes": true,
    "use_csrf_protection": true
  },
  "workflow": {
    "branch_prefix": "feature/",
    "pr_template": "pull-request.md",
    "require_ci_approval": true
  }
}
```

**规则继承配置**：
```json
// .claude/rules/inheritance.json
{
  "global_rules": ["~/.claude/rules/global.json"],
  "project_rules": [".claude/rules/project.json"],
  "feature_rules": {
    "feature/*": ".claude/rules/feature.json",
    "bugfix/*": ".claude/rules/bugfix.json"
  }
}
```

### 8. **Memory项目配置**

**项目记忆配置**：
```json
// .claude/memory/project-config.json
{
  "enabled": true,
  "scope": "project",
  "storage": {
    "path": ".claude/memory/",
    "compress": true,
    "backup": true
  },
  "content_types": {
    "decisions": true,
    "solutions": true,
    "patterns": true,
    "preferences": true,
    "errors": true
  },
  "retention": {
    "project_specific": 180,
    "shared": 90,
    "archived": 365
  }
}
```

**项目记忆管理**：
```javascript
// .claude/scripts/memory.js
const MemoryManager = require('@claude/memory');

class ProjectMemory extends MemoryManager {
  constructor(projectRoot) {
    super(projectRoot);
    this.projectId = this.getProjectId();
  }

  // 项目特定记忆
  async addProjectMemory(type, content, tags = []) {
    return await this.add({
      type,
      content,
      tags: [...tags, this.projectId],
      project: true
    });
  }

  // 获取项目记忆
  async getProjectMemories(type) {
    return await this.search({
      type,
      tags: [this.projectId]
    });
  }

  // 共享记忆
  async shareMemory(memoryId, targetProject) {
    const memory = await this.get(memoryId);
    if (memory && memory.project) {
      memory.sharedWith = [...(memory.sharedWith || []), targetProject];
      return await this.update(memory);
    }
  }
}
```

**自动项目记忆**：
```json
// .claude/auto-memory-triggers.json
{
  "code_changes": {
    "save_pattern": true,
    "save_reasoning": true,
    "save_alternatives": true
  },
  "decisions": {
    "save_architectural": true,
    "save_technical": true,
    "save_business": true
  },
  "errors": {
    "save_root_cause": true,
    "save_solution": true,
    "save_prevention": true
  },
  "interactions": {
    "save_preferences": true,
    "save_workflow": true,
    "save_feedback": true
  }
}
```

## 四、高级集成和最佳实践

### 1. **系统集成**

**Prompt + Agent + Memory组合**：
```bash
# 使用模板启动Agent并自动保存记忆
Task --description "代码审查" --prompt "使用code-review模板审查src/components/" --subagent_type "general-purpose" --save_memory true
```

**MCP + Function Call + Knowledge集成**：
```javascript
// 综合使用多个组件
async function deployWithBestPractice(env) {
  // 从知识库获取最佳实践
  const bestPractices = await knowledge.get("deployment", env);

  // 使用MCP检查环境
  const envStatus = await mcp__deploy__checkEnvironment(env);

  // 调用项目函数执行部署
  const result = await deployFunction(env);

  // 保存部署记忆
  await memory.addProjectMemory("deployment", {
    env,
    result,
    practices: bestPractices
  });

  return result;
}
```

### 2. **性能优化**

**缓存配置**：
```json
// .claude/cache.json
{
  "prompts": {
    "ttl": 3600,
    "max_size": "100MB"
  },
  "knowledge": {
    "ttl": 86400,
    "preload": true
  },
  "function_results": {
    "ttl": 1800
  },
  "memory": {
    "ttl": 604800,
    "compress": true
  }
}
```

**并行处理**：
```bash
# 并行运行多个任务
Task --description "并行任务" --prompt "同时检查代码和运行测试" --subagent_type "general-purpose" &

Task --description "构建文档" --prompt "生成API文档" --subagent_type "general-purpose" &
```

### 3. **监控和调试**

**日志配置**：
```json
// .claude/logging.json
{
  "level": "debug",
  "outputs": ["file", "console"],
  "file_path": ".claude/logs/app.log",
  "format": "json"
}
```

**性能监控**：
```javascript
// .claude/monitoring/performance.js
class PerformanceMonitor {
  track(name, fn) {
    const start = Date.now();
    const result = fn();
    const duration = Date.now() - start;

    logMetric(`${name}_duration`, duration);
    return result;
  }
}
```

## 五、总结

通过以上配置，可以建立一个强大、灵活的AI辅助开发环境：

1. **Prompt**：提供精确的指令和上下文
2. **Agent**：执行复杂的多步骤任务
3. **Function Call**：实现与开发工具的无缝集成
4. **Skill**：提供快速访问的特定功能
5. **MCP**：扩展AI的能力边界
6. **Knowledge**：提供项目和专业领域参考
7. **Rules**：确保输出质量和安全性
8. **Memory**：保存和重用经验和知识

合理的配置和使用这些工具，可以显著提升开发效率，减少重复性工作，并确保代码质量和一致性。记住要定期维护和更新知识库、记忆和规则，以保持AI助手的相关性和有效性。
