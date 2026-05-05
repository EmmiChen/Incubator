# React Component Generator - React 组件生成器

专业的 React 组件快速生成工具，支持函数组件、类组件、HOC、Render Props 等多种模式，自动生成 TypeScript 类型、Props 接口和样式文件。

## 核心能力

- **多种组件类型**：函数组件、类组件、PureComponent、ForwardRef
- **TypeScript 支持**：自动生成完整的类型定义
- **样式方案**：CSS Modules、Styled Components、Tailwind CSS
- **最佳实践**：自动集成 PropTypes、DefaultProps、TypeScript interfaces
- **测试文件**：可选生成 Jest/React Testing Library 测试

## 使用方式

```
/react-component-generator [选项]

选项：
  --name         组件名称（必填）
  --type         组件类型：functional|class|pure|forwardRef|hoc
  --typescript   使用 TypeScript
  --style        样式方案：css|css-modules|styled|tailwind|none
  --with-test    生成测试文件
  --with-story   生成 Storybook 故事
  --dir          输出目录
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| name | string | 是 | - | 组件名称（PascalCase） |
| type | string | 否 | functional | 组件类型 |
| typescript | boolean | 否 | false | 是否使用 TypeScript |
| style | string | 否 | css-modules | 样式方案 |
| withTest | boolean | 否 | false | 生成测试文件 |
| withStory | boolean | 否 | false | 生成 Storybook 故事 |
| dir | string | 否 | ./components | 输出目录 |

## 组件类型

### 函数组件 (functional)
```tsx
import React from 'react';
import styles from './Button.module.css';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  onClick,
  disabled = false,
}) => {
  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
```

### ForwardRef 组件
```tsx
import React, { forwardRef } from 'react';

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, ...props }, ref) => {
    return (
      <div>
        <label>{label}</label>
        <input ref={ref} {...props} />
        {error && <span className="error">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
```

### 高阶组件 (HOC)
```tsx
import React from 'react';

export function withLoading<P>(
  WrappedComponent: React.ComponentType<P>
) {
  return function WithLoadingComponent({ isLoading, ...props }: P & { isLoading: boolean }) {
    if (isLoading) return <div>Loading...</div>;
    return <WrappedComponent {...props} />;
  };
}
```

## 样式方案示例

### CSS Modules
```css
/* Button.module.css */
.button {
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.primary {
  background: #007bff;
  color: white;
}

.secondary {
  background: #6c757d;
  color: white;
}
```

### Tailwind CSS
```tsx
export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary' }) => {
  const baseClasses = 'px-4 py-2 rounded font-medium transition';
  const variantClasses = variant === 'primary' 
    ? 'bg-blue-500 hover:bg-blue-600 text-white'
    : 'bg-gray-500 hover:bg-gray-600 text-white';
  
  return <button className={`${baseClasses} ${variantClasses}`}>{children}</button>;
};
```

## 最佳实践

1. **单一职责**：每个组件只做一件事
2. **Props 类型化**：始终使用 TypeScript 或 PropTypes
3. **组件组合**：优先使用组合而非继承
4. **性能优化**：使用 React.memo、useMemo、useCallback
5. **可访问性**：添加 ARIA 属性和键盘导航支持

## 目录结构

```
components/
├── Button/
│   ├── Button.tsx
│   ├── Button.module.css
│   ├── Button.test.tsx
│   └── index.ts
└── index.ts (barrel export)
```
