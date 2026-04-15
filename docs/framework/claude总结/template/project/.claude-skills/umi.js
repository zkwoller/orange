/**
 * Umi 项目技能
 * 提供快速操作 Umi 项目的命令
 */

module.exports = {
  name: "umi",
  description: "Umi 项目操作技能",
  usage: "/umi <command> [options]",
  execute: async (args, options) => {
    const command = args[0];

    switch (command) {
      case "dev":
        return await startDevServer();
      case "build":
        return await buildProject();
      case "start":
        return await startProduction();
      case "new":
        return await createNewProject(args[1], options);
      case "plugin":
        return await managePlugin(args[1], options);
      case "route":
        return await manageRoute(args[1], options);
      default:
        return help();
    }
  }
};

async function startDevServer() {
  return await bash("npm run dev");
}

async function buildProject() {
  const { stdout } = await bash("npm run build");
  return {
    success: true,
    message: "构建完成",
    output: stdout
  };
}

async function startProduction() {
  return await bash("npm start");
}

async function createNewProject(projectName, options) {
  const template = options.template || "react";
  const { stdout } = await bash(`npx create-umi@latest ${projectName} --template ${template}`);

  return {
    success: true,
    message: `项目 ${projectName} 创建成功`,
    output: stdout
  };
}

async function managePlugin(action, options) {
  switch (action) {
    case "add":
      const pluginName = options.name;
      await bash(`npx umi plugin add ${pluginName}`);
      return { success: true, message: `插件 ${pluginName} 添加成功` };

    case "remove":
      const removeName = options.name;
      await bash(`npx umi plugin remove ${removeName}`);
      return { success: true, message: `插件 ${removeName} 移除成功` };

    case "list":
      const { stdout } = await bash("npx umi plugin list");
      return { success: true, output: stdout };

    default:
      return "支持的命令: add, remove, list";
  }
}

async function manageRoute(action, options) {
  switch (action) {
    case "create":
      const path = options.path;
      await generateRoute(path, options);
      return { success: true, message: `路由 ${path} 创建成功` };

    case "list":
      const routesContent = await read(".umirc.ts");
      return { success: true, output: routesContent };

    default:
      return "支持的命令: create, list";
  }
}

function help() {
  return `
Umi 项目操作命令:

/umi dev          - 启动开发服务器
/umi build        - 构建生产版本
/umi start        - 启动生产服务器
/umi new [name]   - 创建新项目
/umi plugin add   - 添加插件
/umi plugin remove - 移除插件
/umi plugin list  - 列出插件
/umi route create - 创建路由
/umi route list   - 列出路由
  `;
}