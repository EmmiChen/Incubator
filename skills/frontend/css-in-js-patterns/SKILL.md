# CSS-in-JS Patterns - CSS-in-JS 模式库

专业的 CSS-in-JS 解决方案，支持 Styled Components、Emotion、Goober、JSS 等库，提供主题系统、组件样式抽象、动画定义等完整的设计系统基础设施。

## 核心能力

- **多库支持**：Styled Components、Emotion、Goober、JSS
- **主题系统**：Dark/Light 主题、主题嵌套
- **组件变体**：Variant 系统、Props 控制样式
- **动画系统**：Keyframes、Transition 工具
- **响应式样式**：媒体查询内置支持
- **样式组合**：Cx、Merge、Chain 工具

## 使用方式

```
/css-in-js-patterns [选项]

选项：
  --framework    框架：react|vue|vanilla
  --library      库：styled|emotion|goober|jss
  --with-theme   启用主题系统
  --with-variant 生成 Variant 系统
  --with-animation 生成动画系统
  --typescript   使用 TypeScript
  --dir          输出目录
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| framework | string | 是 | - | 目标框架 |
| library | string | 是 | - | CSS-in-JS 库 |
| withTheme | boolean | 否 | true | 启用主题系统 |
| withVariant | boolean | 否 | true | 启用变体系统 |
| withAnimation | boolean | 否 | true | 启用动画系统 |
| typescript | boolean | 否 | true | 使用 TypeScript |
| dir | string | 否 | ./styles | 输出目录 |

## Styled Components 示例

```tsx
// 基础样式
import styled from 'styled-components';

const Button = styled.button`
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

// Props 控制样式
const StyledButton = styled.button<{ $variant: 'primary' | 'secondary'; $size: 'sm' | 'md' | 'lg' }>`
  padding: ${({ $size }) => ({ sm: '6px 12px', md: '12px 24px', lg: '16px 32px' })[$size]};
  border-radius: 8px;
  background: ${({ $variant }) => 
    $variant === 'primary' ? '#007bff' : '#6c757d'
  };
  color: white;
  cursor: pointer;
`;

// 扩展样式
const IconButton = styled(StyledButton)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 50%;
`;
```

## 主题系统

```tsx
// theme.ts
export const theme = {
  colors: {
    primary: '#007bff',
    secondary: '#6c757d',
    success: '#28a745',
    danger: '#dc3545',
    warning: '#ffc107',
    background: {
      light: '#ffffff',
      dark: '#1a1a1a',
    },
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    full: '9999px',
  },
  breakpoints: {
    sm: '576px',
    md: '768px',
    lg: '992px',
    xl: '1200px',
  },
} as const;

export type Theme = typeof theme;

// ThemeProvider
import { ThemeProvider } from 'styled-components';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <MyApp />
    </ThemeProvider>
  );
}

// 使用主题
const Card = styled.div`
  background: ${({ theme }) => theme.colors.background.light};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ theme }) => theme.spacing.sm};
  }
`;
```

## 变体系统

```tsx
// variant system
import { css } from 'styled-components';

type Variants<T extends string> = Record<T, ReturnType<typeof css>>;

const buttonVariants: Variants<'size'> = {
  sm: css`
    padding: 6px 12px;
    font-size: 14px;
  `,
  md: css`
    padding: 12px 24px;
    font-size: 16px;
  `,
  lg: css`
    padding: 16px 32px;
    font-size: 18px;
  `,
};

const colorVariants: Variants<'color'> = {
  primary: css`
    background: #007bff;
    color: white;
    &:hover { background: #0056b3; }
  `,
  secondary: css`
    background: #6c757d;
    color: white;
    &:hover { background: #545b62; }
  `,
};

// 使用变体
const Button = styled.button<{ $size?: 'sm' | 'md' | 'lg'; $color?: 'primary' | 'secondary' }>`
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  
  ${({ $size = 'md' }) => buttonVariants[$size]}
  ${({ $color = 'primary' }) => colorVariants[$color]}
`;
```

## 动画系统

```tsx
import { keyframes } from 'styled-components';

// Keyframes
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

// 带动画的组件
const AnimatedCard = styled.div`
  animation: ${fadeIn} 0.3s ease-out;
`;

const Spinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top-color: #007bff;
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

const LoadingDots = styled.div`
  &::after {
    content: '';
    animation: ${pulse} 1.4s infinite;
  }
`;
```

## Emotion 示例

```tsx
/** @jsxImportSource @emotion/react */
import { css, Global, keyframes } from '@emotion/react';

// CSS 属性
const buttonStyle = css`
  padding: 12px 24px;
  border-radius: 8px;
  background: #007bff;
  color: white;
  cursor: pointer;
  
  &:hover {
    background: #0056b3;
  }
`;

// 组合样式
const wrapperStyle = css`
  display: flex;
  gap: 16px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

// 使用
function Button({ children, variant = 'primary' }) {
  return <button css={[buttonStyle, variantStyles[variant]]}>{children}</button>;
}

// ThemeProvider
import { CacheProvider, ThemeProvider } from '@emotion/react';
import { createCache } from '@emotion/cache';

const cache = createCache({ key: 'css' });

function App() {
  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <Global styles={globalStyles} />
        <MyApp />
      </ThemeProvider>
    </CacheProvider>
  );
}
```

## 响应式样式

```tsx
// 响应式工具
import { css } from 'styled-components';

const breakpoints = {
  sm: '576px',
  md: '768px',
  lg: '992px',
  xl: '1200px',
};

export const media = {
  up: (bp: keyof typeof breakpoints) => 
    `@media (min-width: ${breakpoints[bp]})`,
  down: (bp: keyof typeof breakpoints) => 
    `@media (max-width: ${breakpoints[bp]})`,
};

// 使用
const ResponsiveCard = styled.div`
  padding: 16px;
  
  ${media.up('md')} {
    padding: 24px;
  }
  
  ${media.up('lg')} {
    display: flex;
    gap: 24px;
  }
`;
```

## 目录结构

```
styles/
├── theme/
│   ├── index.ts
│   ├── colors.ts
│   ├── spacing.ts
│   └── typography.ts
├── components/
│   ├── Button.tsx
│   ├── Card.tsx
│   └── Input.tsx
├── animations/
│   └── keyframes.ts
└── utils/
    ├── media.ts
    └── variants.ts
```
