# Error Handling Pattern

## 用途说明

Error Handling Pattern 提供统一的错误处理系统，包括自定义错误类、错误中间件、统一响应格式和错误日志记录。

## 使用方法

### 第一步：定义错误类

```
创建错误处理系统
需要自定义错误类型
需要错误日志记录
需要错误监控集成
```

### 第二步：创建错误类

```typescript
class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number = 500,
    public details?: object
  ) {
    super(message);
    this.name = 'AppError';
  }
}
```

### 第三步：使用错误中间件

```typescript
app.use(errorMiddleware);
```

## 参数说明

| 参数 | 类型 | 必填 | 说明 | 示例 |
|------|------|------|------|------|
| includeStack | boolean | 否 | 开发环境显示堆栈 | true |
| logErrors | boolean | 否 | 记录错误日志 | true |
| notifySentry | boolean | 否 | 集成 Sentry | false |

## 代码示例

### Custom Error Classes

```typescript
// errors/AppError.ts
export class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number = 500,
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }

  toJSON() {
    return {
      success: false,
      error: {
        code: this.code,
        message: this.message,
        details: this.details
      }
    };
  }
}

// Validation Error
export class ValidationError extends AppError {
  constructor(details: Record<string, any[]>) {
    super('VALIDATION_ERROR', 'Validation failed', 400, details);
  }
}

// Not Found Error
export class NotFoundError extends AppError {
  constructor(resource: string, identifier?: string) {
    const message = identifier 
      ? `${resource} with ID '${identifier}' not found`
      : `${resource} not found`;
    super('NOT_FOUND', message, 404);
  }
}

// Unauthorized Error
export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super('UNAUTHORIZED', message, 401);
  }
}

// Forbidden Error
export class ForbiddenError extends AppError {
  constructor(message = 'Access denied') {
    super('FORBIDDEN', message, 403);
  }
}

// Conflict Error
export class ConflictError extends AppError {
  constructor(message: string, resourceId?: string) {
    super('CONFLICT', message, 409, resourceId ? { resourceId } : undefined);
  }
}

// Rate Limit Error
export class RateLimitError extends AppError {
  constructor(retryAfter?: number) {
    super('RATE_LIMITED', 'Too many requests', 429, { retryAfter });
  }
}

// Service Unavailable Error
export class ServiceUnavailableError extends AppError {
  constructor(service: string) {
    super('SERVICE_UNAVAILABLE', `${service} is temporarily unavailable`, 503);
  }
}
```

### Error Middleware

```typescript
// middleware/errorHandler.ts
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';
import { Logger } from '../logger/Logger';
import Sentry from '@sentry/node';

interface ErrorHandlerOptions {
  logger?: Logger;
  showStack?: boolean;
  notifySentry?: boolean;
  onError?: (error: Error, req: Request) => void;
}

export function errorHandler(options: ErrorHandlerOptions = {}) {
  const {
    logger,
    showStack = process.env.NODE_ENV === 'development',
    notifySentry = process.env.NODE_ENV === 'production',
    onError
  } = options;

  return (err: Error, req: Request, res: Response, next: NextFunction) => {
    // Log error
    if (logger) {
      logger.error('Request error', {
        error: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method,
        requestId: req.id,
        userId: req.user?.id,
        body: req.body,
        query: req.query
      });
    }

    // Notify Sentry
    if (notifySentry && !(err instanceof AppError && err.statusCode < 500)) {
      Sentry.captureException(err, {
        extra: {
          path: req.path,
          method: req.method,
          requestId: req.id
        }
      });
    }

    // Custom error handler
    if (onError) {
      onError(err, req);
    }

    // Handle AppError
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({
        success: false,
        error: {
          code: err.code,
          message: err.message,
          details: err.details,
          ...(showStack && { stack: err.stack })
        }
      });
    }

    // Handle validation errors (e.g., from Joi/Zod)
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: err.message,
          details: (err as any).details
        }
      });
    }

    // Handle syntax errors (invalid JSON)
    if (err instanceof SyntaxError && 'body' in err) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_JSON',
          message: 'Invalid JSON in request body'
        }
      });
    }

    // Default error response
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: showStack ? err.message : 'Internal server error',
        ...(showStack && { stack: err.stack })
      }
    });
  };
}
```

### Async Handler Wrapper

```typescript
// utils/asyncHandler.ts
import { Request, Handler, RequestHandler } from 'express';

type AsyncRequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<any>;

export function asyncHandler(fn: AsyncRequestHandler): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

// Usage
router.post('/users', asyncHandler(async (req, res) => {
  const user = await userService.create(req.body);
  res.status(201).json({ success: true, data: user });
}));
```

### Error Response Format

```typescript
// Standard error response
interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
    requestId?: string;
  };
}

// Example responses

// 400 Bad Request
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": {
      "email": ["Invalid email format"],
      "password": ["Must be at least 8 characters"]
    }
  }
}

// 401 Unauthorized
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid or expired token"
  }
}

// 403 Forbidden
{
  "success": false,
  "error": {
    "code": "FORBIDDEN",
    "message": "You don't have permission to access this resource"
  }
}

// 404 Not Found
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "User with ID '123' not found"
  }
}

// 500 Internal Error
{
  "success": false,
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "An unexpected error occurred"
  }
}
```

### Domain-Specific Errors

```typescript
// errors/DomainErrors.ts

// Database errors
export class DatabaseError extends AppError {
  constructor(operation: string, originalError?: Error) {
    super(
      'DATABASE_ERROR',
      `Database operation '${operation}' failed`,
      500,
      { originalError: originalError?.message }
    );
  }
}

// Authentication errors
export class InvalidCredentialsError extends AppError {
  constructor() {
    super('INVALID_CREDENTIALS', 'Invalid email or password', 401);
  }
}

export class TokenExpiredError extends AppError {
  constructor() {
    super('TOKEN_EXPIRED', 'Authentication token has expired', 401);
  }
}

// Authorization errors
export class InsufficientPermissionsError extends AppError {
  constructor(required: string[]) {
    super(
      'INSUFFICIENT_PERMISSIONS',
      'You do not have required permissions',
      403,
      { required }
    );
  }
}

// Business logic errors
export class BusinessRuleViolationError extends AppError {
  constructor(rule: string, message: string) {
    super('BUSINESS_RULE_VIOLATION', message, 422, { rule });
  }
}

// External service errors
export class ExternalServiceError extends AppError {
  constructor(service: string, originalError?: Error) {
    super(
      'EXTERNAL_SERVICE_ERROR',
      `External service '${service}' is unavailable`,
      502,
      { service, originalError: originalError?.message }
    );
  }
}
```

### Error Logging Strategy

```typescript
// errors/ErrorLogger.ts
export class ErrorLogger {
  constructor(private logger: Logger) {}

  log(error: Error, context: ErrorContext) {
    const errorInfo = {
      message: error.message,
      stack: error.stack,
      code: (error as AppError).code,
      statusCode: (error as AppError).statusCode,
      ...context
    };

    // Determine log level based on error type
    if (error instanceof AppError) {
      if (error.statusCode >= 500) {
        this.logger.error('Server error', errorInfo);
      } else if (error.statusCode >= 400) {
        this.logger.warn('Client error', errorInfo);
      } else {
        this.logger.info('Application error', errorInfo);
      }
    } else {
      // Unknown error - always log as error
      this.logger.error('Unexpected error', errorInfo);
    }

    // Send to error tracking service
    this.sendToTracking(error, context);
  }

  private sendToTracking(error: Error, context: ErrorContext) {
    // Sentry
    if (process.env.SENTRY_DSN) {
      Sentry.captureException(error, { extra: context });
    }

    // Custom error tracking
    if (process.env.ERROR_TRACKING_URL) {
      this.sendToCustomService(error, context);
    }
  }

  private async sendToCustomService(error: Error, context: ErrorContext) {
    // Implement custom error tracking
  }
}

// Error context for logging
interface ErrorContext {
  requestId?: string;
  userId?: string;
  path?: string;
  method?: string;
  ip?: string;
  userAgent?: string;
  [key: string]: any;
}
```

### Global Error Handler Setup

```typescript
// app.ts
import express from 'express';
import { errorHandler } from './middleware/errorHandler';
import { notFoundHandler } from './middleware/notFoundHandler';
import { Logger } from './logger/Logger';

const app = express();

// Create logger
const logger = new Logger({
  level: 'info',
  service: 'my-app'
});

// 404 handler
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler({
  logger,
  showStack: process.env.NODE_ENV === 'development',
  notifySentry: true,
  onError: (error, req) => {
    // Custom error handling logic
    if (error instanceof AppError && error.statusCode >= 500) {
      // Send alert
      sendAlert(error);
    }
  }
}));
```

## 最佳实践

1. **使用自定义错误**：创建业务相关的错误类
2. **统一错误格式**：所有错误返回一致的 JSON 结构
3. **分离关注点**：不要在业务逻辑中直接处理 HTTP 响应
4. **异步错误处理**：使用 asyncHandler 包装异步函数
5. **日志分级**：根据错误类型使用不同日志级别
6. **敏感信息**：生产环境不暴露内部错误细节
7. **错误监控**：集成 Sentry 等错误监控服务
8. **错误恢复**：某些错误后进行降级处理
