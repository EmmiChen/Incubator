# CRUD Service Generator

## 用途说明

CRUD Service Generator 用于快速生成标准的数据访问服务层代码。它基于数据模型自动生成 Create、Read、Update、Delete 操作，并包含查询构建、分页、排序等常见功能。

## 使用方法

### 第一步：指定数据模型

```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  stock: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### 第二步：生成服务代码

使用 Skill 生成服务：

```
生成产品 CRUD 服务
模型: Product
需要软删除功能
需要分类关联查询
```

### 第三步：集成到项目

将生成的服务注入到控制器中使用。

## 参数说明

| 参数 | 类型 | 必填 | 说明 | 示例 |
|------|------|------|------|------|
| modelName | string | 是 | 模型名称 | Product |
| tableName | string | 否 | 数据库表名 | products |
| softDelete | boolean | 否 | 是否支持软删除 | true |
| relations | string[] | 否 | 关联模型 | ["category", "tags"] |
| orm | string | 否 | ORM 框架 | prisma |

## 代码示例

### Prisma Service

```typescript
// services/ProductService.ts
import { PrismaClient, Product } from '@prisma/client';

export class ProductService {
  private prisma = new PrismaClient();

  async findAll(params: {
    page?: number;
    limit?: number;
    categoryId?: string;
    isActive?: boolean;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }) {
    const {
      page = 1,
      limit = 20,
      categoryId,
      isActive = true,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = params;

    const where: any = {};
    
    if (categoryId) where.categoryId = categoryId;
    if (typeof isActive === 'boolean') where.isActive = isActive;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        include: {
          category: true,
          tags: true
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { [sortBy]: sortOrder }
      }),
      this.prisma.product.count({ where })
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async findById(id: string) {
    return this.prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        tags: true
      }
    });
  }

  async create(data: CreateProductDTO) {
    return this.prisma.product.create({
      data: {
        ...data,
        id: generateId()
      }
    });
  }

  async update(id: string, data: UpdateProductDTO) {
    return this.prisma.product.update({
      where: { id },
      data
    });
  }

  async delete(id: string) {
    // Soft delete
    return this.prisma.product.update({
      where: { id },
      data: { isActive: false }
    });
  }

  async hardDelete(id: string) {
    return this.prisma.product.delete({
      where: { id }
    });
  }
}
```

### TypeORM Service

```typescript
// services/ProductService.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/Product';
import { CreateProductDTO, UpdateProductDTO } from '../dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>
  ) {}

  async findAll(query: ProductQueryDTO) {
    const qb = this.productRepo
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .leftJoinAndSelect('product.tags', 'tags')
      .where('product.isActive = :isActive', { isActive: true });

    if (query.categoryId) {
      qb.andWhere('product.categoryId = :categoryId', { categoryId: query.categoryId });
    }

    if (query.search) {
      qb.andWhere(
        '(product.name LIKE :search OR product.description LIKE :search)',
        { search: `%${query.search}%` }
      );
    }

    qb.orderBy(`product.${query.sortBy || 'createdAt'}`, query.sortOrder || 'DESC');
    qb.skip((query.page - 1) * query.limit);
    qb.take(query.limit);

    const [data, total] = await qb.getManyAndCount();
    
    return {
      data,
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit)
    };
  }

  async findById(id: string) {
    return this.productRepo.findOne({
      where: { id },
      relations: ['category', 'tags']
    });
  }

  async create(dto: CreateProductDTO) {
    const product = this.productRepo.create(dto);
    return this.productRepo.save(product);
  }

  async update(id: string, dto: UpdateProductDTO) {
    await this.productRepo.update(id, dto);
    return this.findById(id);
  }

  async delete(id: string) {
    await this.productRepo.update(id, { isActive: false });
  }
}
```

## 最佳实践

1. **使用事务**：复杂操作使用数据库事务
2. **索引优化**：为常用查询字段添加索引
3. **软删除**：使用软删除保留数据
4. **关联预加载**：使用 eager loading 或 select 避免 N+1
5. **缓存层**：热点数据添加 Redis 缓存
6. **日志记录**：记录关键操作的审计日志
