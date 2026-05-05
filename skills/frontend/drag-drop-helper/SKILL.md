# Drag Drop Helper - 拖拽功能辅助

## 用途说明

Drag Drop Helper（拖拽功能辅助）用于实现元素的拖拽排序、列表重排、文件上传等多种拖拽场景，提供流畅的原生体验。

## 核心能力

- **列表拖拽排序**：支持列表项的拖拽重排
- **跨容器拖拽**：支持在不同容器间移动元素
- **文件拖拽上传**：支持拖拽文件到指定区域上传
- **占位符预览**：拖拽时显示放置位置预览
- **触摸支持**：支持移动端触摸拖拽

## 使用方式

```
请使用 drag-drop-helper 创建拖拽排序功能
元素：[选择器]
类型：list-sortable/cross-container/file-upload
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| type | string | 是 | - | 类型：sortable/cross-container/file-drop |
| selector | string | 是 | - | 可拖拽元素选择器 |
| group | string | 否 | default | 拖拽组名 |
| animation | number | 否 | 200 | 动画时长（ms） |

## 使用示例

### 列表拖拽排序
```javascript
import { createDraggable } from 'drag-drop-helper';

const sortable = createDraggable('.sortable-list', {
  type: 'sortable',
  animation: 200,
  handle: '.drag-handle',
  onEnd: (evt) => {
    console.log('Moved from', evt.oldIndex, 'to', evt.newIndex);
  }
});
```

### 跨容器拖拽
```javascript
createDraggable('.source, .target', {
  type: 'cross-container',
  group: 'shared',
  accept: '.draggable-item'
});
```

### 文件拖拽上传
```javascript
createDraggable('.drop-zone', {
  type: 'file-drop',
  onDrop: (files) => {
    files.forEach(file => uploadFile(file));
  }
});
```

## 最佳实践

1. **视觉反馈**：拖拽时添加阴影/缩放效果
2. **占位符**：显示元素放置位置
3. **触摸优化**：移动端使用长按激活拖拽
4. **性能考虑**：大数据列表使用虚拟滚动
5. **无障碍**：提供键盘操作替代方案
