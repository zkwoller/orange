---
group: 基础
order: 7
toc: content
---
# BaseProTable 组件
## 基础使用模板

```typescript
import BaseProTable from '@/components/baseProTable';
import { ActionType } from '@ant-design/pro-components';
import { Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

// 必须定义数据类型接口
interface DataType {
  id: number;
  name: string;
  [key: string]: any;
}

const MyTable = () => {
  const actionRef = useRef<ActionType>();

  const tableProps: BaseProTableProps<DataType> = {
    // --- 列配置 ---
    columns: [
      {
        title: '名称',
        dataIndex: 'name',
        search: false,
        rules: [{ required: true, message: '请输入名称' }],
      },
      {
        title: '状态',
        dataIndex: 'status',
        valueType: 'select',
        valueEnum: {
          0: { text: '禁用', status: 'Error' },
          1: { text: '启用', status: 'Success' },
        },
      },
    ],

    // --- 数据配置 ---
    dataField: 'list', // 根据接口返回数据结构调整，常见有 'list', 'records', 'data'

    // --- 请求配置 ---
    searchRequest: async ({ pageNo = 1, pageSize = 20, ...params }) => {
      try {
        const result = await api.getList({
          pageNum: pageNo,
          pageSize,
          ...params,
        });
        return result;
      } catch (error) {
        message.error('获取数据失败');
        return {
          success: false,
          data: { list: [], total: 0, pageNo, pageSize },
        };
      }
    },

    // --- CRUD 操作 ---
    addRequest: async (params) => await api.create(params),
    updateRequest: async (params) => await api.updateById(params.id, params),
    deleteRequest: async (params) => await api.deleteById(params.id),

    // --- 工具栏 ---
    toolBars: (action) => [
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={() => action?.add?.()}
      >
        新增
      </Button>,
    ],

    // --- 分页配置 ---
    pagination: {
      showQuickJumper: true,
      showSizeChanger: true,
      defaultPageSize: 20,
    },

    // --- 其他配置 ---
    rowKey: 'id',
    options: {
      setting: true,    // 显示列设置
      reload: true,     // 显示刷新
      fullScreen: true, // 显示全屏
    },

    // --- 生命周期 ---
    onActionSuccess: () => {
      message.success('操作成功');
    },
  };

  return (
    <BaseProTable {...tableProps} ref={actionRef} />
  );
};
```

## 高级配置选项

### 编辑方式
```typescript
// 弹窗编辑（默认）
editType: 'modal'

// 行内编辑
editType: 'inline'

// 禁止编辑的字段
disUpdateFields: ['id', 'createTime']
```

### 行号和操作列
```typescript
// 显示行号
rowNum: true

// 显示操作列
rowAction: true

// 自定义操作列
rowAction: false, // 关闭内置操作列，在 columns 中自定义
```

### 表单配置
```typescript
// 弹窗表单宽度
formWidth: 600

// 表单布局
formLayout: 'horizontal' // 'horizontal' | 'inline' | 'vertical'

// 网格布局
formGridConfig: {
  grid: true,
  colProps: { span: 12 },
  rowProps: { gutter: [16, 16] },
}
```

### 拖拽排序
```typescript
// 如果项目中有拖拽需求，需要：
// 1. 关闭 rowAction
// 2. 在列配置中添加排序列
// 3. 使用 DndContext 包裹
```

## 重要约定

1. **必须定义数据类型接口** - 提高代码安全性
2. **必须设置 dataField** - 根据实际接口返回数据结构调整
3. **错误处理要完整** - 所有请求都要 try-catch
4. **使用 actionRef** - 获取表格实例，调用 reload、add 等方法
5. **添加 onActionSuccess** - 操作成功后的回调
6. **工具栏按钮放在 toolBars 中** - 不要直接写在组件里

## 常见数据结构

```typescript
// 标准结构（list）
{
  "success": true,
  "data": {
    "list": [...],
    "total": 100,
    "pageNo": 1,
    "pageSize": 20
  }
}

// 标准结构（records）
{
  "success": true,
  "data": {
    "records": [...],
    "total": 100
  }
}
```

## 使用示例

```typescript
// 在父组件中使用
const ParentComponent = () => {
  const actionRef = useRef<ActionType>();

  return (
    <div>
      <BaseProTable
        ref={actionRef}
        columns={columns}
        dataField="list"
        searchRequest={api.getList}
        addRequest={api.create}
        updateRequest={api.update}
        deleteRequest={api.delete}
      />

      {/* 可以通过 actionRef 调用表格方法 */}
      <Button onClick={() => actionRef.current?.reload()}>刷新</Button>
    </div>
  );
};
```

记住：遵循这个模板可以确保代码的一致性和可维护性。
