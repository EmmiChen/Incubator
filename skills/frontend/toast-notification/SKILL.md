# Toast Notification - 通知提示组件

## 用途说明

Toast Notification（通知提示组件）用于在页面顶部或底部显示临时通知消息，支持成功、警告、错误、信息等类型。

## 核心能力

- **多种类型**：success/warning/error/info
- **自动关闭**：支持自动消失定时器
- **手动关闭**：支持手动关闭按钮
- **堆叠显示**：多个提示可堆叠显示
- **进度指示**：显示剩余时间进度条

## 使用方式

```
请使用 toast-notification 创建通知提示
位置：[top/bottom/center]
类型：[success/error/warning/info]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| type | string | 否 | info | 提示类型 |
| message | string | 是 | - | 提示内容 |
| duration | number | 否 | 3000 | 显示时长（ms） |
| closable | boolean | 否 | true | 可关闭 |

## 使用示例

```javascript
import { toast } from 'toast-notification';

// 成功提示
toast.success('操作成功');

// 错误提示
toast.error('操作失败，请重试');

// 自定义
toast({
  type: 'warning',
  message: '数据将在 5 分钟后过期',
  duration: 5000,
  closable: true
});
```

## 最佳实践

1. **简洁明确**：消息要简短明确
2. **位置一致**：同类型消息位置固定
3. **避免打扰**：不要频繁弹出
4. **可访问性**：屏幕阅读器可读
5. **动画平滑**：进入和退出动画
