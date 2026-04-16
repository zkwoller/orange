/**
 * Ant Design 项目技能
 * 提供快速操作 Ant Design 项目的命令
 */

module.exports = {
  name: "antd",
  description: "Ant Design 项目操作技能",
  usage: "/antd <command> [options]",
  execute: async (args, options) => {
    const command = args[0];

    switch (command) {
      case "install":
        return await installAntd();
      case "theme":
        return await updateTheme(options);
      case "icon":
        return await manageIcons(options);
      case "pro":
        return await manageProComponents(args[1], options);
      case "component":
        return await createComponent(args[1], args[2], options);
      case "migration":
        return await migrateVersion();
      default:
        return help();
    }
  }
};

async function installAntd() {
  const { stdout } = await bash("npm install antd@latest @ant-design/pro-components@latest");
  const { stdout: pluginStdout } = await bash("npm install @umijs/plugins@latest");

  return {
    success: true,
    message: "Ant Design 安装完成",
    output: stdout + "\n" + pluginStdout
  };
}

async function updateTheme(options) {
  const themeConfig = options.theme || {};
  const themePath = "src/config/theme.ts";

  // 创建主题配置
  const themeContent = `
export default {
  token: {
    colorPrimary: ${JSON.stringify(themeConfig.colorPrimary || '#1890ff')},
    borderRadius: ${JSON.stringify(themeConfig.borderRadius || 6)},
    fontSize: ${JSON.stringify(themeConfig.fontSize || 14)},
  },
  components: {
    Button: {
      colorPrimary: ${JSON.stringify(themeConfig.buttonColor || '#1890ff')},
    },
    Input: {
      colorPrimary: ${JSON.stringify(themeConfig.inputColor || '#1890ff')},
    },
  },
};
`;

  await write(themePath, themeContent);

  // 更新 umi 配置
  const umiConfigPath = ".umirc.ts";
  const umiConfig = await read(umiConfigPath) || "";
  const newConfig = umiConfig.replace(
    /export default {/,
    `export default {
      theme: {
        // 覆盖 antd 默认主题
        'primary-color': ${JSON.stringify(themeConfig.colorPrimary || '#1890ff')},
        'border-radius': ${JSON.stringify(themeConfig.borderRadius || 6)},
      },
      antd: {
        configProvider: {
          theme: require('./src/config/theme'),
        },
      },`
  );

  await write(umiConfigPath, newConfig);

  return {
    success: true,
    message: "主题更新完成",
    themeConfig: themeConfig
  };
}

async function manageIcons(options) {
  const action = options.action || "install";

  switch (action) {
    case "install":
      await bash("npm install @ant-design/icons");
      return { success: true, message: "图标库安装完成" };

    case "list":
      // 搜索项目中使用的图标
      const iconFiles = await glob("src/**/*Icon*.{tsx,ts}");
      const iconMatches = await Promise.all(
        iconFiles.map(async file => {
          const content = await read(file);
          const icons = content.match(/import\s+{([^}]+)}\s+from\s+['"]@ant-design\/icons['"]/);
          return icons ? { file, icons: icons[1].split(',').map(i => i.trim()) } : null;
        })
      );

      return {
        success: true,
        icons: iconMatches.filter(Boolean)
      };

    default:
      return "支持的命令: install, list";
  }
}

async function manageProComponents(action, options) {
  const component = options.component;

  switch (action) {
    case "create":
      if (!component) {
        return { success: false, message: "请指定要创建的 Pro 组件类型" };
      }

      switch (component) {
        case "form":
          await createProForm(options.name, options.fields || []);
          break;
        case "table":
          await createProTable(options.name, options.columns || []);
          break;
        case "list":
          await createProList(options.name, options);
          break;
        default:
          return { success: false, message: "不支持的 Pro 组件类型" };
      }

      return {
        success: true,
        message: `${component} 组件创建完成`,
        component: component
      };

    case "docs":
      return {
        success: true,
        message: "Pro Components 文档",
        docs: {
          ProForm: "表单组件，支持布局、字段、验证等",
          ProTable: "表格组件，支持分页、搜索、排序等",
          ProList: "列表组件，支持分页、筛选等",
          ProDescriptions: "描述列表，展示详情信息",
          ProCard: "卡片组件，支持网格布局"
        }
      };

    default:
      return "支持的命令: create, docs";
  }
}

async function createComponent(type, name, options) {
  if (!name) {
    return { success: false, message: "请指定组件名称" };
  }

  const componentDir = `src/components/${type}s`;
  await ensureDir(componentDir);

  const template = getComponentTemplate(type, options);
  const componentPath = `${componentDir}/${name}.tsx`;

  await write(componentPath, template);

  return {
    success: true,
    message: `${type} 组件 ${name} 创建完成`,
    path: componentPath
  };
}

function getComponentTemplate(type, options) {
  switch (type) {
    case "table":
      return `
import React from 'react';
import { Table, Space } from 'antd';

interface ${options.name}Props {
  data?: any[];
  loading?: boolean;
}

const ${options.name}: React.FC<${options.name}Props> = ({ data = [], loading = false }) => {
  const columns = [
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space>
          <a>编辑</a>
          <a>删除</a>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      loading={loading}
      rowKey="id"
    />
  );
};

export default ${options.name};
`;

    case "form":
      return `
import React from 'react';
import { Form, Input, Button } from 'antd';

interface ${options.name}Props {
  onSubmit?: (values) => void;
}

const ${options.name}: React.FC<${options.name}Props> = ({ onSubmit }) => {
  const [form] = Form.useForm();

  const handleSubmit = (values) => {
    onSubmit?.(values);
  };

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
    >
      <Form.Item
        name="name"
        label="名称"
        rules={[{ required: true, message: '请输入名称' }]}
      >
        <Input placeholder="请输入" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          提交
        </Button>
      </Form.Item>
    </Form>
  );
};

export default ${options.name};
`;

    default:
      return `
import React from 'react';

interface ${options.name}Props {
  // 组件属性
}

const ${options.name}: React.FC<${options.name}Props> = () => {
  return (
    <div>
      {/* ${options.name} 组件 */}
    </div>
  );
};

export default ${options.name};
`;
  }
}

async function migrateVersion() {
  const pkgPath = "package.json";
  const pkg = JSON.parse(await read(pkgPath));

  const dependencies = pkg.dependencies || {};
  const devDependencies = pkg.devDependencies || {};

  // 检查版本
  const checkVersion = (name, expected) => {
    const version = dependencies[name] || devDependencies[name];
    if (version && !version.startsWith(expected)) {
      return { name, current: version, expected };
    }
    return null;
  };

  const migrations = [
    checkVersion("antd", "~5"),
    checkVersion("@ant-design/pro-components", "~2"),
    checkVersion("@umijs/max", "~4"),
  ].filter(Boolean);

  if (migrations.length === 0) {
    return { success: true, message: "所有依赖都是最新版本" };
  }

  // 更新版本
  migrations.forEach(m => {
    dependencies[m.name] = m.expected;
  });

  await write(pkgPath, JSON.stringify(pkg, null, 2));

  return {
    success: true,
    message: "依赖版本更新完成",
    migrations: migrations
  };
}

function help() {
  return `
Ant Design 项目操作命令:

/antd install          - 安装 Ant Design
/antd theme [options]  - 更新主题配置
/antd icon [action]    - 管理图标库
/antd pro [action]     - 管理 Pro Components
/antd component type name - 创建组件
/antd migration        - 迁移到最新版本

使用示例:
/antd theme --colorPrimary="#52c41a"
/antd pro create --component=form --name=LoginForm
/antd component table UserTable
  `;
}