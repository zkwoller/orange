const { Server } = require("@modelcontextprotocol/server/sdk");

const server = new Server(
  {
    name: "github-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// GitHub 工具
server.setRequestHandler(ToolsRequestSchema, async (request) => {
  return {
    tools: [
      {
        name: "create-pr",
        description: "创建 Pull Request",
        inputSchema: {
          type: "object",
          properties: {
            title: { type: "string" },
            body: { type: "string" },
            head: { type: "string" },
            base: { type: "string" },
            labels: { type: "array", items: { type: "string" } }
          },
          required: ["title", "head", "base"]
        }
      },
      {
        name: "get-pr",
        description: "获取 Pull Request 信息",
        inputSchema: {
          type: "object",
          properties: {
            number: { type: "number" }
          },
          required: ["number"]
        }
      },
      {
        name: "list-prs",
        description: "列出 Pull Requests",
        inputSchema: {
          type: "object",
          properties: {
            state: { type: "string", enum: ["open", "closed", "all"] },
            labels: { type: "array", items: { type: "string" } }
          }
        }
      },
      {
        name: "create-issue",
        description: "创建 Issue",
        inputSchema: {
          type: "object",
          properties: {
            title: { type: "string" },
            body: { type: "string" },
            labels: { type: "array", items: { type: "string" } },
            assignees: { type: "array", items: { type: "string" } }
          },
          required: ["title", "body"]
        }
      }
    ]
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "create-pr":
        // 实现 PR 创建逻辑
        const pr = await createPullRequest(args);
        return { content: [{ type: "text", text: JSON.stringify(pr, null, 2) }] };

      case "get-pr":
        // 实现 PR 获取逻辑
        const prInfo = await getPullRequest(args.number);
        return { content: [{ type: "text", text: JSON.stringify(prInfo, null, 2) }] };

      case "list-prs":
        // 实现 PR 列表逻辑
        const prs = await listPullRequests(args);
        return { content: [{ type: "text", text: JSON.stringify(prs, null, 2) }] };

      case "create-issue":
        // 实现 Issue 创建逻辑
        const issue = await createIssue(args);
        return { content: [{ type: "text", text: JSON.stringify(issue, null, 2) }] };

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    return { content: [{ type: "text", text: `Error: ${error.message}` }] };
  }
});

server.setRequestHandler(ResourcesRequestSchema, async (request) => {
  return {
    resources: [
      {
        uri: "github://repos/{owner}/{repo}/pulls",
        name: "Pull Requests",
        description: "仓库的 Pull Requests",
        mimeType: "application/json"
      },
      {
        uri: "github://repos/{owner}/{repo}/issues",
        name: "Issues",
        description: "仓库的 Issues",
        mimeType: "application/json"
      }
    ]
  };
});

// 辅助函数
async function createPullRequest({ title, body, head, base, labels = [] }) {
  // 这里应该调用 GitHub API
  console.log(`Creating PR: ${title}`);
  console.log(`Head: ${head}, Base: ${base}`);

  return {
    number: 123,
    title,
    body,
    state: "open",
    html_url: `https://github.com/owner/repo/pull/123`,
    labels: labels
  };
}

async function getPullRequest(number) {
  // 这里应该调用 GitHub API
  return {
    number,
    title: `Feature ${number}`,
    body: "这是一个新功能的实现",
    state: "open",
    user: { login: "developer" },
    labels: ["feature", "enhancement"]
  };
}

async function listPullRequests({ state = "open", labels = [] }) {
  // 这里应该调用 GitHub API
  return [
    {
      number: 123,
      title: "Feature: 新功能",
      state: "open",
      labels: ["feature"]
    },
    {
      number: 124,
      title: "Bugfix: 修复问题",
      state: "closed",
      labels: ["bug"]
    }
  ];
}

async function createIssue({ title, body, labels = [], assignees = [] }) {
  // 这里应该调用 GitHub API
  return {
    number: 456,
    title,
    body,
    state: "open",
    html_url: `https://github.com/owner/repo/issues/456`,
    labels,
    assignees
  };
}

server.run();