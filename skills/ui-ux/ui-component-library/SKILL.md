# UI Component Library

## 概述

提供常用 UI 组件的模板和规范，加速界面开发。包括基础组件、业务组件和复合组件。

## 组件分类

### 基础组件
| 组件 | 说明 | 状态 |
|------|------|------|
| Button | 按钮 | Default / Hover / Active / Disabled / Loading |
| Input | 输入框 | Default / Focus / Error / Disabled |
| Select | 选择器 | Default / Open / Disabled |
| Checkbox | 复选框 | Unchecked / Checked / Indeterminate / Disabled |
| Radio | 单选框 | Unselected / Selected / Disabled |
| Switch | 开关 | Off / On / Disabled |

### 展示组件
| 组件 | 说明 |
|------|------|
| Card | 卡片容器 |
| Table | 表格 |
| List | 列表 |
| Badge | 徽章 |
| Tag | 标签 |
| Avatar | 头像 |
| Progress | 进度条 |
| Skeleton | 骨架屏 |

### 反馈组件
| 组件 | 说明 |
|------|------|
| Toast | 轻提示 |
| Modal | 模态框 |
| Drawer | 抽屉 |
| Alert | 警告框 |
| Tooltip | 文字提示 |
| Popover | 弹出层 |

## 组件规范模板

```markdown
## 按钮组件规范

### 变体
- Primary：主要操作
- Secondary：次要操作
- Ghost：幽灵按钮
- Dashed：虚线按钮

### 尺寸
- Large：高度 48px
- Medium：高度 40px
- Small：高度 32px

### 状态
| 状态 | 背景色 | 文字色 | 边框 |
|------|--------|--------|------|
| Default | #007AFF | #FFFFFF | none |
| Hover | #0056CC | #FFFFFF | none |
| Active | #004499 | #FFFFFF | none |
| Disabled | #E5E5EA | #8E8E93 | none |

### 代码示例
```html
<button class="btn btn-primary">主要操作</button>
```
```

## 最佳实践

1. **单一职责**：每个组件只做一件事
2. **可组合性**：组件可嵌套组合
3. **受控/非受控**：支持两种使用方式
4. **TypeScript 支持**：完整的类型定义
5. **无障碍**：符合 ARIA 规范

---

*由 Ethan Auto-Pilot 生成 | 2026-05-05*
