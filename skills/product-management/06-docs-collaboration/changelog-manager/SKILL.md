# 变更日志管理工具

## 用途说明

Changelog Manager 用于追踪产品变更，保持透明沟通。

## 模板结构

```markdown
# 变更日志

## v2.1.0 (2024-01-15)

### 新增
- 功能A：描述
- 功能B：描述

### 优化
- 优化项1
- 优化项2

### 修复
- Bug修复1
- Bug修复2

### 公告
[重要变更说明]

---

## v2.0.0 (2024-01-01)

### 新增
- 核心功能X

### breaking changes
[破坏性变更说明]
```

## 规范

### 版本号规则
- MAJOR.MINOR.PATCH
- MAJOR：不兼容的API变更
- MINOR：向后兼容的功能新增
- PATCH：向后兼容的问题修复

### 变更类型
| 类型 | 说明 |
|------|------|
| Added | 新增功能 |
| Changed | 功能变更 |
| Deprecated | 弃用功能 |
| Removed | 移除功能 |
| Fixed | Bug修复 |
| Security | 安全修复 |
```
