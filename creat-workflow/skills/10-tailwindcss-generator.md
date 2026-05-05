# TailwindCSS生成器

> Agent: frontend-agent

## 功能描述

生成 TailwindCSS 样式类，支持响应式设计、暗色模式和动画效果。

## 使用场景

- 编写组件样式
- 设计页面布局
- 实现响应式设计

## 使用方法

```markdown
使用 TailwindCSS生成器 生成以下样式：

组件类型：[按钮/卡片/表单/导航]
设计要求：[颜色/尺寸/状态]
响应式需求：[需要适配的断点]

请生成：
1. TailwindCSS 类名
2. 自定义配置（如需要）
3. 暗色模式支持
4. 动画效果
```

## 输出模板

### 按钮样式
```tsx
// 主要按钮
<button className={cn(
  "inline-flex items-center justify-center gap-2",
  "px-4 py-2.5",
  "bg-indigo-600 text-white",
  "rounded-xl font-medium",
  "hover:bg-indigo-700",
  "focus:outline-none focus:ring-2 focus:ring-indigo-500/50",
  "disabled:bg-indigo-400 disabled:cursor-not-allowed",
  "active:scale-[0.98]",
  "transition-all duration-200"
)}>
  {children}
</button>

// 渐变按钮
<button className={cn(
  "bg-gradient-to-r from-indigo-600 to-purple-600",
  "text-white",
  "hover:shadow-lg hover:shadow-indigo-500/25",
  "transition-shadow duration-200"
)}>
  {children}
</button>
```

### 卡片样式
```tsx
<div className={cn(
  "bg-white rounded-2xl",
  "border border-gray-100",
  "p-6",
  "hover:border-indigo-200",
  "hover:shadow-lg hover:shadow-indigo-500/5",
  "hover:-translate-y-1",
  "transition-all duration-300"
)}>
  {children}
</div>
```

### 响应式布局
```tsx
// 响应式网格
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {children}
</div>

// 响应式间距
<div className="px-4 py-6 md:px-6 md:py-8 lg:px-8">
  {children}
</div>
```

### 暗色模式
```tsx
<div className={cn(
  "bg-white dark:bg-gray-900",
  "text-gray-900 dark:text-gray-100",
  "border border-gray-200 dark:border-gray-800"
)}>
  {children}
</div>
```

## 最佳实践

- 使用 `cn()` 工具函数合并类名
- 响应式使用移动优先
- 使用暗色模式变体
- 保持样式一致性

## 相关 Skills

- React开发助手
- Vue开发助手
- 响应式设计检查器
