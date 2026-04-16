---
nav:
  title: claude
  order: 3
group: 基础
order: 5
toc: content
---
# 接口使用文档

## 基础信息
- **项目**: gcc-web-v2
- **服务目录**: src/services/
- **HTTP 客户端**: 使用 request 函数
- **基础 URL**: //11.168.3.186:8085

## 服务命名规范
- 文件名：首字母大写驼峰命名（如 TeamScheduling.ts）
- 类名：与文件名一致（如 TeamSchedulingService）
- 方法名：使用 HTTP 动词或业务动词
- 所有方法都是静态方法

## 统一响应格式
```typescript
interface RestResult<T = any> {
  success: boolean;
  code: string;
  message: string;
  data: T;
}
```

## 调用服务示例
```typescript
import TeamSchedulingService from '@/services/TeamScheduling';
import { useRequest } from '@umijs/max';

// 基础调用
const { data } = useRequest(
  TeamSchedulingService.listByMonitorDate,
  {
    defaultParams: [{ monitorDate: '2024-01-01' }],
    formatResult: (res) => res.data || []
  }
);
```

## 具体服务（按模块）

## TeamSchedulingService（班组排班服务）

### 路径
`src/services/TeamScheduling.ts`

### 功能说明
用于管理机坪车辆的班组排班信息

### 接口列表

#### 1. listByMonitorDate - 查询班组排班列表
**用途**：按监控日期查询班组排班信息
**调用方式**：
```typescript
TeamSchedulingService.listByMonitorDate(
  query: { monitorDate: string },
  options?: RequestConfig
)
```
**参数说明**：
- `monitorDate`: 监控日期（必需）
- `options`: 请求配置项

**返回值**：
```typescript
RestResult<FoodTeamScheduling[]>
```

**使用示例**：
```typescript
const { data, run } = useRequest(
  TeamSchedulingService.listByMonitorDate,
  {
    manual: true,
    formatResult: (res) => res.data || []
  }
);

// 执行查询
run({ monitorDate: '2024-01-01' });
```

#### 2. insertBatch - 批量新增
**用途**：批量添加班组排班信息
**调用方式**：
```typescript
TeamSchedulingService.insertBatch(
  teamSchedulingInsertDTOS: TeamSchedulingInsertDTO[],
  options?: RequestConfig
)
```
**参数说明**：
- `teamSchedulingInsertDTOS`: 班组排班新增DTO数组

#### 3. publishTeamScheduling - 发布班组排班
**用途**：将班组排班信息设置为已发布状态
**调用方式**：
```typescript
TeamSchedulingService.publishTeamScheduling(
  teamSchedulingList: FoodTeamScheduling[],
  options?: RequestConfig
)
```

### 数据类型
```typescript
interface FoodTeamScheduling {
  /** 车牌号 */
  carNo?: string;
  /** 监控工单任务日期 */
  monitorDate?: string;
  /** 上班时间 */
  onWorkTime?: string;
  /** 下班时间 */
  offWorkTime?: string;
  /** 司机姓名 */
  driverName?: string;
  /** 司机工号 */
  driverNo?: string;
  /** 车长姓名 */
  leaderName?: string;
  /** 车长工号 */
  leaderNo?: string;
  /** 航机姓名 */
  tillerName?: string;
  /** 航机工号 */
  tillerNo?: string;
  /** 班头名称 */
  timeTimeName?: string;
  /** 班头id */
  timeTimeId?: string;
  /** 主键 */
  id?: string;
  /** 创建时间 */
  createTime?: string;
  /** 创建人 */
  creator?: string;
  /** 排序 */
  sort?: number;
  /** 三字码 */
  threeCode?: string;
}

interface TeamSchedulingInsertDTO {
  /** 监控工单任务日期 */
  monitorDate?: string;
  /** 下班时间 */
  offWorkTime?: string;
  /** 上班时间 */
  onWorkTime?: string;
  /** 班组数 */
  teamNum?: number;
  /** 班头id */
  timeTimeId?: string;
  /** 班头名称 */
  timeTimeName?: string;
}
```

## EmployeeService（员工服务）

### 路径
`src/services/Employee.ts`

### 功能说明
用于管理员工信息

### 接口列表

#### 1. getByQuery - 分页查询员工
**用途**：分页查询员工信息，支持按姓名、工号搜索
**调用方式**：
```typescript
EmployeeService.getByQuery(
  query?: {
    /** 员工姓名 */
    employeeName?: string;
    /** 员工工号 */
    employeeNo?: string;
    /** 科室id */
    officeId?: string;
    /** 岗位id */
    pid?: string;
    /** 页码 */
    pageNum?: number;
    /** 页大小 */
    pageSize?: number;
  },
  options?: RequestConfig
)
```

#### 2. getDetail - 获取员工详情
**用途**：根据ID获取员工详细信息
**调用方式**：
```typescript
EmployeeService.getDetail(
  id: string,
  options?: RequestConfig
)
```

### 数据类型
```typescript
interface EmployeeDTO {
  /** 员工姓名 */
  employeeName: string;
  /** 员工工号 */
  employeeNo: string;
  /** 科室id */
  officeId: string;
  /** 岗位id */
  pid?: string;
}
```

## TaskService（任务服务）

### 路径
`src/services/Task.ts`

### 功能说明
用于管理机坪车辆任务

### 接口列表

#### 1. getByQuery - 分页查询任务
**用途**：分页查询任务，支持按航班号、机型、任务类型筛选
**调用方式**：
```typescript
TaskService.getByQuery(
  query?: {
    /** 航班号 */
    flightNo?: string;
    /** 机型 */
    acType?: string;
    /** 任务类型 */
    taskType?: string;
    /** 状态 */
    state?: number;
    /** 页码 */
    pageNum?: number;
    /** 页大小 */
    pageSize?: number;
  },
  options?: RequestConfig
)
```

#### 2. merge - 任务合并
**用途**：合并多个任务状态
**调用方式**：
```typescript
TaskService.merge(
  taskMergeStatusDTO: TaskMergeStatusDTO,
  options?: RequestConfig
)
```

## 使用说明

### 让 Claude 正确使用服务的说明

1. **在 servers.md 中按模块组织文档**
   - 按业务模块分章节
   - 每个服务独立章节
   - 包含完整的使用示例

2. **为 Claude 提供清晰的上下文**
   - 明确指出使用哪个服务
   - 说明服务的具体功能
   - 提供参数和返回值说明
   - 给出使用示例

3. **记录常用模式**
   - BaseProTable 配置模板
   - useRequest 的最佳实践
   - 错误处理方式

4. **定期更新文档**
   - 新增服务时及时记录
   - 更新接口说明
   - 修正使用示例

### 常用调用模式

#### 基础调用
```typescript
import ServiceName from '@/services/ServiceName';
import { useRequest } from '@umijs/max';

const { data, run, loading } = useRequest(
  ServiceName.method,
  {
    manual: true,
    formatResult: (res) => res.data || [],
    onSuccess: () => message.success('操作成功'),
    onError: (error) => message.error(error.message || '操作失败')
  }
);
```

#### 结合 BaseProTable 使用
```typescript
const tableProps: BaseProTableProps<DataType> = {
  columns: [...],

  dataField: 'list',

  searchRequest: async ({ pageNo = 1, pageSize = 20, ...params }) => {
    try {
      const result = await ServiceName.getByQuery({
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

  addRequest: async (params) => await ServiceName.insert(params),
  updateRequest: async (params) => await ServiceName.updateById(params.id, params),
  deleteRequest: async (params) => await ServiceName.deleteById(params.id),
};
```

### 错误处理
所有接口调用都应该包含错误处理：
```typescript
useRequest(
  ServiceName.method,
  {
    onError: (error) => {
      message.error(error.message || '操作失败');
    }
  }
);
```

### 使用示例描述

当想要 Claude 使用某个服务时，可以这样描述：

```
请帮我使用 TeamSchedulingService 实现班组排班管理页面：

1. 已知服务接口：
   - TeamSchedulingService.listByMonitorDate：按日期查询
   - TeamSchedulingService.insertBatch：批量新增
   - TeamSchedulingService.publishTeamScheduling：发布排班

2. 页面需求：
   - 展示日期选择器
   - 表格显示排班列表
   - 支持批量新增
   - 支持发布操作

3. 使用 useRequest 调用服务
4. 数据格式化使用 formatResult
```
