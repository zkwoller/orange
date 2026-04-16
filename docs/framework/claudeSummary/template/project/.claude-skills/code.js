/**
 * 代码管理技能
 * 提供代码审查、格式化、优化等功能
 */

module.exports = {
  name: "code",
  description: "代码管理技能",
  usage: "/code <command> [options]",
  execute: async (args, options) => {
    const command = args[0];

    switch (command) {
      case "lint":
        return await runLinting(options);
      case "format":
        return await runFormatting(options);
      case "review":
        return await runCodeReview(args[1], options);
      case "optimize":
        return await optimizeCode(args[1], options);
      case "test":
        return await runTests(options);
      case "type-check":
        return await runTypeCheck(options);
      default:
        return help();
    }
  }
};

async function runLinting(options) {
  const files = options.files || "**/*.{js,jsx,ts,tsx}";
  const { stdout, stderr } = await bash(`npm run lint -- ${files}`);

  if (stderr) {
    return {
      success: false,
      message: "ESLint 检查发现问题",
      errors: stderr
    };
  }

  return {
    success: true,
    message: "ESLint 检查通过",
    output: stdout
  };
}

async function runFormatting(options) {
  const files = options.files || "**/*.{js,jsx,ts,tsx,css,less}";
  const { stdout, stderr } = await bash(`npm run format -- ${files}`);

  return {
    success: !stderr,
    message: stderr ? "格式化发现问题" : "格式化完成",
    output: stdout + stderr
  };
}

async function runCodeReview(target, options) {
  const templateFile = options.template || "code-review";

  // 使用代码审查模板
  const promptTemplate = await read(`.claude/prompts/${templateFile}.tsx`);

  // 读取目标文件
  const fileContent = await read(target);

  // 使用Agent进行代码审查
  return await Task({
    description: "代码审查",
    prompt: `使用 ${templateFile} 模板审查以下代码：\n\n${fileContent}`,
    subagent_type: "general-purpose"
  });
}

async function optimizeCode(target, options) {
  const type = options.type || "performance";

  switch (type) {
    case "performance":
      return await optimizePerformance(target);
    case "bundle":
      return await optimizeBundle();
    case "component":
      return await optimizeComponent(target);
    default:
      return { success: false, message: "不支持的优化类型" };
  }
}

async function optimizePerformance(target) {
  const analysis = await analyzePerformance(target);

  const suggestions = [
    "使用 React.memo 优化组件重渲染",
    "使用 useMemo 和 useCallback 优化计算",
    "实现代码分割，减少首屏加载时间",
    "使用 React.lazy 和 Suspense 实现懒加载",
    "优化图片和静态资源加载"
  ];

  const fixes = `
// 优化建议示例：
1. 添加 React.memo
const OptimizedComponent = React.memo(function MyComponent({ props }) {
  // 组件逻辑
});

2. 使用 useMemo
const expensiveValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);

3. 使用 useCallback
const handleClick = useCallback(() => {
  // 处理逻辑
}, [dependency]);
`;

  return {
    success: true,
    message: "性能优化分析完成",
    analysis,
    suggestions,
    fixes
  };
}

async function optimizeBundle() {
  const { stdout } = await bash("npm run analyze");

  const optimizationTips = [
    "使用 dynamic import() 按需加载组件",
    "移除未使用的依赖",
    "使用 tree shaking",
    "压缩代码和资源",
    "使用 CDN 加速静态资源"
  ];

  return {
    success: true,
    message: "Bundle 优化分析完成",
    output: stdout,
    tips: optimizationTips
  };
}

async function optimizeComponent(target) {
  const code = await read(target);

  // 分析组件结构
  const analysis = {
    componentCount: (code.match(/function /g) || []).length,
    hooksCount: (code.match(/use[A-Z]/g) || []).length,
    stateCount: (code.match(/useState/g) || []).length,
    effectCount: (code.match(/useEffect/g) || []).length
  };

  const refactorSuggestions = [
    "拆分大组件为小组件",
    "提取可复用的逻辑到自定义 Hook",
    "减少 state 数量，考虑使用 useReducer",
    "添加错误边界组件",
    "实现重试机制"
  ];

  return {
    success: true,
    message: "组件优化分析完成",
    analysis,
    suggestions: refactorSuggestions
  };
}

async function runTests(options) {
  const type = options.type || "unit";
  const coverage = options.coverage ? ` -- --coverage` : "";

  switch (type) {
    case "unit":
      const { stdout: unitStdout } = await bash(`npm run test ${coverage}`);
      return {
        success: true,
        message: "单元测试完成",
        output: unitStdout
      };

    case "integration":
      const { stdout: intStdout } = await bash("npm run test:integration");
      return {
        success: true,
        message: "集成测试完成",
        output: intStdout
      };

    case "e2e":
      const { stdout: e2eStdout } = await bash("npm run test:e2e");
      return {
        success: true,
        message: "端到端测试完成",
        output: e2eStdout
      };

    default:
      return { success: false, message: "不支持的测试类型" };
  }
}

async function runTypeCheck(options) {
  const { stdout, stderr } = await bash("npm run type-check");

  return {
    success: !stderr,
    message: stderr ? "类型检查发现错误" : "类型检查通过",
    output: stdout + stderr
  };
}

async function analyzePerformance(target) {
  const code = await read(target);

  // 简单的性能分析
  const issues = [];

  // 检查是否有性能问题
  if (code.includes('.map(') && code.includes('useState')) {
    issues.push("列表渲染可能存在性能问题，考虑使用 React.memo");
  }

  if (code.includes('useEffect') && !code.includes('[]')) {
    issues.push("useEffect 缺少依赖数组，可能导致不必要的重新渲染");
  }

  if (code.includes('React.memo')) {
    issues.push("使用了 React.memo 优化");
  }

  return {
    issues,
    score: Math.max(0, 100 - issues.length * 10)
  };
}

function help() {
  return `
代码管理命令:

/code lint [options]      - 运行 ESLint 检查
/code format [options]    - 运行代码格式化
/code review <target>     - 代码审查
/code optimize [type]     - 代码优化
/code test [type]         - 运行测试
/code type-check         - 运行类型检查

优化类型:
- performance: 性能优化
- bundle: Bundle 优化
- component: 组件优化

测试类型:
- unit: 单元测试
- integration: 集成测试
- e2e: 端到端测试

使用示例:
/code lint --files="src/components/**/*"
/code format
/code optimize performance
/code test --coverage
  `;
}