const { Server } = require("@modelcontextprotocol/server/sdk");

const server = new Server(
  {
    name: "react-devtools-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// React 开发工具
server.setRequestHandler(ToolsRequestSchema, async (request) => {
  return {
    tools: [
      {
        name: "analyze-component",
        description: "分析 React 组件性能",
        inputSchema: {
          type: "object",
          properties: {
            componentPath: { type: "string" },
            props: { type: "object" }
          },
          required: ["componentPath"]
        }
      },
      {
        name: "check-hooks",
        description: "检查 Hooks 使用",
        inputSchema: {
          type: "object",
          properties: {
            componentPath: { type: "string" }
          },
          required: ["componentPath"]
        }
      },
      {
        name: "optimize-render",
        description: "获取渲染优化建议",
        inputSchema: {
          type: "object",
          properties: {
            componentPath: { type: "string" },
            analysis: { type: "object" }
          },
          required: ["componentPath"]
        }
      },
      {
        name: "check-types",
        description: "检查 TypeScript 类型定义",
        inputSchema: {
          type: "object",
          properties: {
            componentPath: { type: "string" }
          },
          required: ["componentPath"]
        }
      }
    ]
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "analyze-component":
        const analysis = await analyzeComponent(args.componentPath, args.props);
        return { content: [{ type: "text", text: JSON.stringify(analysis, null, 2) }] };

      case "check-hooks":
        const hooksCheck = await checkHooks(args.componentPath);
        return { content: [{ type: "text", text: JSON.stringify(hooksCheck, null, 2) }] };

      case "optimize-render":
        const optimization = await optimizeRender(args.componentPath, args.analysis);
        return { content: [{ type: "text", text: JSON.stringify(optimization, null, 2) }] };

      case "check-types":
        const typeCheck = await checkTypes(args.componentPath);
        return { content: [{ type: "text", text: JSON.stringify(typeCheck, null, 2) }] };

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
        uri: "react://components",
        name: "React Components",
        description: "项目中的 React 组件",
        mimeType: "application/json"
      },
      {
        uri: "react://hooks",
        name: "React Hooks",
        description: "项目中的自定义 Hooks",
        mimeType: "application/json"
      },
      {
        uri: "react://performance",
        name: "Performance Metrics",
        description: "组件性能指标",
        mimeType: "application/json"
      }
    ]
  };
});

// 辅助函数
async function analyzeComponent(componentPath, props = {}) {
  // 读取组件文件
  const componentContent = await read(componentPath);

  // 分析组件
  const analysis = {
    name: componentPath.split('/').pop(),
    size: componentContent.length,
    props: analyzeProps(componentContent),
    state: analyzeState(componentContent),
    effects: analyzeEffects(componentContent),
    hooks: analyzeHooks(componentContent),
    performance: {
      hasMemo: /React\.memo/.test(componentContent),
      hasUseMemo: /useMemo/.test(componentContent),
      hasUseCallback: /useCallback/.test(componentContent),
      mightHaveRenderIssues: checkRenderIssues(componentContent)
    }
  };

  return analysis;
}

function analyzeProps(content) {
  const propMatches = content.match(/interface\s+\w+Props\s*{([^}]+)}/s);
  if (propMatches) {
    return propMatches[1].split('\n').map(p => p.trim()).filter(p => p && !p.startsWith('}'));
  }
  return [];
}

function analyzeState(content) {
  const stateMatches = content.match(/useState\([^)]+\)/g);
  return stateMatches ? stateMatches.length : 0;
}

function analyzeEffects(content) {
  const effectMatches = content.match(/useEffect\([^)]*\)/g);
  return effectMatches ? effectMatches.length : 0;
}

function analyzeHooks(content) {
  const hookMatches = content.match(/use\w+/g);
  return hookMatches ? [...new Set(hookMatches)] : [];
}

function checkRenderIssues(content) {
  const issues = [];

  // 检查是否在渲染中创建新函数
  if (content.includes('onClick={() =>')) {
    issues.push('内联函数可能影响性能');
  }

  // 检查是否在渲染中创建新数组/对象
  if (content.includes('useState([ ])') || content.includes('useState({ })')) {
    issues.push('初始值应该使用常量');
  }

  // 检查依赖数组
  if (content.includes('useEffect(') && !content.includes('useEffect(')) {
    issues.push('useEffect 缺少依赖数组');
  }

  return issues;
}

async function checkHooks(componentPath) {
  const content = await read(componentPath);

  const hooks = {
    totalHooks: (content.match(/use\w+/g) || []).length,
    useState: (content.match(/useState/g) || []).length,
    useEffect: (content.match(/useEffect/g) || []).length,
    useMemo: (content.match(/useMemo/g) || []).length,
    useCallback: (content.match(/useCallback/g) || []).length,
    useContext: (content.match(/useContext/g) || []).length,
    customHooks: extractCustomHooks(content)
  };

  const issues = [];

  // 检查 hooks 顺序
  const hookOrder = content.match(/use\w+/g) || [];
  const wrongOrder = checkHookOrder(hookOrder);
  if (wrongOrder.length > 0) {
    issues.push('Hooks 顺序不规范');
  }

  // 检查依赖数组
  const effects = content.match(/useEffect\([^)]*\)/g) || [];
  effects.forEach(effect => {
    if (!effect.includes('[')) {
      issues.push('useEffect 缺少依赖数组');
    }
  });

  return {
    hooks,
    issues,
    score: calculateHookScore(hooks, issues)
  };
}

function extractCustomHooks(content) {
  const customMatches = content.match(/use\w+/g);
  return customMatches ? customMatches.filter(h => ![
    'useState', 'useEffect', 'useContext', 'useReducer',
    'useMemo', 'useCallback', 'useRef', 'useImperativeHandle'
  ].includes(h)) : [];
}

function checkHookOrder(hooks) {
  const correctOrder = ['useState', 'useEffect', 'useContext', 'useReducer', 'useMemo', 'useCallback'];
  let lastCorrectIndex = -1;

  return hooks.filter((hook, index) => {
    const hookIndex = correctOrder.indexOf(hook);
    if (hookIndex !== -1 && hookIndex < lastCorrectIndex) {
      return true;
    }
    if (hookIndex !== -1) {
      lastCorrectIndex = hookIndex;
    }
    return false;
  });
}

function calculateHookScore(hooks, issues) {
  let score = 100;
  score -= issues.length * 10;
  score -= Math.max(0, hooks.totalHooks - 5) * 5;
  return Math.max(0, score);
}

async function optimizeRender(componentPath, analysis) {
  const suggestions = [];

  if (!analysis.performance.hasMemo) {
    suggestions.push({
      type: 'component',
      message: '使用 React.memo 包装组件以避免不必要的重渲染',
      code: `
const OptimizedComponent = React.memo(function MyComponent(props) {
  // 组件逻辑
});
      `
    });
  }

  if (analysis.effects > 2) {
    suggestions.push({
      type: 'effects',
      message: '过多的 useEffect 可能影响性能，考虑合并或优化',
      code: `
// 合并多个 useEffect
useEffect(() => {
  // 合并的副作用逻辑
}, [deps1, deps2, deps3]);
      `
    });
  }

  if (analysis.performance.mightHaveRenderIssues.length > 0) {
    suggestions.push({
      type: 'render',
      message: '发现潜在的渲染性能问题',
      issues: analysis.performance.mightHaveRenderIssues,
      code: `
// 优化内联函数
const handleClick = useCallback(() => {
  // 处理逻辑
}, [dependency]);

// 使用常量作为初始值
const initialState = { count: 0 };
const [state, setState] = useState(initialState);
      `
    });
  }

  return {
    suggestions,
    estimatedImprovement: calculateImprovement(suggestions)
  };
}

function calculateImprovement(suggestions) {
  const baseImprovement = 20;
  const improvement = suggestions.length * baseImprovement;
  return Math.min(90, 100 - improvement);
}

async function checkTypes(componentPath) {
  const content = await read(componentPath);

  const typeCheck = {
    hasInterface: /interface\s+\w+\s*{/.test(content),
    hasType: /type\s+\w+\s*=/.test(content),
    hasPropTypes: /propTypes/.test(content),
    propTypingScore: 0,
    issues: []
  };

  // 计算类型打分
  if (typeCheck.hasInterface) {
    typeCheck.propTypingScore += 30;
  }

  if (content.includes(': string') || content.includes(': number') || content.includes(': boolean')) {
    typeCheck.propTypingScore += 20;
  }

  if (content.includes('React.FC')) {
    typeCheck.propTypingScore += 20;
  }

  // 检查问题
  if (!typeCheck.hasInterface && !typeCheck.hasType) {
    typeCheck.issues.push('缺少类型定义');
  }

  if (content.includes('any')) {
    typeCheck.issues.push('使用了 any 类型');
  }

  if (content.includes(': React.ReactNode') && !typeCheck.hasInterface) {
    typeCheck.issues.push('使用了 React.ReactNode 但没有定义接口');
  }

  return typeCheck;
}

server.run();