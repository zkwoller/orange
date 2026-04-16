# React + Umi + Ant Design 模式库

## 1. 组件模式

### 1.1 基础组件模式
```typescript
import React from 'react';
import { Card, Button } from 'antd';

interface BaseCardProps {
  title: string;
  children: React.ReactNode;
  extra?: React.ReactNode;
  loading?: boolean;
  style?: React.CSSProperties;
}

const BaseCard: React.FC<BaseCardProps> = ({
  title,
  children,
  extra,
  loading = false,
  style,
}) => {
  return (
    <Card
      title={title}
      extra={extra}
      loading={loading}
      style={style}
    >
      {children}
    </Card>
  );
};

export default BaseCard;
```

### 1.2 搜索表单模式
```typescript
import React, { useState, useEffect } from 'react';
import { ProForm, ProFormText, ProFormSelect } from '@ant-design/pro-components';
import { Button, Space, Form } from 'antd';

interface SearchFormProps {
  onSearch: (values) => void;
  onReset?: () => void;
  initialValues?: Record<string, any>;
}

const SearchForm: React.FC<SearchFormProps> = ({
  onSearch,
  onReset,
  initialValues,
}) => {
  const [form] = Form.useForm();

  const handleSearch = () => {
    const values = form.getFieldsValue();
    onSearch(values);
  };

  const handleReset = () => {
    form.resetFields();
    onReset?.();
  };

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    }
  }, [initialValues, form]);

  return (
    <ProForm
      form={form}
      submitter={false}
      onFinish={handleSearch}
    >
      <Space>
        <ProFormText name="keyword" placeholder="请输入关键词" />
        <ProFormSelect
          name="status"
          placeholder="请选择状态"
          options={[
            { label: '全部', value: '' },
            { label: '启用', value: '1' },
            { label: '禁用', value: '0' },
          ]}
        />
        <Button type="primary" onClick={handleSearch}>
          搜索
        </Button>
        <Button onClick={handleReset}>
          重置
        </Button>
      </Space>
    </ProForm>
  );
};

export default SearchForm;
```

### 1.3 列表展示模式
```typescript
import React from 'react';
import { ProTable } from '@ant-design/pro-components';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { useRef } from 'react';

interface TableListProps {
  columns: ProColumns[];
  request: (params) => Promise<any>;
  rowKey?: string;
  onRow?: (record) => any;
  rowSelection?: any;
  search?: boolean;
}

const TableList: React.FC<TableListProps> = ({
  columns,
  request,
  rowKey = 'id',
  onRow,
  rowSelection,
  search = true,
}) => {
  const actionRef = useRef<ActionType>();

  return (
    <ProTable
      columns={columns}
      actionRef={actionRef}
      request={request}
      rowKey={rowKey}
      onRow={onRow}
      rowSelection={rowSelection}
      search={search}
      pagination={{
        showQuickJumper: true,
        showSizeChanger: true,
        defaultPageSize: 10,
      }}
      dateFormatter="string"
      scroll={{ x: true }}
    />
  );
};

export default TableList;
```

## 2. Hook 模式

### 2.1 数据获取 Hook
```typescript
import { useState, useEffect } from 'react';
import { request } from '@/utils/request';

interface UseFetchOptions {
  url: string;
  params?: Record<string, any>;
  immediate?: boolean;
}

interface UseFetchResult {
  data: any;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export const useFetch = ({
  url,
  params = {},
  immediate = true,
}: UseFetchOptions): UseFetchResult => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await request(url, { method: 'GET', params });
      setData(response.data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (immediate) {
      fetchData();
    }
  }, [url, JSON.stringify(params)]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
};
```

### 2.2 权限验证 Hook
```typescript
import { useEffect, useState } from 'react';
import { checkAuthority } from '@/utils/authority';

interface UsePermissionOptions {
  permissions: string[];
  fallback?: React.ReactNode;
}

export const usePermission = ({
  permissions,
  fallback = null,
}: UsePermissionOptions) => {
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    const check = async () => {
      const result = await checkAuthority(permissions);
      setHasPermission(result);
    };

    check();
  }, [permissions]);

  if (!hasPermission) {
    return fallback;
  }

  return true;
};
```

### 2.3 本地存储 Hook
```typescript
import { useState, useEffect } from 'react';

interface UseStorageOptions<T> {
  key: string;
  defaultValue: T;
  storageType?: 'localStorage' | 'sessionStorage';
}

export const useStorage = <T>({
  key,
  defaultValue,
  storageType = 'localStorage',
}: UseStorageOptions<T>) => {
  const [value, setValue] = useState<T>(() => {
    try {
      const storage = storageType === 'localStorage' ? localStorage : sessionStorage;
      const item = storage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      const storage = storageType === 'localStorage' ? localStorage : sessionStorage;
      storage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('保存到本地存储失败:', error);
    }
  }, [key, value, storageType]);

  return [value, setValue] as const;
};
```

## 3. API 模式

### 3.1 CRUD API 模式
```typescript
import { request } from '@/utils/request';

// 用户相关 API
export const userApi = {
  // 获取用户列表
  getList: (params) =>
    request('/api/users', { method: 'GET', params }),

  // 获取用户详情
  getDetail: (id) =>
    request(`/api/users/${id}`),

  // 创建用户
  create: (data) =>
    request('/api/users', { method: 'POST', data }),

  // 更新用户
  update: (id, data) =>
    request(`/api/users/${id}`, { method: 'PUT', data }),

  // 删除用户
  delete: (id) =>
    request(`/api/users/${id}`, { method: 'DELETE' }),

  // 批量删除
  batchDelete: (ids) =>
    request('/api/users/batch', { method: 'DELETE', data: { ids } }),
};
```

### 3.2 上传 API 模式
```typescript
import { request } from '@/utils/request';

interface UploadOptions {
  file: File;
  onProgress?: (percent: number) => void;
  onSuccess?: (response) => void;
  onError?: (error) => void;
}

export const uploadApi = {
  // 单文件上传
  upload: ({ file, onProgress, onSuccess, onError }: UploadOptions) => {
    const formData = new FormData();
    formData.append('file', file);

    request('/api/upload', {
      method: 'POST',
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        const percent = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress?.(percent);
      },
    })
      .then(onSuccess)
      .catch(onError);
  },

  // 获取上传 URL
  getUploadUrl: (type: string) =>
    request('/api/upload/url', { method: 'GET', params: { type } }),
};
```

## 4. 路由模式

### 4.1 嵌套路由
```typescript
// layouts/index.tsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { Link, useLocation } from 'umi';

const { Header, Sider, Content } = Layout;

const BasicLayout: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      label: <Link to="/">首页</Link>,
    },
    {
      key: '/user',
      label: <Link to="/user">用户管理</Link>,
      children: [
        {
          key: '/user/list',
          label: <Link to="/user/list">用户列表</Link>,
        },
        {
          key: '/user/role',
          label: <Link to="/user/role">角色管理</Link>,
        },
      ],
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header>头部</Header>
      <Layout>
        <Sider>
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            items={menuItems}
          />
        </Sider>
        <Content>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default BasicLayout;
```

### 4.2 路由守卫
```typescript
// src/Access.tsx
import React from 'react';
import { Result, Button } from 'antd';
import { history } from 'umi';
import { usePermission } from '@/hooks/usePermission';

interface AccessProps {
  permission: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

const Access: React.FC<AccessProps> = ({
  permission,
  children,
  fallback,
}) => {
  const hasPermission = usePermission({ permissions: [permission] });

  if (!hasPermission) {
    return fallback || (
      <Result
        status="403"
        title="403"
        subTitle="抱歉，您没有权限访问此页面"
        extra={
          <Button type="primary" onClick={() => history.push('/')}>
            返回首页
          </Button>
        }
      />
    );
  }

  return <>{children}</>;
};

export default Access;
```

## 5. 样式模式

### 5.1 CSS Modules
```less
// styles/user-card.module.less
.userCard {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 16px;

  .header {
    display: flex;
    align-items: center;
    margin-bottom: 16px;

    .avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      margin-right: 12px;
    }

    .info {
      flex: 1;

      .name {
        font-size: 16px;
        font-weight: 500;
        margin-bottom: 4px;
      }

      .role {
        color: #666;
        font-size: 14px;
      }
    }
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
}
```

### 5.2 全局样式
```less
// styles/global.less
@import '~antd/es/style/themes/default.less';

html,
body,
#root {
  height: 100%;
}

.ant-layout {
  min-height: 100vh;
}

// 全局滚动条样式
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
```

## 6. 测试模式

### 6.1 组件测试
```typescript
// components/__tests__/UserCard.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UserCard from '../UserCard';

describe('UserCard', () => {
  const mockProps = {
    user: {
      id: 1,
      name: '张三',
      avatar: '/avatar.jpg',
      role: '管理员',
    },
    onEdit: jest.fn(),
    onDelete: jest.fn(),
  };

  it('应该正确渲染用户信息', () => {
    render(<UserCard {...mockProps} />);

    expect(screen.getByText('张三')).toBeInTheDocument();
    expect(screen.getByText('管理员')).toBeInTheDocument();
  });

  it('应该触发编辑按钮点击', async () => {
    render(<UserCard {...mockProps} />);

    const editButton = screen.getByText('编辑');
    await userEvent.click(editButton);

    expect(mockProps.onEdit).toHaveBeenCalledWith(mockProps.user);
  });
});
```

### 6.2 API 测试
```typescript
// services/__tests__/userApi.test.ts
import { userApi } from '../userApi';
import { request } from '@/utils/request';

jest.mock('@/utils/request');

describe('userApi', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('应该正确获取用户列表', async () => {
    const mockResponse = {
      code: 200,
      data: [
        { id: 1, name: '张三' },
        { id: 2, name: '李四' },
      ],
      total: 2,
    };

    (request as jest.Mock).mockResolvedValue(mockResponse);

    const result = await userApi.getList({ page: 1, size: 10 });

    expect(request).toHaveBeenCalledWith('/api/users', {
      method: 'GET',
      params: { page: 1, size: 10 },
    });
    expect(result).toEqual(mockResponse);
  });
});
```