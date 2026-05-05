# Breadcrumb Nav - 面包屑导航

## 用途说明

Breadcrumb Nav（面包屑导航）用于展示当前页面在网站中的位置路径，支持点击跳转、分隔符配置、无障碍支持。

## 核心能力

- **路径展示**：显示当前位置的层级路径
- **点击跳转**：支持点击跳转上级页面
- **分隔符**：可配置分隔符样式
- **省略显示**：路径过长时省略中间部分
- **响应式**：移动端自动适配

## 使用方式

```
请使用 breadcrumb-nav 创建面包屑
分隔符：[/ / > ]
省略模式：[always/never/responsive]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| routes | array | 是 | - | 路由数组 |
| separator | string | 否 | / | 分隔符 |
| ellipsisText | string | 否 | ... | 省略文字 |
| replace | boolean | 否 | false | 替换而非推入 |

## 使用示例

```jsx
import { Breadcrumb } from 'breadcrumb-nav';

<Breadcrumb
  routes={[
    { path: '/', breadcrumbName: '首页' },
    { path: '/products', breadcrumbName: '产品' },
    { path: '/detail', breadcrumbName: '详情' }
  ]}
  separator="/"
  onClick={(route) => navigate(route.path)}
/>
```

## 最佳实践

1. **SEO 友好**：使用结构化数据标记
2. **无障碍**：ARIA breadcrumb role
3. **键盘导航**：Tab 键可聚焦跳转
4. **视觉层次**：当前页不可点击
5. **日志记录**：跳转时记录用户行为
