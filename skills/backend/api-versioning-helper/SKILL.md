# API Versioning Helper

## 用途说明

API Versioning Helper 提供 API 版本管理的完整解决方案，支持多种版本策略（URL路径、Header、Query参数），平滑的版本过渡和废弃策略。

## 使用方法

### 第一步：选择版本策略

```
API 版本管理
策略：URL路径版本
当前版本：v1
目标版本：v2
```

### 第二步：配置版本路由

```typescript
const versioning = new APIVersioning({
  strategy: 'path',
  defaultVersion: 'v1',
  versions: ['v1', 'v2'],
  deprecatedVersions: ['v0']
});
```

### 第三步：注册版本路由

```typescript
app.use('/api', versioning.middleware());
routes.v1(app);
routes.v2(app);
```

## 参数说明

| 参数 | 类型 | 必填 | 说明 | 示例 |
|------|------|------|------|------|
| strategy | string | 是 | 版本策略 | path |
| defaultVersion | string | 是 | 默认版本 | v1 |
| versions | string[] | 是 | 可用版本 | ["v1", "v2"] |
| deprecatedVersions | string[] | 否 | 废弃版本 | ["v0"] |

## 代码示例

### Versioning Core

```typescript
// versioning/Core.ts
export type VersionStrategy = 'path' | 'header' | 'query' | 'media-type';

interface VersionConfig {
  strategy: VersionStrategy;
  defaultVersion: string;
  versions: string[];
  deprecatedVersions?: string[];
  headerName?: string;
  queryParam?: string;
}

export class APIVersioning {
  constructor(private config: VersionConfig) {}

  // Extract version from request based on strategy
  extractVersion(req: Request): string {
    switch (this.config.strategy) {
      case 'path':
        return this.extractPathVersion(req.path);
      case 'header':
        return this.extractHeaderVersion(req);
      case 'query':
        return this.extractQueryVersion(req);
      case 'media-type':
        return this.extractMediaTypeVersion(req);
    }
  }

  private extractPathVersion(path: string): string {
    const match = path.match(/^\/api\/([a-z0-9]+)/i);
    return match ? match[1].toLowerCase() : this.config.defaultVersion;
  }

  private extractHeaderVersion(req: Request): string {
    const header = this.config.headerName || 'API-Version';
    const version = req.get(header);
    return this.validateVersion(version) || this.config.defaultVersion;
  }

  private extractQueryVersion(req: Request): string {
    const param = this.config.queryParam || 'version';
    const version = req.query[param] as string;
    return this.validateVersion(version) || this.config.defaultVersion;
  }

  private extractMediaTypeVersion(req: Request): string {
    const accept = req.get('Accept') || '';
    const match = accept.match(/application\/vnd\.api\.([a-z0-9]+)\+json/);
    return match ? match[1] : this.config.defaultVersion;
  }

  private validateVersion(version: string | undefined): string | null {
    if (!version) return null;
    const normalized = version.toLowerCase();
    return this.config.versions.includes(normalized) ? normalized : null;
  }

  // Generate middleware
  middleware() {
    return (req: Request, res: Response, next: NextFunction) => {
      const version = this.extractVersion(req);
      const isDeprecated = this.config.deprecatedVersions?.includes(version);

      // Attach version info to request
      req.apiVersion = {
        version,
        isDeprecated,
        isLatest: version === this.getLatestVersion()
      };

      // Add deprecation header for old versions
      if (isDeprecated) {
        res.setHeader('Deprecation', 'true');
        res.setHeader('Sunset', this.getSunsetDate(version));
        res.setHeader('Link', `<${this.getMigrationGuide(version)}>; rel="deprecation"`);
      }

      // Add API version header
      res.setHeader('API-Version', version);

      next();
    };
  }

  private getLatestVersion(): string {
    return this.config.versions[this.config.versions.length - 1];
  }

  private getSunsetDate(version: string): string {
    // Return sunset date for deprecated version
    const sunsetDates: Record<string, string> = {
      v0: '2024-12-31',
      v1: '2025-06-30'
    };
    return sunsetDates[version] || new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();
  }

  private getMigrationGuide(version: string): string {
    return `/docs/migration/${version}-to-${this.getLatestVersion()}`;
  }
}

// Extend Express Request
declare global {
  namespace Express {
    interface Request {
      apiVersion?: {
        version: string;
        isDeprecated: boolean;
        isLatest: boolean;
      };
    }
  }
}
```

### Versioned Router

```typescript
// versioning/VersionedRouter.ts
export class VersionedRouter {
  private routes: Map<string, Router> = new Map();

  constructor(private versioning: APIVersioning) {}

  register(version: string, router: Router): void {
    this.routes.set(version, router);
  }

  getRouter(version: string): Router | undefined {
    return this.routes.get(version);
  }

  getMiddleware() {
    return (req: Request, res: Response, next: NextFunction) => {
      const version = req.apiVersion?.version || this.versioning['config'].defaultVersion;
      const router = this.routes.get(version);

      if (!router) {
        return res.status(404).json({
          success: false,
          error: { code: 'VERSION_NOT_FOUND', message: `API version ${version} not found` }
        });
      }

      // Strip version from path for internal routing
      if (this.versioning['config'].strategy === 'path') {
        req.url = req.url.replace(/^\/api\/[a-z0-9]+/i, '/api');
      }

      router(req, res, next);
    };
  }
}
```

### Usage Examples

```typescript
// app.ts
import express from 'express';
import { APIVersioning, VersionedRouter } from './versioning';

const app = express();

// Initialize versioning
const versioning = new APIVersioning({
  strategy: 'path',
  defaultVersion: 'v1',
  versions: ['v1', 'v2', 'v3'],
  deprecatedVersions: ['v1']
});

// Create versioned router
const versionedRouter = new VersionedRouter(versioning);

// Register v1 routes
versionedRouter.register('v1', createV1Routes());

// Register v2 routes (breaking changes)
versionedRouter.register('v2', createV2Routes());

// Register v3 routes (latest)
versionedRouter.register('v3', createV3Routes());

// Apply versioning middleware
app.use(versioning.middleware());

// Apply versioned routes
app.use('/api', versionedRouter.getMiddleware());

// Deprecation notice endpoint
app.get('/api/deprecation-info', (req, res) => {
  res.json({
    currentVersion: req.apiVersion?.version,
    deprecatedVersions: versioning['config'].deprecatedVersions,
    sunsetDates: {
      v1: '2025-06-30',
      v2: '2026-12-31'
    },
    migrationGuides: {
      fromV1: '/docs/migration/v1-to-v3',
      fromV2: '/docs/migration/v2-to-v3'
    }
  });
});
```

### Version-Specific Controllers

```typescript
// controllers/v1/UserController.ts
export class UserControllerV1 {
  // V1: Returns user with all fields
  async list(req: Request, res: Response) {
    const users = await this.userService.findAll();
    
    return res.json({
      success: true,
      data: users.map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        createdAt: u.createdAt
      }))
    });
  }
}

// controllers/v2/UserController.ts
export class UserControllerV2 {
  // V2: Adds pagination, filtering, removed some fields
  async list(req: Request, res: Response) {
    const { page = 1, limit = 20, status } = req.query;
    
    const result = await this.userService.findAll({
      page: Number(page),
      limit: Number(limit),
      status
    });
    
    return res.json({
      success: true,
      data: result.data.map(u => ({
        id: u.id,
        name: u.name,
        status: u.status,
        profile: u.profile
      })),
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit
      }
    });
  }
}

// controllers/v3/UserController.ts
export class UserControllerV3 {
  // V3: GraphQL-like response structure, cursor pagination
  async list(req: Request, res: Response) {
    const { first = 20, after } = req.query;
    
    const result = await this.userService.findAllCursor({
      first: Number(first),
      after: after as string
    });
    
    return res.json({
      success: true,
      data: {
        edges: result.edges.map(e => ({
          node: e.node,
          cursor: e.cursor
        })),
        pageInfo: {
          hasNextPage: result.hasNextPage,
          endCursor: result.endCursor
        }
      }
    });
  }
}
```

### Deprecation Response Format

```typescript
// Deprecation response middleware
export function deprecationResponse() {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.apiVersion?.isDeprecated) {
      // Add common deprecation headers
      res.setHeader('Deprecation', 'true');
      
      // Custom header showing alternatives
      res.setHeader('X-Deprecated-Version', req.apiVersion.version);
      res.setHeader('X-Supported-Versions', 'v2, v3');
      
      // Warning header (RFC 7234)
      res.setHeader('Warning', 
        `299 - "This API version is deprecated. Please migrate to v3."`
      );
    }
    next();
  };
}
```

## 最佳实践

1. **版本策略一致**：选择一个策略并在全 API 中保持一致
2. **语义化版本**：使用语义化版本号 (v1, v2, v3)
3. **废弃公告**：提前公告废弃版本并给出迁移指南
4. **长期支持**：明确 LTS 版本和支持期限
5. **版本协商**：支持通过 Header 或 Accept 协商版本
6. **平滑过渡**：避免破坏性变更，分阶段迁移
7. **文档完整**：每个版本都有完整的 API 文档
8. **监控版本使用**：追踪各版本的使用情况以便决策
