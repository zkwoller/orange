---
group: 基础
order: 6
toc: content
---
# 组件使用规范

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

---

## 如何让 Claude 遵循这个模板

### 方法一：直接引用模板

在需要使用 BaseProTable 时，直接告诉 Claude：

```
请使用 BaseProTable 组件，遵循以下规则：
1. 必须定义数据类型接口
2. 必须设置 dataField
3. 使用 actionRef 获取表格实例
4. 所有请求都要 try-catch 错误处理
5. 工具栏按钮放在 toolBars 中
6. 参考 D:\umax\gcc-web-v2\引用模板.md 中的完整模板

请实现一个员工管理表格，包含以下功能：
- 展示员工列表
- 支持搜索和分页
- 新增、编辑、删除功能
- 使用 modal 方式编辑
```

### 方法二：更新 CLAUDE.md 文件

在项目的 `CLAUDE.md` 文件中添加以下内容：

```markdown
# BaseProTable 使用规范

## 强制要求
- 必须定义 TypeScript 接口定义数据类型
- 必须设置 dataField 属性（根据接口返回数据结构调整）
- 必须使用 actionRef 获取表格实例
- 所有异步请求必须包含 try-catch 错误处理
- 工具栏按钮必须放在 toolBars 属性中
- 必须添加 onActionSuccess 回调

## 模板位置
完整模板请参考：D:\umax\gcc-web-v2\引用模板.md

## 示例
```typescript
const MyTable = () => {
  const actionRef = useRef<ActionType>();

  return (
    <BaseProTable
      ref={actionRef}
      columns={columns}
      dataField="list"
      searchRequest={api.getList}
      addRequest={api.create}
      updateRequest={api.update}
      deleteRequest={api.delete}
      onActionSuccess={() => message.success('操作成功')}
    />
  );
};
```

### 方法三：使用记忆功能

将模板内容保存到记忆中，Claude 会自动记住：

1. 创建记忆文件：
   - 文件路径：`D:\umax\gcc-web-v2\memory\baseProTable-usage.md`
   - 内容：将整个模板复制到这个文件中

2. 或者让 Claude 记住关键点：
   ```
   请记住这个项目的 BaseProTable 使用规范：
   - 必须定义 TypeScript 接口
   - 必须设置 dataField
   - 必须使用 actionRef
   - 必须错误处理
   - 工具栏在 toolBars 中
   ```

### 方法四：使用文件路径引用

Claude 可以直接读取文件，所以你可以：

```
请使用 D:\umax\gcc-web-v2\引用模板.md 中的 BaseProTable 模板，
实现一个航班管理表格，包含：
1. 航班号、航线、状态列
2. 支持按航线搜索
3. 新增、编辑、删除功能
4. 使用弹窗编辑
```

### 方法五：创建快捷指令

在 IDE 中创建 snippet 或代码模板，方便快速生成基础代码。

### 最佳实践建议

1. **首次使用时**：直接提供完整模板文件路径
2. **日常开发**：在 CLAUDE.md 中添加关键规范
3. **复杂功能**：分步骤说明，先让 Claude 实现基础功能，再添加高级功能

记住：描述越清晰，Claude 给出的解决方案就越符合你的预期！
