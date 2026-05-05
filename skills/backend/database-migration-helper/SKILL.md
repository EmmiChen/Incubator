# Database Migration Helper

## 用途说明

Database Migration Helper 提供数据库迁移的完整工作流支持，包括迁移文件生成、版本管理、回滚机制、数据种子生成等。

## 使用方法

### 第一步：初始化迁移环境

```
初始化数据库迁移
ORM: Prisma
迁移目录: ./migrations
```

### 第二步：创建迁移

```bash
# Prisma
npx prisma migrate dev --name add_user_profile

# TypeORM
typeorm migration:generate -n AddUserProfile

# Sequelize
sequelize migration:generate --name add-user-profile
```

### 第三步：验证和应用迁移

```bash
# 开发环境
npx prisma migrate dev

# 生产环境
npx prisma migrate deploy
```

## 参数说明

| 参数 | 类型 | 必填 | 说明 | 示例 |
|------|------|------|------|------|
| orm | string | 是 | ORM 框架 | prisma |
| migrationPath | string | 否 | 迁移文件目录 | ./migrations |
| schemaName | string | 否 | 数据库 schema | public |

## 代码示例

### Prisma Migration

```typescript
// migrations/20240101_add_user_profile.prisma

// Step 1: Generate migration
// npx prisma migrate dev --name add_user_profile

// migrations/20240101000000_add_user_profile.sql
-- CreateUserProfileMigration
CREATE TABLE "user_profiles" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID NOT NULL REFERENCES "users"(id) ON DELETE CASCADE,
  "bio" TEXT,
  "avatar_url" VARCHAR(500),
  "website" VARCHAR(255),
  "location" VARCHAR(100),
  "social_links" JSONB DEFAULT '{}',
  "preferences" JSONB DEFAULT '{}',
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX "idx_user_profiles_user_id" ON "user_profiles"("user_id");

-- Rollback
-- DROP TABLE "user_profiles";
```

### TypeORM Migration

```typescript
// migrations/1704067200000-AddUserProfile.ts
import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class AddUserProfile1704067200000 implements MigrationInterface {
  name = 'AddUserProfile1704067200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'user_profiles',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            default: 'gen_random_uuid()'
          },
          {
            name: 'user_id',
            type: 'uuid',
            isUnique: true
          },
          {
            name: 'bio',
            type: 'text',
            isNullable: true
          },
          {
            name: 'avatar_url',
            type: 'varchar',
            length: '500',
            isNullable: true
          },
          {
            name: 'website',
            type: 'varchar',
            length: '255',
            isNullable: true
          },
          {
            name: 'location',
            type: 'varchar',
            length: '100',
            isNullable: true
          },
          {
            name: 'social_links',
            type: 'jsonb',
            default: "'{}'"
          },
          {
            name: 'preferences',
            type: 'jsonb',
            default: "'{}'"
          },
          {
            name: 'created_at',
            type: 'timestamp with time zone',
            default: 'NOW()'
          },
          {
            name: 'updated_at',
            type: 'timestamp with time zone',
            default: 'NOW()'
          }
        ]
      }),
      true
    );

    await queryRunner.createIndex(
      'user_profiles',
      new TableIndex({
        name: 'IDX_USER_PROFILES_USER_ID',
        columnNames: ['user_id']
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropIndex('user_profiles', 'IDX_USER_PROFILES_USER_ID');
    await queryRunner.dropTable('user_profiles');
  }
}
```

### Seed Data Generator

```typescript
// seeds/UserProfileSeed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const sampleBios = [
  'Full-stack developer passionate about clean code',
  'Backend engineer specializing in distributed systems',
  'Product builder and tech enthusiast',
  'Open source contributor and community builder'
];

const locations = [
  'San Francisco, CA',
  'New York, NY',
  'Seattle, WA',
  'Austin, TX',
  'Remote'
];

async function seed() {
  console.log('Seeding user profiles...');

  const users = await prisma.user.findMany({
    where: { role: 'user' },
    take: 100
  });

  for (const user of users) {
    await prisma.userProfile.create({
      data: {
        userId: user.id,
        bio: sampleBios[Math.floor(Math.random() * sampleBios.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        socialLinks: {
          github: `https://github.com/${user.email.split('@')[0]}`,
          twitter: `@${user.email.split('@')[0]}`
        },
        preferences: {
          notifications: {
            email: true,
            push: false
          },
          theme: 'light'
        }
      }
    });
  }

  console.log(`Seeded ${users.length} user profiles`);
}

seed()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

### Migration Commands Reference

```bash
# Prisma
npx prisma migrate dev                  # Create and apply migration
npx prisma migrate deploy               # Apply migration (production)
npx prisma migrate status               # Show migration status
npx prisma migrate reset                # Reset database (dev only!)
npx prisma migrate resolve --rolled-back <name>  # Mark as rolled back
npx prisma migrate diff                 # Compare schemas

# TypeORM
typeorm migration:create -n <name>       # Create empty migration
typeorm migration:generate -n <name>     # Generate from entities
typeorm migration:run                   # Run pending migrations
typeorm migration:revert                # Revert last migration
typeorm migration:show                  # Show migration status

# Sequelize
sequelize migration:generate --name <name>
sequelize db:migrate                    # Run migrations
sequelize db:migrate:undo              # Revert last
sequelize db:migrate:undo:all          # Revert all
sequelize db:seed:undo:all            # Undo all seeds
```

### Zero-Downtime Migration Strategy

```typescript
// Safe migration examples

// 1. Adding a new column (safe)
await queryRunner.query(`
  ALTER TABLE users 
  ADD COLUMN IF NOT EXISTS new_column VARCHAR(100) DEFAULT NULL
`);

// 2. Backfilling data
await queryRunner.query(`
  UPDATE users 
  SET new_column = 'default_value' 
  WHERE new_column IS NULL
`);

// 3. Adding NOT NULL constraint (after backfill)
await queryRunner.query(`
  ALTER TABLE users 
  ALTER COLUMN new_column SET NOT NULL
`);

// 4. Creating index (non-blocking)
await queryRunner.query(`
  CREATE INDEX CONCURRENTLY idx_users_new_column 
  ON users(new_column)
`);

// 5. Renaming column (two-step)
// Step 1: Add new column
// Step 2: Update application to write to both
// Step 3: Backfill old data
// Step 4: Drop old column
```

## 最佳实践

1. **版本控制**：所有迁移文件必须提交到 Git
2. **幂等性**：迁移必须可以重复执行
3. **可回滚**：每个迁移必须有对应的回滚
4. **测试环境验证**：生产部署前先在测试环境运行
5. **备份**：重要数据迁移前先备份
6. **锁表时间**：避免长时间锁表操作
7. **索引策略**：大批量数据先建索引后导入
8. **使用 CONCURRENTLY**：PostgreSQL 建索引使用 CONCURRENTLY
