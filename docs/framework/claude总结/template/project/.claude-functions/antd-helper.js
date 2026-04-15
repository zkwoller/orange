/**
 * Ant Design 项目专用函数
 * 提供常用的 Ant Design 操作
 */

const path = require("path");
const fs = require("fs");

/**
 * 创建 ProForm 组件
 */
exports.createProForm = async (formName, fields = []) => {
  const formTemplate = `
import React from 'react';
import { ProForm, ProFormText, ${fields.map(f => getProFormFieldType(f)).join(', ')} } from '@ant-design/pro-components';
import { Form, message } from 'antd';

interface ${formName}FormProps {
  onSubmit?: (values) => void;
  initialValues?: Record<string, any>;
}

const ${formName}Form: React.FC<${formName}FormProps> = ({ onSubmit, initialValues }) => {
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    try {
      await onSubmit?.(values);
      message.success('提交成功');
    } catch (error) {
      message.error('提交失败');
    }
  };

  return (
    <ProForm
      form={form}
      onFinish={handleSubmit}
      initialValues={initialValues}
      submitter={{
        searchConfig: {
          submitText: '提交',
          resetText: '重置',
        },
      }}
    >
      ${fields.map(field => generateProFormField(field)).join('\n      ')}
    </ProForm>
  );
};

export default ${formName}Form;
`;

  const formPath = path.join(process.cwd(), `src/components/forms/${formName}Form.tsx`);
  await ensureDir(path.dirname(formPath));
  await write(formPath, formTemplate);

  return formPath;
};

/**
 * 创建 ProTable 组件
 */
exports.createProTable = async (tableName, columns = [], apiConfig) => {
  const tableTemplate = `
import React from 'react';
import { ProTable } from '@ant-design/pro-components';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { useRef } from 'react';

interface ${tableName}TableProps {
  onDataLoad?: (params) => void;
}

const ${tableName}Table: React.FC<${tableName}TableProps> = ({ onDataLoad }) => {
  const actionRef = useRef<ActionType>();

  const columns: ProColumns[] = ${JSON.stringify(columns, null, 2)};

  const request = async (params = {}) => {
    const result = await ${apiConfig.serviceName}.${apiConfig.method}({
      ...params,
      current: params.current,
      pageSize: params.pageSize,
    });

    onDataLoad?.(result);
    return {
      data: result.list,
      success: result.success,
      total: result.total,
    };
  };

  return (
    <ProTable<${tableName}Record>
      columns={columns}
      actionRef={actionRef}
      request={request}
      rowKey="id"
      search={false}
      pagination={{
        showQuickJumper: true,
        showSizeChanger: true,
        defaultPageSize: 10,
      }}
      dateFormatter="string"
      headerTitle="${tableName}列表"
    />
  );
};

export default ${tableName}Table;
`;

  const tablePath = path.join(process.cwd(), `src/components/tables/${tableName}Table.tsx`);
  await ensureDir(path.dirname(tablePath));
  await write(tablePath, tableTemplate);

  return tablePath;
};

/**
 * 生成 ProForm 字段
 */
function generateProFormField(field) {
  const { name, label, type, rules, placeholder, options } = field;

  const baseProps = `
        name="${name}"
        label="${label}"
        placeholder="${placeholder || '请输入'}"
        ${rules ? `rules={${JSON.stringify(rules)}}` : ''}
  `;

  switch (type) {
    case 'text':
      return `<ProFormText ${baseProps} />`;
    case 'select':
      return `<ProFormSelect ${baseProps} fieldProps={{ options: ${JSON.stringify(options)} }} />`;
    case 'date':
      return `<ProFormDatePicker ${baseProps} />`;
    case 'number':
      return `<ProFormDigit ${baseProps} />`;
    case 'textarea':
      return `<ProFormTextArea ${baseProps} />`;
    case 'switch':
      return `<ProFormSwitch ${baseProps} />`;
    default:
      return `<ProFormText ${baseProps} />`;
  }
}

/**
 * 获取 ProForm 字段类型
 */
function getProFormFieldType(field) {
  const typeMap = {
    text: 'ProFormText',
    select: 'ProFormSelect',
    date: 'ProFormDatePicker',
    number: 'ProFormDigit',
    textarea: 'ProFormTextArea',
    switch: 'ProFormSwitch',
  };
  return typeMap[field.type] || 'ProFormText';
}

/**
 * 创建 Ant Design 主题配置
 */
exports.createThemeConfig = async (theme) => {
  const themeConfig = `
export default {
  token: {
    ${Object.entries(theme).map(([key, value]) => `${key}: ${JSON.stringify(value)};`).join('\n    ')}
  },
  components: {
    ${getComponentStyles(theme.components || {})}
  }
};
`;

  const themePath = path.join(process.cwd(), "src/config/theme.ts");
  await write(themePath, themeConfig);
  return themePath;
};

/**
 * 获取组件样式配置
 */
function getComponentStyles(components) {
  return Object.entries(components).map(([component, styles]) => {
    return `${component}: {
      ${Object.entries(styles).map(([key, value]) => `${key}: ${JSON.stringify(value)};`).join('\n        ')}
    }`;
  }).join(',\n    ');
}

/**
 * 检查 Ant Design 版本
 */
exports.checkAntdVersion = async () => {
  const pkgPath = path.join(process.cwd(), "package.json");
  const pkg = await read(pkgPath);
  const dependencies = JSON.parse(pkg).dependencies || {};
  const antdVersion = dependencies["antd"];

  if (!antdVersion) {
    throw new Error("未找到 antd 依赖");
  }

  return {
    version: antdVersion,
    major: antdVersion.split(".")[0],
    minor: antdVersion.split(".")[1],
    patch: antdVersion.split(".")[2]
  };
};

/**
 * 导出 Ant Design 图标
 */
exports.exportIcons = async () => {
  const iconsPath = path.join(process.cwd(), "src/components/icons");
  const iconList = ["HomeOutlined", "UserOutlined", "SettingOutlined", "EditOutlined", "DeleteOutlined"];

  const iconsExport = `import { ${iconList.join(", ")} } from '@ant-design/icons';

export { ${iconList.join(", ")} };`;

  await ensureDir(iconsPath);
  await write(path.join(iconsPath, "index.ts"), iconsExport);

  return { iconsPath, iconCount: iconList.length };
};