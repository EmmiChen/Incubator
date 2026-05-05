# Python开发助手

> Agent: backend-agent

## 功能描述

生成 Python 后端代码，支持 FastAPI、Django、Flask 框架。

## 使用场景

- 开发 Python REST API
- 实现数据处理逻辑
- 集成机器学习模型

## 使用方法

```markdown
使用 Python开发助手 生成以下接口：

功能描述：[接口功能]
框架：[FastAPI/Django/Flask]
数据库：[PostgreSQL/MongoDB/Redis]

请生成：
1. API 端点
2. Pydantic 模型
3. 数据库操作
4. 错误处理
5. 测试用例
```

## 输出模板

### FastAPI 示例
```python
from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

app = FastAPI()

# Pydantic 模型
class ItemCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = None

class Item(BaseModel):
    id: int
    name: str
    description: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True

# API 端点
@app.post("/api/v1/items", response_model=Item, status_code=201)
async def create_item(item: ItemCreate):
    db_item = await item_service.create(item)
    return db_item

@app.get("/api/v1/items", response_model=list[Item])
async def list_items(page: int = 1, page_size: int = 20):
    items = await item_service.find_all(page=page, page_size=page_size)
    return items

@app.get("/api/v1/items/{item_id}", response_model=Item)
async def get_item(item_id: int):
    item = await item_service.find_one(item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item
```

### 错误处理
```python
@app.exception_handler(ItemNotFoundError)
async def item_not_found_handler(request, exc):
    return JSONResponse(
        status_code=404,
        content={"detail": str(exc)}
    )
```

## 最佳实践

- 使用 Pydantic 进行数据验证
- 类型注解完整
- 异步操作使用 async/await
- 错误处理统一

## 相关 Skills

- Node.js开发助手
- SQL查询优化器
- API文档生成器
