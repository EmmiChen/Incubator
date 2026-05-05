# Skills Manager v3.0 设计系统 (Design System)

> 基于 PRD v3.0 文档的 UI/UX 设计规范

## 目录

1. [设计原则](#1-设计原则)
2. [色彩系统](#2-色彩系统)
3. [字体系统](#3-字体系统)
4. [间距系统](#4-间距系统)
5. [阴影系统](#5-阴影系统)
6. [圆角系统](#6-圆角系统)
7. [动画系统](#7-动画系统)
8. [组件规范](#8-组件规范)
9. [页面布局规范](#9-页面布局规范)
10. [页面线框图](#10-页面线框图)
11. [Tailwind CSS 配置](#11-tailwind-css-配置)
12. [可访问性规范](#12-可访问性规范)

---

## 1. 设计原则

### 1.1 核心设计理念

| 原则 | 含义 | 应用场景 |
|------|------|---------|
| **开发者优先** | 信息密度适中，层次分明 | 界面布局、文字排版 |
| **功能导向** | 每个 UI 元素都有明确目的 | 组件设计、交互反馈 |
| **现代简约** | 扁平化设计，减少视觉噪音 | 整体风格、留白 |
| **跨平台一致** | 响应式优先，适配所有屏幕 | 布局系统、适配策略 |

### 1.2 设计关键词

| 关键词 | 含义 | 应用场景 |
|--------|------|---------|
| **Clean** | 干净整洁 | 留白、边距、元素间距 |
| **Sharp** | 清晰锐利 | 边框、图标、文字 |
| **Fast** | 快速响应 | 加载状态、过渡动画 |
| **Smart** | 智能推荐 | 个性化展示、上下文感知 |

---

## 2. 色彩系统

### 2.1 主色调

```css
:root {
  /* Primary - 品牌主色 - 蓝色 */
  --color-primary-50:  #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-200: #bfdbfe;
  --color-primary-300: #93c5fd;
  --color-primary-400: #60a5fa;
  --color-primary-500: #3b82f6;  /* 主色基准 */
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;
  --color-primary-800: #1e40af;
  --color-primary-900: #1e3a8a;

  /* Secondary - 辅助色 - 紫色 */
  --color-secondary-500: #a855f7;
  --color-secondary-600: #9333ea;
  --color-secondary-700: #7e22ce;

  /* Accent - 强调色 - 青色 */
  --color-accent-500: #06b6d4;
  --color-accent-600: #0891b2;
}
```

### 2.2 语义色彩

```css
/* 成功 */
--color-success-500: #22c55e;
--color-success-600: #16a34a;

/* 警告 */
--color-warning-500: #f59e0b;
--color-warning-600: #d97706;

/* 错误 */
--color-error-500: #ef4444;
--color-error-600: #dc2626;

/* 信息 */
--color-info-500: #0ea5e9;
--color-info-600: #0284c7;
```

### 2.3 中性色

```css
--color-gray-50:  #f9fafb;
--color-gray-100: #f3f4f6;
--color-gray-200: #e5e7eb;
--color-gray-300: #d1d5db;
--color-gray-400: #9ca3af;
--color-gray-500: #6b7280;  /* 正文 */
--color-gray-600: #4b5563;
--color-gray-700: #374151;
--color-gray-800: #1f2937;
--color-gray-900: #111827;
```

### 2.4 分类渐变色

```css
.category-ai-ml        { background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%); }
.category-devops       { background: linear-gradient(135deg, #22c55e 0%, #10b981 100%); }
.category-frontend     { background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%); }
.category-backend      { background: linear-gradient(135deg, #f97316 0%, #eab308 100%); }
.category-productivity { background: linear-gradient(135deg, #eab308 0%, #f97316 100%); }
.category-architecture { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); }
```

---

## 3. 字体系统

### 3.1 字体栈

```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', 'SF Mono', 'Consolas', monospace;
```

### 3.2 字体尺寸

```css
--text-xs:   0.75rem;    /* 12px */
--text-sm:   0.875rem;   /* 14px */
--text-base: 1rem;       /* 16px */
--text-lg:   1.125rem;   /* 18px */
--text-xl:   1.25rem;    /* 20px */
--text-2xl:  1.5rem;     /* 24px */
--text-3xl:  1.875rem;   /* 30px */
--text-4xl:  2.25rem;    /* 36px */
--text-5xl:  3rem;       /* 48px */
```

---

## 4. 间距系统

```css
--space-1:  0.25rem;   /* 4px */
--space-2:  0.5rem;    /* 8px */
--space-3:  0.75rem;   /* 12px */
--space-4:  1rem;      /* 16px */
--space-5:  1.25rem;   /* 20px */
--space-6:  1.5rem;    /* 24px */
--space-8:  2rem;      /* 32px */
--space-10: 2.5rem;    /* 40px */
--space-12: 3rem;      /* 48px */
--space-16: 4rem;      /* 64px */
```

---

## 5. 阴影系统

```css
--shadow-xs:  0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-sm:  0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
--shadow-md:  0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
--shadow-lg:  0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
--shadow-xl:  0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
--shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
```

---

## 6. 圆角系统

```css
--radius-sm:   0.125rem;  /* 2px */
--radius-md:   0.375rem;  /* 6px */
--radius-lg:   0.5rem;    /* 8px */
--radius-xl:   0.75rem;  /* 12px */
--radius-2xl:  1rem;      /* 16px */
--radius-full: 9999px;    /* 圆形 */
```

---

## 7. 动画系统

```css
/* 时长 */
--duration-instant: 50ms;
--duration-fast:    100ms;
--duration-normal:  200ms;
--duration-slow:    300ms;
--duration-slower:  500ms;

/* 缓动 */
--ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
--ease-in:     cubic-bezier(0.4, 0, 1, 1);
--ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
```

---

## 8. 组件规范

### 8.1 按钮

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  font-weight: var(--font-medium);
  border-radius: var(--radius-lg);
  transition: all var(--duration-fast) var(--ease-out);
}

.btn-sm { padding: var(--space-2) var(--space-3); font-size: var(--text-sm); }
.btn-md { padding: var(--space-3) var(--space-4); font-size: var(--text-base); }
.btn-lg { padding: var(--space-4) var(--space-6); font-size: var(--text-lg); }
```

### 8.2 卡片

```css
.card {
  background: var(--color-bg-primary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  overflow: hidden;
  transition: all var(--duration-normal) var(--ease-out);
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### 8.3 输入框

```css
.input {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: all var(--duration-fast) var(--ease-out);
}

.input:focus {
  outline: none;
  border-color: var(--color-primary-500);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
}
```

---

## 9. 页面布局规范

### 9.1 响应式断点

```css
/* 默认: < 640px  (Mobile) */
/* sm:  >= 640px  (Large Mobile) */
/* md:  >= 768px  (Tablet) */
/* lg:  >= 1024px (Desktop) */
/* xl:  >= 1280px (Large Desktop) */
```

### 9.2 主布局

```
┌────────────────────────────────────────────────────┐
│ Header (64px, 固定)                               │
├────────────────────────────────────────────────────┤
│ Main (flex-1)                                     │
│   max-width: 1280px                              │
│   margin: 0 auto                                 │
│   padding: 24-32px                               │
├────────────────────────────────────────────────────┤
│ Footer                                           │
└────────────────────────────────────────────────────┘
```

---

## 10. 页面线框图

### 10.1 首页

```
┌──────────────────────────────────────────────────────────┐
│ HEADER: Logo | 首页 | 浏览 | 分类 | 关于 | 搜索 | 登录   │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  ╔═══════════════════════════════════════════════════╗  │
│  ║  发现和管理你的 AI Skills                           ║  │
│  ║  探索 85+ 高质量 AI Skills                          ║  │
│  ║  [开始探索]  [免费注册]                              ║  │
│  ╚═══════════════════════════════════════════════════╝  │
│                                                          │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐            │
│  │ ⚡ 85  │ │ 📦 9   │ │ 👥 24  │ │ ✨ 12  │            │
│  │ Skills │ │ 分类   │ │ 开发者 │ │ 新增   │            │
│  └────────┘ └────────┘ └────────┘ └────────┘            │
│                                                          │
│  探索分类                                                │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │ 🤖 AI/ML │ │ 🚀 DevOps│ │ 🎨 Front │ │ ⚙️ Back  │   │
│  │ 13       │ │ 13       │ │ 12       │ │ 12       │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │
│                                                          │
│  热门 Skills                              [查看全部 →]   │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐                    │
│  │ frontend│ │ ai-ml   │ │ devops  │                    │
│  │ 18,900  │ │ 12,350  │ │ 11,200  │                    │
│  └─────────┘ └─────────┘ └─────────┘                    │
│                                                          │
├──────────────────────────────────────────────────────────┤
│ FOOTER: © 2024 Skills Manager                           │
└──────────────────────────────────────────────────────────┘
```

### 10.2 浏览页

```
┌──────────────────────────────────────────────────────────┐
│ HEADER                                                    │
├──────────────────────────────────────────────────────────┤
│ 浏览 Skills                                    🔍 搜索   │
│                                                          │
│ ┌─────────┐ ┌────────────────────────────────────────┐  │
│ │ 筛选    │ │ ┌─────────┐ ┌─────────┐ ┌─────────┐   │  │
│ │         │ │ │ Skill 1 │ │ Skill 2 │ │ Skill 3 │   │  │
│ │ 分类    │ │ └─────────┘ └─────────┘ └─────────┘   │  │
│ │ ○ 全部  │ │ ┌─────────┐ ┌─────────┐ ┌─────────┐   │  │
│ │ ○ AI/ML │ │ │ Skill 4 │ │ Skill 5 │ │ Skill 6 │   │  │
│ │ ○ DevOps│ │ └─────────┘ └─────────┘ └─────────┘   │  │
│ │         │ │                                        │  │
│ │ [重置]  │ │ ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐       │  │
│ └─────────┘ │ │ 1 │ │ 2 │ │ 3 │ │...│ │ 9 │       │  │
│              │ └───┘ └───┘ └───┘ └───┘ └───┘       │  │
│              └────────────────────────────────────────┘  │
├──────────────────────────────────────────────────────────┤
│ FOOTER                                                    │
└──────────────────────────────────────────────────────────┘
```

### 10.3 详情页

```
┌──────────────────────────────────────────────────────────┐
│ HEADER                                                    │
├──────────────────────────────────────────────────────────┤
│ ← 返回                                                    │
│                                                          │
│ ┌────────────────────────────────────────────────────┐  │
│ │ 🤖 frontend-agent                    [收藏] [安装]  │  │
│ │ 前端开发助手，支持 React、Vue...                    │  │
│ │ 作者: Frontend Guild  |  版本: 3.0.0              │  │
│ │ ⭐ 4.9  |  📥 18,900 安装                           │  │
│ │                                                    │  │
│ │ ┌────────────────────────────────────────────────┐ │  │
│ │ │ $ npx skill-cli install frontend-agent   [复制]│ │  │
│ │ └────────────────────────────────────────────────┘ │  │
│ └────────────────────────────────────────────────────┘  │
│                                                          │
│ [描述] [文档] [版本] [评价]                               │
│ ──────────────────────────────────────────────────────   │
│ ## 简介                                                  │
│ 前端开发助手是一个强大的 AI 工具...                       │
│                                                          │
│ 相关 Skills                                              │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐        │
│ │ Skill 1 │ │ Skill 2 │ │ Skill 3 │ │ Skill 4 │        │
│ └─────────┘ └─────────┘ └─────────┘ └─────────┘        │
│                                                          │
├──────────────────────────────────────────────────────────┤
│ FOOTER                                                    │
└──────────────────────────────────────────────────────────┘
```

---

## 11. Tailwind CSS 配置

```javascript
// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe',
          300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6',
          600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af',
          900: '#1e3a8a',
        },
        secondary: {
          500: '#a855f7', 600: '#9333ea', 700: '#7e22ce',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.1)',
        'card-hover': '0 10px 15px -3px rgba(0,0,0,0.1)',
        'glow': '0 0 20px rgba(59,130,246,0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(10px)' }, 
                   to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
```

---

## 12. 可访问性规范

### 12.1 ARIA 属性

```html
<button aria-label="收藏此 Skill" aria-pressed="false">
<article aria-label="Skill 卡片">
<nav aria-label="主导航">
```

### 12.2 焦点样式

```css
:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
}

.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
}

.skip-link:focus {
  top: 0;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}
```

---

## 附录

- **文档版本**: v1.0
- **生成时间**: 2024
- **基于**: PRD v3.0
- **设计系统版本**: 1.0.0
