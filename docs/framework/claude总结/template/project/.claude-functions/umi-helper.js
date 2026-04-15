/**
 * Umi 项目专用函数
 * 提供常用的 Umi 操作
 */

const path = require("path");
const fs = require("fs");

/**
 * 获取 Umi 配置
 */
exports.getUmiConfig = async () => {
  const configPath = path.join(process.cwd(), "config/config.ts");
  if (fs.existsSync(configPath)) {
    const configContent = await read(configPath);
    return eval(`(function() { ${configContent} })()`);
  }
  return null;
};

/**
 * 创建 Umi 插件
 */
exports.createUmiPlugin = async (name, options = {}) => {
  const pluginTemplate = `
import { definePlugin } from '@umijs/max';

export default definePlugin({
  name: '${name}',
  ${Object.keys(options).length > 0 ? `options: ${JSON.stringify(options, null, 2)},` : ''}
  setup(app) {
    // 插件初始化逻辑
  },
});
`;

  const pluginPath = path.join(process.cwd(), `src/plugins/${name}.ts`);
  await write(pluginPath, pluginTemplate);
  return pluginPath;
};

/**
 * 检查 Umi 版本
 */
exports.checkUmiVersion = async () => {
  const pkgPath = path.join(process.cwd(), "package.json");
  const pkg = await read(pkgPath);
  const dependencies = JSON.parse(pkg).dependencies || {};
  const umiVersion = dependencies["@umijs/max"];

  if (!umiVersion) {
    throw new Error("未找到 @umijs/max 依赖");
  }

  return {
    version: umiVersion,
    major: umiVersion.split(".")[0],
    minor: umiVersion.split(".")[1],
    patch: umiVersion.split(".")[2]
  };
};

/**
 * 生成路由配置
 */
exports.generateRoute = async (routePath, options = {}) => {
  const routeConfig = {
    path: routePath,
    component: `./pages/${routePath}/index`,
    ...options
  };

  const routesPath = path.join(process.cwd(), ".umirc.ts");
  const routesContent = await read(routesPath) || "";

  // 解析现有路由配置
  let routes = [];
  if (routesContent.includes("routes:")) {
    const routesMatch = routesContent.match(/routes:\s*\[(.*?)\]/s);
    if (routesMatch) {
      routes = JSON.parse(`[${routesMatch[1]}]`);
    }
  }

  // 添加新路由
  routes.push(routeConfig);

  // 更新配置
  const newContent = routesContent.replace(
    /routes:\s*\[.*?\]/s,
    `routes: ${JSON.stringify(routes, null, 2)}`
  ) || `${routesContent}\nroutes: ${JSON.stringify(routes, null, 2)}`;

  await write(routesPath, newContent);
  return routeConfig;
};

/**
 * 创建 Umi 插件模板
 */
exports.createUmiPluginTemplate = async (pluginName) => {
  const template = `
import { definePlugin, RequestPlugin } from '@umijs/max';

export default definePlugin({
  name: '${pluginName}',
  setup() {
    // 插件初始化
    return {
      plugins: [
        new RequestPlugin({
          requestConfig: {
            // 请求配置
          }
        })
      ]
    };
  }
});
`;

  const pluginDir = path.join(process.cwd(), "src/plugins");
  if (!fs.existsSync(pluginDir)) {
    fs.mkdirSync(pluginDir, { recursive: true });
  }

  const pluginPath = path.join(pluginDir, `${pluginName}.ts`);
  await write(pluginPath, template);

  return pluginPath;
};