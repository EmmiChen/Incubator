# Error Boundary Creator - 错误边界创建

专业的 React 错误边界组件生成工具，支持组件错误捕获、降级 UI、日志上报、错误恢复、重试机制，帮助构建健壮的前端应用。

## 核心能力

- **错误捕获**：捕获子组件渲染错误
- **降级 UI**：自定义错误展示组件
- **日志上报**：错误信息自动上报
- **重试机制**：支持错误恢复操作
- **边界嵌套**：多层级错误边界
- **TypeScript 支持**：完整类型定义

## 使用方式

```
/error-boundary-creator [选项]

选项：
  --framework    框架：react|next
  --boundary-name   边界名称
  --with-logging    启用日志上报
  --with-retry      启用重试机制
  --fallback        降级 UI 类型
  --typescript      使用 TypeScript
  --dir             输出目录
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| framework | string | 是 | react | 目标框架 |
| boundaryName | string | 否 | ErrorBoundary | 边界名称 |
| withLogging | boolean | 否 | true | 启用日志上报 |
| withRetry | boolean | 否 | true | 启用重试机制 |
| fallback | FallbackType | 否 | default | 降级 UI 类型 |
| typescript | boolean | 否 | true | 使用 TypeScript |
| dir | string | 否 | ./components | 输出目录 |

## 基础错误边界 (Class Component)

```tsx
// ErrorBoundary.tsx
import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // 日志上报
    console.error('Error caught by boundary:', error, errorInfo);
    this.props.onError?.(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return <DefaultErrorFallback error={this.state.error} />;
    }

    return this.props.children;
  }
}
```

## 带重试功能的错误边界

```tsx
// RetryErrorBoundary.tsx
import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onRetry?: () => Promise<void>;
  maxRetries?: number;
}

interface State {
  hasError: boolean;
  error: Error | null;
  retryCount: number;
}

export class RetryErrorBoundary extends Component<Props, State> {
  static defaultProps = {
    maxRetries: 3,
  };

  state: State = { hasError: false, error: null, retryCount: 0 };

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  handleRetry = async () => {
    const { maxRetries, onRetry } = this.props;
    const { retryCount } = this.state;

    if (retryCount >= maxRetries!) {
      return;
    }

    this.setState({ hasError: false, retryCount: retryCount + 1 });
    
    if (onRetry) {
      try {
        await onRetry();
      } catch (error) {
        // 错误边界自己处理错误
      }
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const { retryCount, error } = this.state;
      const { maxRetries } = this.props;

      return (
        <ErrorFallback
          error={error}
          onRetry={this.handleRetry}
          retryCount={retryCount}
          maxRetries={maxRetries}
          canRetry={retryCount < maxRetries!}
        />
      );
    }

    return this.props.children;
  }
}
```

## 函数式组件 + Hook

```tsx
// useErrorHandler.ts
import { useState, useCallback, ReactNode } from 'react';

interface UseErrorHandlerOptions {
  onError?: (error: Error) => void;
  fallback?: ReactNode;
}

export function useErrorHandler(options: UseErrorHandlerOptions = {}) {
  const [error, setError] = useState<Error | null>(null);

  const handleError = useCallback((err: Error | unknown) => {
    const error = err instanceof Error ? err : new Error(String(err));
    setError(error);
    options.onError?.(error);
    console.error('Error caught:', error);
  }, [options.onError]);

  const resetError = useCallback(() => {
    setError(null);
  }, []);

  const ErrorBoundary = useCallback(({ children }: { children: ReactNode }) => {
    if (error) {
      return options.fallback ?? <DefaultErrorFallback error={error} />;
    }
    return children;
  }, [error, options.fallback]);

  return { handleError, resetError, ErrorBoundary, error };
}

// 使用
function MyComponent() {
  const { handleError, resetError, ErrorBoundary } = useErrorHandler({
    onError: (err) => errorLogger.log(err),
    fallback: <CustomErrorUI />,
  });

  const fetchData = async () => {
    try {
      const data = await api.getData();
      // ...
    } catch (err) {
      handleError(err);
    }
  };

  return (
    <ErrorBoundary>
      <div>
        {/* 组件内容 */}
      </div>
    </ErrorBoundary>
  );
}
```

## 降级 UI 组件

```tsx
// Fallback Components
import { Button } from './Button';

// 默认降级 UI
function DefaultErrorFallback({ error }: { error: Error | null }) {
  return (
    <div className="error-fallback" role="alert">
      <div className="error-icon">⚠️</div>
      <h2>Something went wrong</h2>
      <p>{error?.message || 'An unexpected error occurred'}</p>
      <Button onClick={() => window.location.reload()}>
        Reload Page
      </Button>
    </div>
  );
}

// 卡片降级 UI
function CardErrorFallback({ error, onRetry }: ErrorFallbackProps) {
  return (
    <div className="card-error">
      <div className="card-body">
        <h3>Failed to load</h3>
        <p>{error?.message}</p>
        <div className="actions">
          <button onClick={onRetry}>Try Again</button>
        </div>
      </div>
    </div>
  );
}

// 最小化降级 UI
function MinimalErrorFallback({ error }: { error: Error | null }) {
  return (
    <div className="error-minimal">
      <span>⚠️ {error?.message || 'Error'}</span>
    </div>
  );
}
```

## 日志上报

```tsx
// errorLogger.ts
interface ErrorLog {
  message: string;
  stack?: string;
  componentStack?: string;
  timestamp: number;
  userId?: string;
  url: string;
  browserInfo: {
    userAgent: string;
    platform: string;
    language: string;
  };
}

class ErrorLogger {
  private endpoint: string;

  constructor(endpoint: string = '/api/errors') {
    this.endpoint = endpoint;
  }

  async log(error: Error, errorInfo?: React.ErrorInfo) {
    const log: ErrorLog = {
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo?.componentStack,
      timestamp: Date.now(),
      url: window.location.href,
      browserInfo: {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
      },
    };

    try {
      await fetch(this.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(log),
      });
    } catch (e) {
      // Fallback to console
      console.error('Failed to report error:', e);
    }
  }
}

export const errorLogger = new ErrorLogger();
```

## Next.js 错误边界

```tsx
// app/error.tsx (Next.js 13+ App Router)
'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // 上报到错误监控
    errorLogger.log(error);
  }, [error]);

  return (
    <div className="error-container">
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <button onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}
```

## 目录结构

```
components/
├── ErrorBoundary/
│   ├── ErrorBoundary.tsx
│   ├── RetryErrorBoundary.tsx
│   ├── Fallback.tsx
│   └── index.ts
└── utils/
    └── errorLogger.ts
```

## 使用示例

```tsx
// 全局使用
function App() {
  return (
    <ErrorBoundary fallback={<GlobalErrorFallback />}>
      <Router />
    </ErrorBoundary>
  );
}

// 局部使用
function Dashboard() {
  return (
    <div>
      <Stats />
      <RetryErrorBoundary fallback={<ChartErrorFallback />}>
        <Chart data={data} />
      </RetryErrorBoundary>
    </div>
  );
}
```
