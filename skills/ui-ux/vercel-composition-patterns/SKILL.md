# Vercel 组合模式 (Vercel Composition Patterns)

## 用途说明
专注于 React 组合模式的最佳实践，涵盖复合组件、属性设计和状态共享。帮助构建灵活、可复用的组件系统，充分利用 React 19 的最新特性。

## 核心模式

### 1. 复合组件模式 (Compound Components)

#### 错误做法：巨型 Props 组件
```tsx
// ❌ 不推荐：数十个 props 的巨型组件
<Card 
  title="标题"
  description="描述"
  image="..." 
  imageAlt="..."
  badge="New"
  badgeColor="blue"
  footer={<Footer />}
  header={<Header />}
  onLike={() => {}}
  onShare={() => {}}
  // ... 更多 props
/>
```

#### 推荐做法：复合组件
```tsx
// ✅ 推荐：复合组件，职责分散
<Card>
  <Card.Image src="..." alt="..." />
  <Card.Body>
    <Card.Title>标题</Card.Title>
    <Card.Description>描述</Card.Description>
    <Card.Badge color="blue">New</Card.Badge>
  </Card.Body>
  <Card.Footer>
    <Card.Action icon="like" onClick={handleLike} />
    <Card.Action icon="share" onClick={handleShare} />
  </Card.Footer>
</Card>

// 实现方式
import React, { createContext, useContext, ReactNode } from 'react';

// 1. 创建上下文共享状态
interface CardContextType {
  variant: 'elevated' | 'outlined' | 'flat';
  size: 'sm' | 'md' | 'lg';
}

const CardContext = createContext<CardContextType>({ variant: 'elevated', size: 'md' });

// 2. 根组件提供上下文
function Card({ children, variant = 'elevated', size = 'md' }: 
  { children: ReactNode; variant?: string; size?: string }) {
  return (
    <CardContext.Provider value={{ variant, size } as CardContextType}>
      <div className={`card card--${variant} card--${size}`}>
        {children}
      </div>
    </CardContext.Provider>
  );
}

// 3. 子组件消费上下文
Card.Image = function CardImage({ src, alt }: { src: string; alt: string }) {
  const { variant } = useContext(CardContext);
  return (
    <div className={`card__image card__image--${variant}`}>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
};

Card.Title = function CardTitle({ children }: { children: ReactNode }) {
  return <h3 className="card__title">{children}</h3>;
};
```

### 2. Render Props 与 Slots 模式

```tsx
// ✅ 推荐: Slots 模式
interface PageLayoutProps {
  header?: ReactNode;
  sidebar?: ReactNode;
  main: ReactNode;
  footer?: ReactNode;
}

function PageLayout({ header, sidebar, main, footer }: PageLayoutProps) {
  return (
    <div className="page">
      {header && <header className="page__header">{header}</header>}
      <div className="page__body">
        {sidebar && <aside className="page__sidebar">{sidebar}</aside>}
        <main className="page__main">{main}</main>
      </div>
      {footer && <footer className="page__footer">{footer}</footer>}
    </div>
  );
}

// 使用
<PageLayout
  header={<Navbar />}
  sidebar={<SideNav />}
  main={<Dashboard />}
  footer={<Footer />}
/>
```

### 3. 自定义 Hook 模式

```tsx
// ✅ 推荐：将逻辑抽取为 Hook
function useCollapsible(initialOpen = false) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  
  const toggle = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);
  
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  
  return { isOpen, toggle, open, close };
}

// 使用
function CollapsiblePanel({ title, children }: { title: string; children: ReactNode }) {
  const { isOpen, toggle } = useCollapsible(false);
  
  return (
    <div className="panel">
      <button className="panel__trigger" onClick={toggle}>
        {title}
        <span className={`panel__arrow ${isOpen ? 'open' : ''}`}>▼</span>
      </button>
      <div className={`panel__content ${isOpen ? 'open' : ''}`}>
        {children}
      </div>
    </div>
  );
}
```

### 4. 多态组件

```tsx
// ✅ 推荐：多态组件 (Polymorphic Component)
type AsProp<C extends React.ElementType> = {
  as?: C;
};

type Props<C extends React.ElementType> = AsProp<C> & 
  React.ComponentPropsWithoutRef<C> & {
    children: ReactNode;
  };

function Box<C extends React.ElementType = 'div'>({ 
  as, 
  children, 
  className,
  ...props 
}: Props<C>) {
  const Component = as || 'div';
  return (
    <Component className={`box ${className || ''}`} {...props}>
      {children}
    </Component>
  );
}

// 使用
<Box as="section" className="hero">作为 section</Box>
<Box as="article" className="post">作为 article</Box>
<Box as="button" onClick={handleClick}>作为按钮</Box>
```

## 使用方法
```
使用 vercel-composition-patterns 技能，帮我设计一个可折叠、可扩展的卡片组件。
使用复合组件模式重构这个下拉选择器。
```

## 最佳实践
1. **复合组件**：当组件有多个逻辑子部件时，使用复合组件替代巨型 props
2. **Props 保持少**：单个组件 props 不超过 7 个
3. **共同状态用 Context**：子组件间共享状态用 Context，避免 prop drilling
4. **Hooks 抽离逻辑**：UI 和行为逻辑分离到自定义 Hook 中
5. **类型安全**：使用 TypeScript 严格约束组件 props
