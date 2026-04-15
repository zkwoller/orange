# 项目记忆 - React + Umi + Ant Design

## 项目概述
项目类型: 企业级前端应用
技术栈: React 18 + TypeScript + Umi 4 + Ant Design 5 + Pro Components
状态管理: Redux Toolkit + React Query
构建工具: Umi
测试框架: Jest + React Testing Library

## 项目约定

### 目录结构
```
src/
├── components/     # 公共组件
├── pages/          # 页面组件（约定式路由）
├── layouts/       # 布局组件
├── services/      # API 服务层
├── models/        # Redux 模型
├── utils/         # 工具函数
├── hooks/         # 自定义 Hooks
├── constants/     # 常量定义
└── types/         # TypeScript 类型定义
```

### 命名规范
- 组件: PascalCase (UserCard, LoginLayout)
- 文件: 与组件名一致 (user-card.tsx)
- 变量: camelCase (userName, userInfo)
- 常量: UPPER_SNAKE_CASE (API_BASE_URL)
- API 方法: apiGetUser, apiCreateUser

### 代码风格
- 使用 TypeScript 必须定义类型
- 组件使用函数式组件 + Hooks
- 样式使用 CSS Modules
- API 请求统一使用 axios
- 错误处理使用 try-catch

## 关键配置

### Umi 配置 (.umirc.ts)
```typescript
export default {
  routes: [
    // 约定式路由
    { path: '/', component: '@/layouts/index', layout: true },
    { path: '/user', component: '@/layouts/user', layout: true },
  ],
  hash: true,
  history: { type: 'hash' },
  title: '企业级管理系统',
  favicon: '/favicon.ico',
  antd: {
    configProvider: {
      theme: {
        token: {
          colorPrimary: '#1890ff',
        },
      },
    },
  },
  model: {
    initialState: {},
    extraReducers: {},
  },
};
```

### Ant Design 主题 (src/config/theme.ts)
```typescript
export default {
  token: {
    colorPrimary: '#1890ff',
    borderRadius: 6,
    fontSize: 14,
  },
  components: {
    Button: {
      colorPrimary: '#1890ff',
    },
    Input: {
      colorPrimary: '#1890ff',
    },
  },
};
```

### ESLint 配置 (.eslintrc.js)
```javascript
module.exports = {
  extends: [
    'umi',
    '@typescript-eslint/recommended',
  ],
  rules: {
    'react-hooks/exhaustive-deps': 'warn',
    '@typescript-eslint/no-unused-vars': 'error',
  },
};
```

## 常用工具函数

### API 请求 (src/utils/request.ts)
```typescript
import { extend } from 'umi-request';
import { message } from 'antd';

const request = extend({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

request.interceptors.request.use((url, options) => {
  // 添加 token
  const token = localStorage.getItem('token');
  if (token) {
    options.headers = {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    };
  }
  return { url, options };
});

request.interceptors.response.use((response) => {
  const { data } = response;
  if (data.code !== 200) {
    message.error(data.message || '请求失败');
    throw new Error(data.message);
  }
  return data;
});

export default request;
```

### 路由守卫 (src/utils/authority.ts)
```typescript
import { history } from 'umi';

export const checkAuthority = (requiredPermissions: string[]) => {
  const userPermissions = JSON.parse(localStorage.getItem('permissions') || '[]');

  return requiredPermissions.every(permission =>
    userPermissions.includes(permission)
  );
};

export const goToLogin = () => {
  history.push('/user/login');
};

export const goToHome = () => {
  history.push('/');
};
```

## 项目模式

### 新增页面流程
1. 在 pages 目录创建页面组件
2. 配置路由（Umi 自动生成）
3. 添加到菜单配置（如果有）
4. 创建相关类型定义
5. 编写 API 服务
6. 编写组件
7. 添加测试

### 新增组件流程
1. 在 components 目录创建组件
2. 定义组件类型
3. 编写组件逻辑
4. 编写样式
5. 编写测试
6. 导出组件

### API 开发流程
1. 在 services 目录创建 API 文件
2. 定义接口类型
3. 封装请求方法
4. 添加错误处理
5. 在组件中使用

## 已解决的问题

### 问题1: ProForm 初始化值无效
**解决方案**: 使用 `initialValues` 属性
```typescript
<ProForm
  form={form}
  initialValues={{
    name: '默认值',
  }}
/>
```

### 问题2: ProTable 分页问题
**解决方案**: 正确配置分页参数
```typescript
const request = async (params) => {
  const { current, pageSize } = params;
  const result = await api.getList({
    page: current,
    size: pageSize,
  });

  return {
    data: result.list,
    total: result.total,
    success: true,
  };
};
```

### 问题3: TypeScript 类型错误
**解决方案**: 明确定义 API 响应类型
```typescript
interface ApiResponse<T> {
  code: number;
  data: T;
  message: string;
}
```

## 最佳实践

### 1. 组件设计
- 单一职责原则
- 可复用性考虑
- 清晰的 Props 定义
- 合理的状态管理

### 2. 性能优化
- 使用 React.memo 避免不必要的重渲染
- 使用 useMemo 和 useCallback 优化计算
- 实现懒加载
- 优化列表渲染

### 3. 错误处理
- 组件级别错误边界
- API 请求错误处理
- 全局错误处理
- 用户友好的错误提示

### 4. 可访问性
- 使用语义化标签
- 添加 ARIA 属性
- 键盘导航支持
- 屏幕阅读器支持

## 常见陷阱

1. **忘记依赖数组**: useEffect 必须指定依赖
2. **直接修改状态**: 应该使用 setXXX 方法
3. **过度使用 useState**: 复杂状态考虑使用 useReducer
4. **忘记清理副作用**: useEffect 返回清理函数
5. **忽视 TypeScript 类型**: 必须定义类型保证安全