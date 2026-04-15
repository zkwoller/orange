/**
 * React/TSX 代码审查模板
 * 专注于 Ant Design Pro 项目的代码质量
 */

import React from 'react';

export const CodeReviewPrompt = `
请按照以下标准审查以下 React/TSX 代码：

\`\`\`tsx
{{code}}
\`\`\`

## 审查维度

### 1. 组件设计（40分）
- [ ] 组件职责是否单一明确
- [ ] 是否合理使用 Pro Components（ProForm、ProTable、ProCard等）
- [ ] 组件复用性设计
- [ ] 组件命名规范（PascalCase）
- [ ] 组件导出方式正确

### 2. TypeScript使用（30分）
- [ ] 完整的类型定义
- [ ] 接口设计合理
- [ ] 泛型使用正确
- [ ] 类型守卫使用
- [ ] 避免使用 any

### 3. 性能优化（20分）
- [ ] 合理使用 React.memo
- [ ] 优化 useMemo 和 useCallback
- [ ] 代码分割实现
- [ ] 懒加载组件
- [ ] 避免不必要的重渲染

### 4. 样式规范（10分）
- [ ] 使用 CSS Modules 或 styled-components
- [ ] 样命名规范
- [ ] 主题变量使用
- [ ] 响应式设计

### 5. 最佳实践（附加分）
- [ ] 错误边界实现
- [ ] Loading 状态处理
- [ ] 空状态处理
- [ ] 可访问性（a11y）

## 修改建议

请提供具体的修改建议，包括：
1. 代码问题清单
2. 重构建议
3. 性能优化方案
4. 最佳实践补充

## 评分
最终得分：/100 分
`;