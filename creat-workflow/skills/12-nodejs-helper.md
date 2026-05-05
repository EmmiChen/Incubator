# Node.js开发助手

> Agent: backend-agent

## 功能描述

生成 Node.js 后端代码，支持 Express、NestJS、Koa 框架，包含路由、中间件、数据库操作。

## 使用场景

- 开发 RESTful API
- 实现业务逻辑
- 集成数据库和缓存

## 使用方法

```markdown
使用 Node.js开发助手 生成以下接口：

功能描述：[接口功能]
框架：[Express/NestJS/Koa]
数据库：[MySQL/PostgreSQL/MongoDB]

请生成：
1. 路由处理函数
2. 中间件（如需要）
3. 数据库操作
4. 错误处理
5. 单元测试
```

## 输出模板

### Express 示例
```javascript
const express = require('express');
const router = express.Router();
const { query, validationResult } = require('express-validator');

// 验证中间件
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

// 获取列表
router.get('/items', [
  query('page').optional().isInt({ min: 1 }),
  query('pageSize').optional().isInt({ min: 1, max: 100 }),
  validate
], async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 20;
    
    const { data, total } = await itemService.findAll({ page, pageSize });
    
    res.json({
      success: true,
      data: {
        items: data,
        pagination: { page, pageSize, total }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 创建资源
router.post('/items', async (req, res) => {
  try {
    const item = await itemService.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

module.exports = router;
```

### NestJS 示例
```typescript
@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  async findAll(@Query() query: PaginationDto) {
    return this.itemsService.findAll(query);
  }

  @Post()
  async create(@Body() createItemDto: CreateItemDto) {
    return this.itemsService.create(createItemDto);
  }
}
```

## 最佳实践

- 使用中间件处理通用逻辑
- 参数验证使用 express-validator
- 错误统一处理
- 日志记录请求

## 相关 Skills

- Python开发助手
- SQL查询优化器
- API文档生成器
