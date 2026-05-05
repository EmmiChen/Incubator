# Middleware Builder

## 用途说明

Middleware Builder 提供常用中间件的快速生成模板，包括认证、验证、日志、CORS、错误处理等，帮助快速构建 Express/Koa/Fastify 中间件。

## 使用方法

### 第一步：选择中间件类型

```
生成以下中间件：
1. 请求日志记录器
2. CORS 配置
3. 错误处理器
4. 请求超时处理
```

### 第二步：自定义配置

根据项目需求调整中间件参数。

### 第三步：注册中间件

```typescript
// app.ts
import { createMiddleware } from './middleware';

app.use(createMiddleware.requestLogger());
app.use(createMiddleware.cors());
app.use(createMiddleware.errorHandler());
```

## 参数说明

| 参数 | 类型 | 必填 | 说明 | 示例 |
|------|------|------|------|------|
| type | string | 是 | 中间件类型 | cors |
| options | object | 否 | 配置选项 | { origin: '*' } |
| framework | string | 否 | 目标框架 | express |

## 代码示例

### Middleware Factory

```typescript
// middleware/factory.ts
import { Request, Response, NextFunction } from 'express';

export const createMiddleware = {
  // Request Logger
  requestLogger: (options: LoggerOptions = {}) => {
    const { skip = () => false, logger = console } = options;
    
    return (req: Request, res: Response, next: NextFunction) => {
      if (skip(req)) return next();
      
      const start = Date.now();
      
      res.on('finish', () => {
        const duration = Date.now() - start;
        logger.log({
          method: req.method,
          path: req.path,
          status: res.statusCode,
          duration: `${duration}ms`,
          ip: req.ip,
          userAgent: req.get('user-agent')
        });
      });
      
      next();
    };
  },

  // CORS
  cors: (options: CorsOptions = {}) => {
    const defaults: CorsOptions = {
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      exposedHeaders: ['X-Total-Count', 'X-Page-Count'],
      credentials: true,
      maxAge: 86400
    };
    
    return (req: Request, res: Response, next: NextFunction) => {
      const opts = { ...defaults, ...options };
      
      res.setHeader('Access-Control-Allow-Origin', opts.origin as string);
      res.setHeader('Access-Control-Allow-Methods', opts.methods?.join(', '));
      res.setHeader('Access-Control-Allow-Headers', opts.allowedHeaders?.join(', '));
      res.setHeader('Access-Control-Expose-Headers', opts.exposedHeaders?.join(', '));
      res.setHeader('Access-Control-Allow-Credentials', String(opts.credentials));
      res.setHeader('Access-Control-Max-Age', String(opts.maxAge));
      
      if (req.method === 'OPTIONS') {
        return res.status(204).end();
      }
      
      next();
    };
  },

  // Error Handler
  errorHandler: (options: ErrorHandlerOptions = {}) => {
    const { logger = console, showStack = false } = options;
    
    return (err: Error, req: Request, res: Response, next: NextFunction) => {
      const statusCode = (err as any).statusCode || 500;
      const message = statusCode < 500 ? err.message : 'Internal server error';
      
      logger.error({
        error: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method
      });
      
      res.status(statusCode).json({
        success: false,
        error: {
          code: (err as any).code || 'INTERNAL_ERROR',
          message,
          ...(showStack && { stack: err.stack })
        }
      });
    };
  },

  // Request Timeout
  timeout: (ms: number = 30000) => {
    return (req: Request, res: Response, next: NextFunction) => {
      const timeout = setTimeout(() => {
        if (!res.headersSent) {
          res.status(408).json({
            success: false,
            error: { code: 'REQUEST_TIMEOUT', message: 'Request timeout' }
          });
        }
      }, ms);
      
      res.on('finish', () => clearTimeout(timeout));
      res.on('close', () => clearTimeout(timeout));
      
      next();
    };
  },

  // Request ID
  requestId: () => {
    return (req: Request, res: Response, next: NextFunction) => {
      const id = req.get('X-Request-ID') || generateId();
      req.id = id as any;
      res.setHeader('X-Request-ID', id);
      next();
    };
  },

  // Body Parser
  bodyParser: (options: BodyParserOptions = {}) => {
    const json = require('body-parser').json;
    const urlencoded = require('body-parser').urlencoded;
    
    return [
      json(options.json || {}),
      urlencoded(options.urlencoded || { extended: true })
    ];
  },

  // Rate Limiter (custom implementation)
  rateLimit: (options: RateLimitOptions) => {
    const store = new Map();
    const { windowMs, max, message } = options;
    
    return (req: Request, res: Response, next: NextFunction) => {
      const key = req.ip!;
      const now = Date.now();
      const windowStart = now - windowMs;
      
      // Clean old entries
      const timestamps = store.get(key)?.filter(t => t > windowStart) || [];
      timestamps.push(now);
      store.set(key, timestamps);
      
      if (timestamps.length > max) {
        return res.status(429).json({
          success: false,
          error: { code: 'RATE_LIMITED', message }
        });
      }
      
      res.setHeader('X-RateLimit-Limit', String(max));
      res.setHeader('X-RateLimit-Remaining', String(max - timestamps.length));
      res.setHeader('X-RateLimit-Reset', String(Math.ceil((timestamps[0] + windowMs) / 1000)));
      
      next();
    };
  },

  // Compression
  compression: () => {
    const compress = require('compression')();
    return compress;
  }
};
```

### Typed Request/Response

```typescript
// types/middleware.ts
declare global {
  namespace Express {
    interface Request {
      id: string;
      user?: {
        id: string;
        email: string;
        role: string;
      };
      startTime?: number;
    }
  }
}

// Middleware options interfaces
interface LoggerOptions {
  skip?: (req: Request) => boolean;
  logger?: Console;
}

interface CorsOptions {
  origin?: string | string[] | RegExp;
  methods?: string[];
  allowedHeaders?: string[];
  exposedHeaders?: string[];
  credentials?: boolean;
  maxAge?: number;
}

interface ErrorHandlerOptions {
  logger?: Console;
  showStack?: boolean;
}

interface BodyParserOptions {
  json?: object;
  urlencoded?: object;
}

interface RateLimitOptions {
  windowMs: number;
  max: number;
  message: string;
}
```

### Usage Examples

```typescript
// Express application setup
import express from 'express';
import { createMiddleware } from './middleware';

const app = express();

// Global middleware
app.use(createMiddleware.requestId());
app.use(createMiddleware.requestLogger({
  skip: (req) => req.path === '/health'
}));
app.use(createMiddleware.cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true
}));
app.use(createMiddleware.timeout(30000));

// Body parsing
app.use(...createMiddleware.bodyParser());

// Routes
app.use('/api', routes);

// Error handling (must be last)
app.use(createMiddleware.errorHandler({
  showStack: process.env.NODE_ENV === 'development'
}));
```

## 最佳实践

1. **顺序重要**：中间件注册顺序影响执行流程
2. **错误处理最后**：错误处理中间件必须放在最后
3. **异步处理**：使用 try-catch 处理异步中间件
4. **性能考虑**：避免不必要的中间件
5. **安全配置**：CORS 生产环境不要使用 `*`
6. **日志脱敏**：敏感信息在日志中脱敏
7. **超时处理**：设置合理的请求超时时间
