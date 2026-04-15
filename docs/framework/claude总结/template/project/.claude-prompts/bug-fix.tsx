/**
 * React Bug 修复模板
 * 专注于 Ant Design Pro 项目的 Bug 修复
 */

export const BugFixPrompt = `
请按照以下流程修复 React 项目的 Bug：

## Bug 描述
{{bugDescription}}

## 复现步骤
{{reproduceSteps}}

## 错误信息
{{errorMessage}}

## 预期行为
{{expectedBehavior}}

## 实际行为
{{actualBehavior}}

## 修复方案

### 1. 问题分析
请分析问题的根本原因：
- [ ] 组件生命周期问题
- [ ] 状态管理问题
- [ ] 异步处理问题
- [ ] 类型定义问题
- [ ] 样式冲突问题
- [ ] 第三方库版本问题
- [ ] 浏览器兼容性问题

### 2. 修复代码
\`\`\`diff
// 修复前的代码
{{originalCode}}

// 修复后的代码
{{fixedCode}}
\`\`\`

### 3. 修复说明
{{fixExplanation}}

### 4. 测试用例
\`\`\`tsx
// 测试用例
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import YourComponent from './YourComponent';

test('should fix the bug', () => {
  // 测试代码
});
\`\`\`

## 预防措施
{{preventionMeasures}}

## 回归测试
请确保以下功能正常工作：
- [ ] 相关功能正常
- [ ] 无性能回归
- [ ] 样式正常
- [ ] 移动端适配

## 修复标准
1. [ ] 修复根本原因，而非表面症状
2. [ ] 保持代码风格一致性
3. [ ] 添加必要的错误处理
4. [ ] 更新相关文档
5. [ ] 添加单元测试

## 提交信息
fix({{module}}): {{bugDescription}}

## 注意事项
- 优先修复生产环境的 Bug
- 避免引入新的 Bug
- 保持代码可维护性
`;