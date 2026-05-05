# REST API Generator

## 用途说明

REST API Generator 是一个用于快速生成标准 RESTful API 的 Skill。它能根据数据模型自动生成完整的 CRUD API 端点，包括路由定义、控制器、服务层和响应格式。

## 使用方法

### 第一步：定义数据模型

```typescript
// models/user.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: Date;
  updatedAt: Date;
}
```

### 第二步：生成 API 结构

使用 Skill 生成 API：

```
生成用户管理 REST API，包含增删改查接口
模型: User
路由前缀: /api/v1/users
需要分页和过滤功能
```

### 第三步：验证生成的代码

检查生成的端点：
- `GET /api/v1/users` - 获取用户列表（支持分页）
- `GET /api/v1/users/:id` - 获取单个用户
- `POST /api/v1/users` - 创建用户
- `PUT /api/v1/users/:id` - 更新用户
- `DELETE /api/v1/users/:id` - 删除用户

## 参数说明

| 参数 | 类型 | 必填 | 说明 | 示例 |
|------|------|------|------|------|
| model | string | 是 | 数据模型名称 | User |
| routePrefix | string | 是 | 路由前缀 | /api/v1/users |
| pagination | boolean | 否 | 是否支持分页 | true |
| filtering | boolean | 否 | 是否支持过滤 | true |
| language | string | 否 | 目标语言 | typescript |

## 代码示例

### 路由定义 (Express.js)

```typescript
import { Router } from 'express';
import { UserController } from './controllers/UserController';
import { validateRequest } from '../middleware/validation';
import { authenticate } from '../middleware/auth';

const router = Router();
const userController = new UserController();

// GET /api/v1/users - List users with pagination
router.get(
  routePrefix,
  authenticate,
  userController.list.bind(userController)
);

// GET /api/v1/users/:id - Get single user
router.get(
  `${routePrefix}/:id`,
  authenticate,
  userController.get.bind(userController)
);

// POST /api/v1/users - Create user
router.post(
  routePrefix,
  authenticate,
  validateRequest(CreateUserSchema),
  userController.create.bind(userController)
);

// PUT /api/v1/users/:id - Update user
router.put(
  `${routePrefix}/:id`,
  authenticate,
  validateRequest(UpdateUserSchema),
  userController.update.bind(userController)
);

// DELETE /api/v1/users/:id - Delete user
router.delete(
  `${routePrefix}/:id`,
  authenticate,
  userController.delete.bind(userController)
);

export default router;
```

### 控制器实现

```typescript
export class UserController {
  constructor(private userService: UserService) {}

  async list(req: Request, res: Response) {
    const { page = 1, limit = 20, ...filters } = req.query;
    
    const result = await this.userService.findAll({
      page: Number(page),
      limit: Number(limit),
      filters
    });
    
    return res.json({
      success: true,
      data: result.data,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: Math.ceil(result.total / result.limit)
      }
    });
  }

  async get(req: Request, res: Response) {
    const user = await this.userService.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }
    
    return res.json({ success: true, data: user });
  }

  async create(req: Request, res: Response) {
    const user = await this.userService.create(req.body);
    return res.status(201).json({ success: true, data: user });
  }

  async update(req: Request, res: Response) {
    const user = await this.userService.update(req.params.id, req.body);
    return res.json({ success: true, data: user });
  }

  async delete(req: Request, res: Response) {
    await this.userService.delete(req.params.id);
    return res.status(204).send();
  }
}
```

## 最佳实践

1. **使用版本控制**：始终使用 `/api/v1/` 等版本前缀
2. **统一响应格式**：所有 API 返回一致的 JSON 结构
3. **分页处理**：列表接口必须支持分页
4. **错误处理**：使用统一的错误处理中间件
5. **输入验证**：所有输入必须经过验证
6. **认证授权**：敏感接口需要认证
7. **文档生成**：使用 Swagger/OpenAPI 记录 API

## 响应格式标准

```typescript
// Success Response
{
  "success": true,
  "data": { ... },
  "pagination"?: {
    "total": number,
    "page": number,
    "limit": number,
    "totalPages": number
  }
}

// Error Response
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message",
    "details"?: { ... }
  }
}
```
