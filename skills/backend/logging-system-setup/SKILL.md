# Logging System Setup

## 用途说明

Logging System Setup 提供企业级日志系统配置，支持结构化日志、多级别输出、多种输出目标、日志轮转和查询分析。

## 使用方法

### 第一步：初始化日志系统

```
配置日志系统
输出：文件 + Console
级别：info
格式：JSON
需要日志轮转
```

### 第二步：配置日志器

```typescript
const logger = createLogger({
  level: 'info',
  format: 'json',
  transports: [
    { type: 'console' },
    { type: 'file', path: './logs/app.log', rotate: true }
  ]
});
```

### 第三步：在应用中使用

```typescript
logger.info('Server started', { port: 3000 });
logger.error('Request failed', { error: err.message, path: req.path });
```

## 参数说明

| 参数 | 类型 | 必填 | 说明 | 示例 |
|------|------|------|------|------|
| level | string | 否 | 日志级别 | info |
| format | string | 否 | 输出格式 | json |
| transports | string[] | 是 | 输出目标 | ["console", "file"] |
| rotation | object | 否 | 轮转配置 | { maxSize: '100m' } |

## 代码示例

### Logger Implementation

```typescript
// logger/Logger.ts
import { format, transports, createLogger as winstonCreate } from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';

export interface LogEntry {
  timestamp: string;
  level: 'error' | 'warn' | 'info' | 'http' | 'debug';
  message: string;
  service?: string;
  requestId?: string;
  userId?: string;
  [key: string]: any;
}

export class Logger {
  private logger: any;

  constructor(private options: LoggerOptions) {
    const winstonFormat = this.options.format === 'json'
      ? format.combine(
          format.timestamp(),
          format.errors({ stack: true }),
          format.json()
        )
      : format.combine(
          format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
          format.colorize(),
          format.printf(({ timestamp, level, message, ...meta }) => {
            const metaStr = Object.keys(meta).length ? JSON.stringify(meta) : '';
            return `${timestamp} [${level}]: ${message} ${metaStr}`;
          })
        );

    const transportList = this.buildTransports();

    this.logger = winstonCreate({
      level: this.options.level || 'info',
      format: winstonFormat,
      defaultMeta: { service: this.options.service },
      transports: transportList,
      exitOnError: false
    });
  }

  private buildTransports() {
    const transports = [];

    if (this.options.transports?.includes('console') || !this.options.transports) {
      transports.push(new transports.Console());
    }

    if (this.options.transports?.includes('file')) {
      // General log
      transports.push(new DailyRotateFile({
        filename: 'logs/%DATE%.log',
        datePattern: 'YYYY-MM-DD',
        maxSize: this.options.rotation?.maxSize || '100m',
        maxFiles: this.options.rotation?.maxFiles || '14d',
        level: 'info'
      }));
    }

    if (this.options.transports?.includes('error')) {
      transports.push(new DailyRotateFile({
        filename: 'logs/%DATE%-error.log',
        datePattern: 'YYYY-MM-DD',
        maxSize: this.options.rotation?.maxSize || '100m',
        maxFiles: this.options.rotation?.maxFiles || '14d',
        level: 'error'
      }));
    }

    return transports;
  }

  error(message: string, meta?: object): void {
    this.logger.error(message, meta);
  }

  warn(message: string, meta?: object): void {
    this.logger.warn(message, meta);
  }

  info(message: string, meta?: object): void {
    this.logger.info(message, meta);
  }

  http(message: string, meta?: object): void {
    this.logger.http(message, meta);
  }

  debug(message: string, meta?: object): void {
    this.logger.debug(message, meta);
  }

  // Log with request context
  withContext(context: LogContext): ContextLogger {
    return new ContextLogger(this.logger, context);
  }
}

class ContextLogger {
  constructor(private logger: any, private context: LogContext) {}

  error(message: string, meta?: object): void {
    this.logger.error(message, { ...this.context, ...meta });
  }

  info(message: string, meta?: object): void {
    this.logger.info(message, { ...this.context, ...meta });
  }

  // ... other methods
}
```

### Request Logging Middleware

```typescript
// middleware/requestLogger.ts
import { Request, Response } from 'express';
import { Logger } from '../logger/Logger';

export function requestLogger(logger: Logger) {
  return (req: Request, res: Response, next: Function) => {
    const start = Date.now();
    const requestId = req.id || generateId();

    // Log incoming request
    logger.http('Incoming request', {
      requestId,
      method: req.method,
      path: req.path,
      query: req.query,
      ip: req.ip,
      userAgent: req.get('user-agent')
    });

    // Capture response
    const originalSend = res.send;
    res.send = function (body) {
      res.send = originalSend;
      return res.send(body);
    };

    res.on('finish', () => {
      const duration = Date.now() - start;
      
      logger.http('Request completed', {
        requestId,
        method: req.method,
        path: req.path,
        statusCode: res.statusCode,
        duration: `${duration}ms`,
        userId: req.user?.id
      });
    });

    next();
  };
}
```

### Structured Logging Examples

```typescript
// Structured log examples

// 1. API request logging
logger.info('API Request', {
  requestId: req.id,
  method: 'POST',
  path: '/api/users',
  statusCode: 201,
  duration: 45,
  userId: 'user-123'
});

// 2. Database query logging
logger.debug('Database query', {
  query: 'SELECT * FROM users WHERE id = $1',
  params: ['user-123'],
  duration: 12,
  rows: 1
});

// 3. Error logging with stack
logger.error('Unhandled error', {
  error: error.message,
  stack: error.stack,
  requestId: req.id,
  path: req.path,
  userId: req.user?.id
});

// 4. Business event logging
logger.info('User registered', {
  userId: 'user-456',
  email: 'user@example.com',
  method: 'email',
  ip: '192.168.1.1'
});

// 5. Performance warning
logger.warn('Slow query detected', {
  query: 'SELECT * FROM orders',
  duration: 2000,
  threshold: 1000
});

// 6. Security event
logger.warn('Failed login attempt', {
  email: 'admin@example.com',
  ip: '10.0.0.1',
  attempts: 3,
  locked: true
});
```

### ELK Stack Integration

```typescript
// logger/elasticsearch.ts
import { Client } from '@elastic/elasticsearch';

export class ElasticsearchTransport {
  private client: Client;

  constructor(private options: ESOptions) {
    this.client = new Client({
      node: options.node
    });
  }

  async log(entry: LogEntry): Promise<void> {
    await this.client.index({
      index: `logs-${this.getIndexName()}`,
      document: {
        ...entry,
        '@timestamp': entry.timestamp
      }
    });
  }

  private getIndexName(): string {
    const date = new Date().toISOString().split('T')[0];
    return `${this.options.indexPrefix}-${date}`;
  }

  // Create index template
  async createIndexTemplate(): Promise<void> {
    await this.client.indices.putIndexTemplate({
      name: `${this.options.indexPrefix}-template`,
      index_patterns: [`${this.options.indexPrefix}-*`],
      template: {
        settings: {
          number_of_shards: 1,
          number_of_replicas: 1
        },
        mappings: {
          properties: {
            timestamp: { type: 'date' },
            level: { type: 'keyword' },
            message: { type: 'text' },
            service: { type: 'keyword' },
            requestId: { type: 'keyword' },
            userId: { type: 'keyword' }
          }
        }
      }
    });
  }
}
```

### Configuration File

```typescript
// config/logger.ts
export const loggerConfig = {
  level: process.env.LOG_LEVEL || 'info',
  format: process.env.LOG_FORMAT || 'json',
  service: process.env.SERVICE_NAME || 'app',
  
  transports: process.env.LOG_TRANSPORTS?.split(',') || ['console'],
  
  rotation: {
    maxSize: process.env.LOG_MAX_SIZE || '100m',
    maxFiles: process.env.LOG_MAX_FILES || '14d'
  },

  // ELK configuration
  elasticsearch: {
    enabled: process.env.ELK_ENABLED === 'true',
    node: process.env.ELK_NODE,
    indexPrefix: process.env.ELK_INDEX_PREFIX || 'app-logs'
  },

  // Log levels per environment
  environments: {
    development: { level: 'debug', format: 'simple' },
    production: { level: 'info', format: 'json' },
    test: { level: 'error', format: 'simple' }
  }
};
```

## 最佳实践

1. **结构化日志**：使用 JSON 格式便于搜索和分析
2. **日志级别**：正确使用 DEBUG/INFO/WARN/ERROR
3. **敏感信息**：脱敏处理密码、Token 等敏感信息
4. **上下文**：添加 requestId、userId 等追踪信息
5. **性能考虑**：避免在热路径中记录过多日志
6. **轮转策略**：配置合理的日志轮转避免磁盘溢出
7. **集中存储**：生产环境使用 ELK/Loki 等集中日志
8. **采样**：高流量场景可使用日志采样
