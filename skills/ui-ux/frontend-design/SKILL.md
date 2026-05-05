# 前端设计规范 (Frontend Design)

## 用途说明
Anthropic 官方出品的前端设计规范，旨在帮助 AI 和开发者告别"紫色渐变 + 白底"的套路化设计。提供专业级的设计原则、色彩策略、布局模式和交互方案。

## 核心原则

### 1. 色彩策略 —— 告别紫色渐变

```typescript
// ❌ 不推荐：套路化紫色渐变
const badGradient = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';

// ✅ 推荐：多样化配色方案
interface ColorPalette {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
}

const palettes: ColorPalette[] = [
  {
    name: '海洋蓝',
    primary: '#0ea5e9',
    secondary: '#06b6d4',
    accent: '#f59e0b',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a'
  },
  {
    name: '森林绿',
    primary: '#059669',
    secondary: '#10b981',
    accent: '#f97316',
    background: '#f0fdf4',
    surface: '#ffffff',
    text: '#14532d'
  },
  {
    name: '暖阳橙',
    primary: '#ea580c',
    secondary: '#f97316',
    accent: '#3b82f6',
    background: '#fff7ed',
    surface: '#ffffff',
    text: '#1c1917'
  },
  {
    name: '暗夜紫',
    primary: '#7c3aed',
    secondary: '#a78bfa',
    accent: '#f43f5e',
    background: '#0f0f1a',
    surface: '#1a1a2e',
    text: '#e2e8f0'
  }
];
```

### 2. 布局多样性 —— 超越居中

```tsx
// ❌ 不推荐：万年居中布局
<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
  <YourComponent />
</div>

// ✅ 推荐：多样化布局方案

// 杂志风格 - 左侧导航 + 右侧内容
const MagazineLayout = () => (
  <div className="magazine-layout">
    <aside className="sidebar">{/* 侧边导航 */}</aside>
    <main className="content">
      <section className="hero-section">{/* 主体内容 */}</section>
      <section className="feature-grid">{/* 网格特性 */}</section>
    </main>
  </div>
);

// 仪表盘风格 - 卡片式
const DashboardLayout = () => (
  <div className="dashboard">
    <header className="top-bar" />
    <div className="dashboard-content">
      <div className="stats-row">{/* 统计卡片 */}</div>
      <div className="split-panel">
        <div className="panel-left">{/* 图表 */}</div>
        <div className="panel-right">{/* 列表 */}</div>
      </div>
    </div>
  </div>
);
```

### 3. 微交互设计

```tsx
// 微交互示例：卡片悬浮效果
const HoverCard = ({ children }: { children: React.ReactNode }) => (
  <div className="group relative overflow-hidden rounded-xl bg-white p-6 
    transition-all duration-300 
    hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] 
    hover:-translate-y-1
    dark:bg-gray-800
    dark:hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
    
    {/* 悬停时渐入的装饰线 */}
    <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r 
      from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full" />
    
    {children}
  </div>
);
```

### 4. 字体排版系统

```css
/* 专业字体层级 */
:root {
  /* 字体家族 */
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;
  --font-display: 'Cabinet Grotesk', var(--font-sans);
  
  /* 字体大小阶梯 */
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
  --text-5xl: 3rem;
  
  /* 行高 */
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
  
  /* 字重 */
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
}

/* 标题样式 */
h1 {
  font-family: var(--font-display);
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
  letter-spacing: -0.02em;
}
```

## 使用方法
```
使用 frontend-design 技能，为我的电商网站设计一个产品展示卡片。
帮我设计一个非居中布局的管理后台首页。
我需要一套暖色系的配色方案，不要紫色渐变。
```

## 最佳实践

1. **色彩多样**：根据品牌调性选择配色方向，不局限于紫色系
2. **布局丰富**：根据内容类型选择合适的布局（杂志/卡片/仪表盘/瀑布流）
3. **留白艺术**：好的设计 = 50% 内容 + 50% 空白
4. **微交互**：在关键操作节点添加合适的反馈动画
5. **暗色模式**：所有设计应考虑暗色模式的适配
6. **对比优先**：确保元素之间有足够的视觉对比
