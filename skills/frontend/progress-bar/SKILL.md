# Progress Bar - 进度条组件

## 用途说明

Progress Bar（进度条组件）用于展示任务进度，支持线性进度、圆形进度、动态进度等功能。

## 核心能力

- **线性进度**：水平进度条
- **圆形进度**：环形进度指示器
- **动态进度**：实时更新进度
- **进度动画**：进度变化动画
- **状态显示**：显示百分比文字

## 使用方式

```
请使用 progress-bar 创建进度条
类型：[line/circle/dashboard]
显示数值：[true/false]
动画：[true/false]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| type | string | 否 | line | 进度条类型 |
| percent | number | 否 | 0 | 进度百分比 |
| showText | boolean | 否 | true | 显示文字 |
| strokeWidth | number | 否 | 8 | 进度条宽度 |
| status | string | 否 | normal | 状态：normal/success/exception |

## 使用示例

```jsx
import { Progress } from 'progress-bar';

// 线性进度条
<Progress percent={75} showText status="normal" />

// 圆形进度条
<Progress type="circle" percent={80} strokeWidth={6} />

// 仪表盘
<Progress type="dashboard" percent={60} />
```

## 最佳实践

1. **颜色语义**：使用颜色传达状态
2. **动画平滑**：进度变化使用动画
3. **无障碍**：ARIA progressbar role
4. **动态标签**：根据状态显示不同文字
5. **可中断**：支持暂停和恢复
