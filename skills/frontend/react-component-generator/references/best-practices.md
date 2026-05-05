# React 组件最佳实践

## 组件设计原则

### 1. 单一职责原则 (SRP)
每个组件只负责一个功能区域，利于测试和维护。

```tsx
// ❌ 错误：多功能混杂
const UserDashboard = () => { /* 渲染 + 数据获取 + 业务逻辑 */ }

// ✅ 正确：职责分离
const UserDashboard = ({ user }) => (
  <div>
    <UserProfile user={user} />
    <UserStats stats={user.stats} />
    <UserActivity activity={user.activity} />
  </div>
);
```

### 2. 组合优于继承
使用 props.children 和组合模式实现复用。

```tsx
// 使用组合实现布局组件
const Card = ({ children, className }) => (
  <div className={`card ${className}`}>
    <CardHeader>{children.header}</CardHeader>
    <CardBody>{children.body}</CardBody>
    <CardFooter>{children.footer}</CardFooter>
  </div>
);

// 使用
<Card>
  {{ 
    header: <h2>Title</h2>,
    body: <p>Content</p>,
    footer: <Button>Action</Button>
  }}
</Card>
```

### 3. Props 规范化
- 使用 TypeScript interfaces 或 PropTypes
- 提供合理的默认值
- 使用解构赋值提取 props

```tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  children,
  className = '',
}) => {
  const classes = `btn btn-${variant} btn-${size} ${className}`;
  return (
    <button className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
};
```

## 性能优化

### 1. React.memo 避免不必要的重渲染
```tsx
const MemoizedComponent = React.memo(({ data }) => {
  return <div>{data.map(item => <Item key={item.id} {...item} />)}</div>;
});
```

### 2. useMemo 缓存计算结果
```tsx
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);
```

### 3. useCallback 缓存回调函数
```tsx
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);
```

## 可访问性 (A11y)

1. **语义化 HTML**：使用 button 而非 div
2. **ARIA 属性**：aria-label, aria-expanded, aria-hidden
3. **键盘导航**：tabIndex, onKeyDown 处理
4. **焦点管理**：模态框打开时锁定焦点

```tsx
<button
  aria-label="关闭弹窗"
  aria-expanded={isOpen}
  onClick={onClose}
  onKeyDown={(e) => e.key === 'Escape' && onClose()}
>
  ✕
</button>
```

## 错误处理

1. 使用 ErrorBoundary 捕获组件错误
2. 提供降级 UI
3. 记录错误日志

```tsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, info) {
    logError(error, info);
  }
  
  render() {
    if (this.state.hasError) {
      return <FallbackUI onRetry={this.resetError} />;
    }
    return this.props.children;
  }
}
```
