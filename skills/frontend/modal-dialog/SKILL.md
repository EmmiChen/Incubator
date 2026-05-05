# Modal Dialog - 模态对话框

## 用途说明

Modal Dialog（模态对话框）用于创建需要用户交互的弹出窗口，支持确认框、警告框、表单弹窗、自定义内容等。

## 核心能力

- **对话框类型**：confirm/alert/custom
- **遮罩层**：点击遮罩可关闭
- **ESC 关闭**：支持 ESC 键关闭
- **居中显示**：自动居中定位
- **动画效果**：打开/关闭动画

## 使用方式

```
请使用 modal-dialog 创建模态框
类型：[confirm/alert/custom]
遮罩关闭：[true/false]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| type | string | 否 | custom | 对话框类型 |
| title | string | 否 | '' | 标题 |
| content | string/component | 是 | - | 内容 |
| maskClosable | boolean | 否 | true | 遮罩关闭 |
| closable | boolean | 否 | true | 显示关闭按钮 |

## 使用示例

```jsx
import { Modal } from 'modal-dialog';

// 确认框
Modal.confirm({
  title: '确认删除？',
  content: '删除后数据无法恢复',
  onOk: () => handleDelete(),
  onCancel: () => handleCancel()
});

// 自定义弹窗
<Modal
  title="编辑用户"
  visible={isVisible}
  onClose={handleClose}
>
  <UserForm onSubmit={handleSubmit} />
</Modal>
```

## 最佳实践

1. **焦点管理**：打开时锁定焦点
2. **滚动隔离**：弹窗打开时禁止背景滚动
3. **无障碍**：ARIA modal role 和焦点返回
4. **动画适当**：不要过于花哨
5. **内容溢出**：内容过多时滚动处理
