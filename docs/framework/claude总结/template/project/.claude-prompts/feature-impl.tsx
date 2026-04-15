/**
 * React 功能实现模板
 * 专注于 Ant Design Pro 项目的功能开发
 */

import React from 'react';

export const FeatureImplPrompt = `
请按照以下标准和模板实现 React 功能：

## 需求描述
{{description}}

## 技术要求
- 使用 React 18+ 和 TypeScript
- 使用 Ant Design 5+ 和 Pro Components
- 遵循 Umi 约定式路由
- 使用 Redux Toolkit 或 Zustand 管理状态
- 使用 React Query 处理服务端状态

## 实现模板

### 1. 组件结构
\`\`\`tsx
// {{featureName}}.tsx
import React, { useState, useEffect } from 'react';
import { {{antdComponents}} } from 'antd';
import { ProForm, ProFormText, ProFormSelect } from '@ant-design/pro-components';
import { {{hooks}} } from '@/hooks';
import { {{services}} } from '@/services';
import styles from './{{featureName}}.module.less';

const {{featureName}}: React.FC = () => {
  // 状态定义
  const [{{stateVariables}}] = useState({});

  // 副作用
  useEffect(() => {
    // 初始化逻辑
  }, []);

  // 事件处理
  const {{handlers}} = {
    // 事件处理函数
  };

  return (
    <div className={styles.{{featureName}}}>
      {/* 页面内容 */}
    </div>
  );
};

export default {{featureName}};
\`\`\`

### 2. 样式文件
\`\`\`less
// {{featureName}}.module.less
.{{featureName}} {
  // 样式定义
}
\`\`\`

### 3. 类型定义
\`\`\`typescript
// {{featureName}}.types.ts
export interface {{interfaceName}} {
  // 属性定义
}
\`\`\`

### 4. API 接口
\`\`\`typescript
// {{featureName}}.service.ts
import { request } from '@umijs/max';

export {{serviceName}} = {
  // API 方法
};
\`\`\`

### 5. 自定义 Hooks
\`\`\`typescript
// use{{featureName}}.ts
import { useState, useEffect } from 'react';

export const use{{featureName}} = () => {
  // Hook 实现
};
\`\`\`

## 实现要求
1. [ ] 完整的 TypeScript 类型定义
2. [ ] 合理的状态管理
3. [ ] 错误处理机制
4. [ ] Loading 状态
5. [ ] 表单验证
6. [ ] 列表分页
7. [ ] 搜索功能
8. [ ] 新增/编辑/删除功能
9. [ ] 权限控制

## 路由配置
\`\`\`
{
  path: '/{{routePath}}',
  name: '{{pageName}}',
  component: '@/pages/{{path}}/index',
}
\`\`\`

## 权限要求
[ ] 需要登录
[ ] 需要特定权限

## 完成后提交
1. 代码提交到 feature/{{featureName}} 分支
2. 提交信息格式：feat({{module}}): {{description}}
3. 创建 Pull Request
`;