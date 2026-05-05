# Design Token Manager

## 概述

管理系统级设计变量（Design Tokens），实现设计到代码的无缝衔接，支持多平台、多主题。

## Token 层级

### 1. 全局 Token（Primitive）
```
--color-blue-500: #007AFF;
--color-blue-600: #0056CC;
--spacing-4: 4px;
--spacing-8: 8px;
```

### 2. 语义 Token（Semantic）
```
--color-primary: var(--color-blue-500);
--color-primary-hover: var(--color-blue-600);
--spacing-component: var(--spacing-8);
```

### 3. 组件 Token（Component）
```
--button-bg: var(--color-primary);
--button-bg-hover: var(--color-primary-hover);
--button-padding: var(--spacing-component);
```

## Token 分类

### 色彩
```
品牌色 / 功能色 / 中性色 / 背景色 / 边框色
```

### 字体
```
字体族 / 字重 / 字号 / 行高 / 字间距
```

### 间距
```
内边距 / 外边距 / 组件间距
```

### 阴影
```
无阴影 / 浅阴影 / 中阴影 / 深阴影
```

### 圆角
```
无圆角 / 小圆角 / 中圆角 / 大圆角 / 全圆角
```

### 动效
```
时长：fast(150ms) / normal(250ms) / slow(400ms)
缓动：ease-in / ease-out / ease-in-out
```

## 输出格式

```css
/* Design Tokens */
:root {
  /* Colors */
  --color-brand-primary: #007AFF;
  --color-brand-secondary: #5856D6;
  
  /* Typography */
  --font-family-base: 'Inter', sans-serif;
  --font-size-base: 16px;
  
  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
}
```

## 多主题支持

```css
[data-theme="dark"] {
  --color-bg: #1C1C1E;
  --color-text: #FFFFFF;
}

[data-theme="light"] {
  --color-bg: #FFFFFF;
  --color-text: #000000;
}
```

---

*由 Ethan Auto-Pilot 生成 | 2026-05-05*
