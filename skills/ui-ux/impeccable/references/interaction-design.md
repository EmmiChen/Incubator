# Interaction Design 交互设计

## 交互元素八大状态
| 状态 | 触发 | 视觉处理 |
|------|------|----------|
| 默认 | 静止时 | 基础样式 |
| 悬停 | 鼠标悬停 | 微微上浮、颜色变化 |
| 聚焦 | 键盘聚焦 | 可见焦点环 |
| 激活 | 正在按下 | 按下效果 |
| 禁用 | 不可交互 | 降低透明度 |
| 加载 | 处理中 | 旋转器、骨架屏 |
| 错误 | 无效状态 | 红色边框、提示信息 |
| 成功 | 已完成 | 绿色勾选 |

## 焦点环
```css
button:focus { outline: none; }
button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
```
**永远不要无替换地使用 `outline: none`**

## 表单设计
- 占位符 ≠ 标签，必须使用可见的 `<label>`
- 失焦时验证，而非每次按键
- 错误信息放在字段下方

## 加载状态
- 骨架屏 > 旋转器
- 乐观更新适用于低风险操作

## 下拉菜单定位
- `position: absolute` 在 `overflow: hidden` 内会被裁剪（最常见 Bug）
- 使用 Popover API、CSS Anchor Positioning 或 Portal 模式解决
- z-index 语义化：dropdown(100) → modal(400) → toast(500) → tooltip(600)

## 破坏性操作
- 撤销 > 确认对话框
- 用户会无意识地点击确认

## 避免事项
- ❌ 移除焦点指示器无替代方案
- ❌ 占位符替代标签
- ❌ 触摸目标 < 44×44px
- ❌ 自定义控件无 ARIA/键盘支持
