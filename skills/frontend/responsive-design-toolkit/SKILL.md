# Responsive Design Toolkit - 响应式设计工具包

全面的响应式设计解决方案，提供断点系统、媒体查询助手、容器查询、网格系统、自动布局算法，帮助开发者快速构建适配多端设备的前端界面。

## 核心能力

- **断点系统**：预定义响应式断点 (Mobile/Tablet/Desktop/Wide)
- **媒体查询**：CSS-in-JS 媒体查询工具函数
- **容器查询**：CSS Container Queries 支持
- **网格系统**：Flexbox/Grid 响应式布局
- **Hooks**：React/Vue 响应式 hooks
- **Tailwind 支持**：自动生成 Tailwind 配置

## 使用方式

```
/responsive-design-toolkit [选项]

选项：
  --framework    框架：react|vue|vanilla
  --preset       预设：bootstrap|tailwind|material|custom
  --with-grid    生成网格系统
  --with-hooks   生成响应式 hooks
  --typescript   使用 TypeScript
  --dir          输出目录
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| framework | string | 否 | react | 目标框架 |
| preset | string | 否 | tailwind | CSS 预设 |
| withGrid | boolean | 否 | true | 生成网格系统 |
| withHooks | boolean | 否 | true | 生成响应式 hooks |
| typescript | boolean | 否 | true | 使用 TypeScript |
| dir | string | 否 | ./styles | 输出目录 |

## 断点系统

### CSS 断点定义
```css
/* Breakpoints */
:root {
  --bp-sm: 576px;   /* Large Phone */
  --bp-md: 768px;   /* Tablet */
  --bp-lg: 992px;   /* Desktop */
  --bp-xl: 1200px;  /* Large Desktop */
  --bp-xxl: 1400px; /* Ultra Wide */
}

/* Mobile First Approach */
.container {
  width: 100%;
  padding: 0 16px;
}

@media (min-width: 768px) {
  .container { padding: 0 24px; }
}

@media (min-width: 992px) {
  .container { padding: 0 32px; max-width: 1200px; }
}
```

### TypeScript 类型定义
```typescript
// breakpoints.ts
export const BREAKPOINTS = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1400,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

export const BREAKPOINT_NAMES: Breakpoint[] = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'];

// 设备类型
export const DEVICES = {
  mobile: '(max-width: 575px)',
  tablet: '(min-width: 576px) and (max-width: 991px)',
  desktop: '(min-width: 992px)',
} as const;
```

## React Hooks

```typescript
// hooks/useBreakpoint.ts
import { useState, useEffect } from 'react';
import { BREAKPOINTS, Breakpoint } from '@/styles/breakpoints';

export function useBreakpoint(): Breakpoint {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>('lg');

  useEffect(() => {
    const updateBreakpoint = () => {
      const width = window.innerWidth;
      if (width < BREAKPOINTS.sm) setBreakpoint('xs');
      else if (width < BREAKPOINTS.md) setBreakpoint('sm');
      else if (width < BREAKPOINTS.lg) setBreakpoint('md');
      else if (width < BREAKPOINTS.xl) setBreakpoint('lg');
      else if (width < BREAKPOINTS.xxl) setBreakpoint('xl');
      else setBreakpoint('xxl');
    };

    updateBreakpoint();
    window.addEventListener('resize', updateBreakpoint);
    return () => window.removeEventListener('resize', updateBreakpoint);
  }, []);

  return breakpoint;
}

// 使用
function Component() {
  const breakpoint = useBreakpoint();
  return <div>Current: {breakpoint}</div>;
}
```

```typescript
// hooks/useMediaQuery.ts
import { useState, useEffect } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);

    const listener = (e: MediaQueryListEvent) => setMatches(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]);

  return matches;
}

// 使用
function ResponsiveComponent() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  
  return isMobile ? <MobileLayout /> : <DesktopLayout />;
}
```

## 容器查询

```css
/* Container Queries */
.card-container {
  container-type: inline-size;
  container-name: card;
}

.card {
  display: flex;
  gap: 16px;
}

@container card (min-width: 400px) {
  .card {
    flex-direction: row;
  }
}

@container card (max-width: 399px) {
  .card {
    flex-direction: column;
  }
}
```

```typescript
// React Container Query Hook
export function useContainerQuery<T extends Element>(
  ref: React.RefObject<T>,
  query: string
): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width } = entry.contentRect;
        // 解析容器查询
        const minMatch = query.match(/min-width:\s*(\d+)px/);
        const maxMatch = query.match(/max-width:\s*(\d+)px/);
        
        let result = true;
        if (minMatch) result = result && width >= parseInt(minMatch[1]);
        if (maxMatch) result = result && width <= parseInt(maxMatch[1]);
        
        setMatches(result);
      }
    });
    
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, query]);

  return matches;
}
```

## 网格系统

```css
/* Grid System */
.grid {
  display: grid;
  gap: 24px;
}

.grid-cols-1 { grid-template-columns: repeat(1, 1fr); }
.grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
.grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
.grid-cols-6 { grid-template-columns: repeat(6, 1fr); }
.grid-cols-12 { grid-template-columns: repeat(12, 1fr); }

@media (min-width: 768px) {
  .md\:grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
  .md\:grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
}

@media (min-width: 992px) {
  .lg\:grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
  .lg\:grid-cols-6 { grid-template-columns: repeat(6, 1fr); }
}
```

## 隐藏/显示工具类

```css
/* Visibility Utilities */
.hidden { display: none; }
.block { display: block; }
.inline-block { display: inline-block; }
.flex { display: flex; }
.inline-flex { display: inline-flex; }

/* Responsive Visibility */
@media (max-width: 767px) {
  .hide-mobile { display: none !important; }
}

@media (min-width: 768px) and (max-width: 991px) {
  .hide-tablet { display: none !important; }
}

@media (min-width: 992px) {
  .hide-desktop { display: none !important; }
}
```

## 最佳实践

1. **Mobile First**：从最小屏幕开始，逐渐添加更大屏幕样式
2. **使用 rem/em**：相对于根元素字号，便于用户缩放
3. **内容驱动**：优先使用容器查询而非视口查询
4. **图片响应式**：使用 srcset 和 picture 元素
5. **测试真实设备**：模拟器不能替代真机测试
