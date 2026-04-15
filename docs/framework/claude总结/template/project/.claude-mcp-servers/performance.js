const { Server } = require("@modelcontextprotocol/server/sdk");

const server = new Server(
  {
    name: "performance-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// 性能分析工具
server.setRequestHandler(ToolsRequestSchema, async (request) => {
  return {
    tools: [
      {
        name: "analyze-bundle",
        description: "分析打包产物大小",
        inputSchema: {
          type: "object",
          properties: {
            buildPath: { type: "string" },
            analyzeType: { type: "string", enum: ["size", "time", "both"] }
          },
          required: ["buildPath"]
        }
      },
      {
        name: "measure-performance",
        description: "测量页面性能指标",
        inputSchema: {
          type: "object",
          properties: {
            url: { type: "string" },
            metrics: {
              type: "array",
              items: {
                type: "string",
                enum: ["FCP", "LCP", "CLS", "FID", "TTFB"]
              }
            }
          },
          required: ["url"]
        }
      },
      {
        name: "detect-performance-issues",
        description: "检测性能问题",
        inputSchema: {
          type: "object",
          properties: {
            componentPath: { type: "string" },
            options: {
              type: "object",
              properties: {
                checkRender: { type: "boolean" },
                checkState: { type: "boolean" },
                checkBundle: { type: "boolean" }
              }
            }
          },
          required: ["componentPath"]
        }
      },
      {
        name: "generate-performance-report",
        description: "生成性能报告",
        inputSchema: {
          type: "object",
          properties: {
            projectPath: { type: "string" },
            reportType: { type: "string", enum: ["summary", "detailed", "trend"] },
            timeframe: { type: "string" }
          },
          required: ["projectPath"]
        }
      }
    ]
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "analyze-bundle":
        const bundleAnalysis = await analyzeBundle(args.buildPath, args.analyzeType);
        return { content: [{ type: "text", text: JSON.stringify(bundleAnalysis, null, 2) }] };

      case "measure-performance":
        const performanceMetrics = await measurePerformance(args.url, args.metrics);
        return { content: [{ type: "text", text: JSON.stringify(performanceMetrics, null, 2) }] };

      case "detect-performance-issues":
        const issues = await detectPerformanceIssues(args.componentPath, args.options);
        return { content: [{ type: "text", text: JSON.stringify(issues, null, 2) }] };

      case "generate-performance-report":
        const report = await generatePerformanceReport(args.projectPath, args.reportType, args.timeframe);
        return { content: [{ type: "text", text: JSON.stringify(report, null, 2) }] };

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
        uri: "performance://bundle",
        name: "Bundle Analysis",
        description: "项目打包分析数据",
        mimeType: "application/json"
      },
      {
        uri: "performance://metrics",
        name: "Performance Metrics",
        description: "性能指标数据",
        mimeType: "application/json"
      },
      {
        uri: "performance://issues",
        name: "Performance Issues",
        description: "性能问题清单",
        mimeType: "application/json"
      },
      {
        uri: "performance://reports",
        name: "Performance Reports",
        description: "性能报告",
        mimeType: "application/json"
      }
    ]
  };
});

// 辅助函数
async function analyzeBundle(buildPath, analyzeType = "both") {
  const fs = require("fs");
  const path = require("path");

  const bundleDir = path.join(process.cwd(), buildPath);
  const files = fs.readdirSync(bundleDir);

  const analysis = {
    totalSize: 0,
    files: [],
    largestFiles: [],
    duplicates: [],
    suggestions: []
  };

  // 分析每个文件
  files.forEach(file => {
    const filePath = path.join(bundleDir, file);
    const stats = fs.statSync(filePath);
    const size = stats.size;

    analysis.totalSize += size;
    analysis.files.push({
      name: file,
      size,
      formatted: formatBytes(size)
    });

    // 找出最大的文件
    if (size > 50 * 1024) { // 大于50KB
      analysis.largestFiles.push({
        name: file,
        size,
        percentage: (size / analysis.totalSize * 100).toFixed(2) + '%'
      });
    }
  });

  // 排序找出最大的文件
  analysis.largestFiles.sort((a, b) => b.size - a.size);
  analysis.largestFiles = analysis.largestFiles.slice(0, 5);

  // 检测重复代码
  checkDuplicates(analysis);

  // 生成建议
  generateBundleSuggestions(analysis);

  // 根据分析类型返回不同数据
  if (analyzeType === "size") {
    return { sizeAnalysis: analysis };
  } else if (analyzeType === "time") {
    return { timeAnalysis: await analyzeBuildTime(buildPath) };
  } else {
    return analysis;
  }
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function checkDuplicates(analysis) {
  // 模拟检测重复代码
  analysis.duplicates = [
    {
      file1: "lib.js",
      file2: "vendor.js",
      percentage: "15%"
    }
  ];
}

function generateBundleSuggestions(analysis) {
  const { totalSize } = analysis;

  if (totalSize > 500 * 1024) { // 大于500KB
    analysis.suggestions.push({
      type: "size",
      message: "Bundle 过大，考虑代码分割",
      solutions: [
        "使用 dynamic import 懒加载",
        "提取第三方库到 vendor chunk",
        "移除未使用的依赖"
      ]
    });
  }

  if (analysis.largestFiles.length > 0) {
    analysis.suggestions.push({
      type: "optimization",
      message: "发现大文件，建议优化",
      details: analysis.largestFiles.map(f => `${f.name}: ${f.formatted} (${f.percentage})`)
    });
  }
}

async function analyzeBuildTime(buildPath) {
  // 模拟构建时间分析
  return {
    totalTime: 45.2,
    phases: {
      compiling: 20.5,
      bundling: 15.8,
      minifying: 8.9
    },
    improvement: "优化依赖可以减少 15% 时间"
  };
}

async function measurePerformance(url, metrics = ["FCP", "LCP", "CLS"]) {
  // 模拟性能测量
  const results = {};

  metrics.forEach(metric => {
    results[metric] = {
      value: Math.random() * 2000 + 500, // 模拟数值
      status: Math.random() > 0.3 ? "good" : "needs-improvement",
      threshold: getThreshold(metric)
    };
  });

  return {
    url,
    timestamp: new Date().toISOString(),
    metrics: results,
    overallScore: calculateOverallScore(results)
  };
}

function getThreshold(metric) {
  const thresholds = {
    FCP: 1800,
    LCP: 2500,
    CLS: 0.1,
    FID: 100,
    TTFB: 600
  };
  return thresholds[metric];
}

function calculateOverallScore(metrics) {
  let score = 100;
  Object.values(metrics).forEach(metric => {
    if (metric.status === "needs-improvement") {
      score -= 20;
    }
  });
  return Math.max(0, score);
}

async function detectPerformanceIssues(componentPath, options = {}) {
  const content = await read(componentPath);

  const issues = {
    render: [],
    state: [],
    bundle: [],
    overall: []
  };

  if (options.checkRender) {
    // 检查渲染性能问题
    if (content.includes('.map(') && content.includes('useState')) {
      issues.render.push({
        type: "list-render",
        severity: "medium",
        message: "列表渲染可能存在性能问题",
        suggestion: "使用 React.memo 或 useMemo 优化"
      });
    }

    if (content.includes('onClick={() =>') && !content.includes('useCallback')) {
      issues.render.push({
        type: "inline-function",
        severity: "low",
        message: "内联函数可能影响性能",
        suggestion: "使用 useCallback 优化"
      });
    }
  }

  if (options.checkState) {
    // 检查状态管理问题
    const stateCount = (content.match(/useState/g) || []).length;
    if (stateCount > 5) {
      issues.state.push({
        type: "too-many-states",
        severity: "medium",
        message: "状态过多，考虑使用 useReducer",
        suggestion: "使用 useReducer 管理相关状态"
      });
    }

    if (content.includes('useEffect(') && !content.includes('[')) {
      issues.state.push({
        type: "missing-dependencies",
        severity: "high",
        message: "useEffect 缺少依赖数组",
        suggestion: "添加必要的依赖数组"
      });
    }
  }

  if (options.checkBundle) {
    // 检查 Bundle 大小
    issues.bundle = await checkBundleSize(componentPath);
  }

  // 计算总体问题
  issues.overall = calculateOverallIssues(issues);

  return issues;
}

async function checkBundleSize(componentPath) {
  // 模拟检查 Bundle 大小
  return [
    {
      type: "large-dependency",
      severity: "medium",
      message: "组件依赖较大",
      suggestion: "考虑按需加载"
    }
  ];
}

function calculateOverallIssues(issues) {
  const allIssues = [...issues.render, ...issues.state, ...issues.bundle];
  const severeCount = allIssues.filter(i => i.severity === "high").length;
  const mediumCount = allIssues.filter(i => i.severity === "medium").length;

  return {
    total: allIssues.length,
    severe: severeCount,
    medium: mediumCount,
    score: Math.max(0, 100 - severeCount * 30 - mediumCount * 10)
  };
}

async function generatePerformanceReport(projectPath, reportType = "summary", timeframe = "7d") {
  const report = {
    project: projectPath,
    timeframe,
    generatedAt: new Date().toISOString(),
    reportType
  };

  switch (reportType) {
    case "summary":
      report.summary = await getPerformanceSummary(projectPath, timeframe);
      break;
    case "detailed":
      report.detailed = await getDetailedReport(projectPath, timeframe);
      break;
    case "trend":
      report.trend = await getTrendReport(projectPath, timeframe);
      break;
  }

  return report;
}

async function getPerformanceSummary(projectPath, timeframe) {
  return {
    pages: 15,
    averageScore: 78,
    issues: {
      critical: 2,
      warning: 8,
      info: 15
    },
    topIssues: [
      "Large bundle size",
      "Slow LCP",
      "Missing lazy loading"
    ]
  };
}

async function getDetailedReport(projectPath, timeframe) {
  return {
    pages: await getPageDetails(projectPath),
    resources: await getResourceDetails(projectPath),
    recommendations: await getRecommendations(projectPath)
  };
}

async function getTrendReport(projectPath, timeframe) {
  return {
    scores: [
      { date: "2024-01-01", score: 65 },
      { date: "2024-01-02", score: 68 },
      { date: "2024-01-03", score: 72 },
      { date: "2024-01-04", score: 78 }
    ],
    trend: "improving",
    change: "+13%"
  };
}

async function getPageDetails(projectPath) {
  return [
    { path: "/home", score: 85, issues: 2 },
    { path: "/dashboard", score: 72, issues: 5 }
  ];
}

async function getResourceDetails(projectPath) {
  return [
    { name: "main.js", size: "256KB", improvement: "Extract vendor" },
    { name: "styles.css", size: "48KB", improvement: "Remove unused" }
  ];
}

async function getRecommendations(projectPath) {
  return [
    {
      priority: "high",
      action: "Implement code splitting",
      impact: "Reduce bundle size by 40%"
    },
    {
      priority: "medium",
      action: "Optimize images",
      impact: "Improve LCP by 500ms"
    }
  ];
}

server.run();