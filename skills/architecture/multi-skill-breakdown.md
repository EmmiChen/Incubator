# 任务拆解

## 模块概览（5 个新 Skills）

### Skill 1: database-architect
| 模块 | 职责 | 任务数 |
|------|------|--------|
| 选型引擎 | SQL/NoSQL/NewSQL 推荐 | 2 |
| 设计器 | 表结构、索引、分库分表 | 3 |
| 迁移器 | 数据迁移、版本管理 | 2 |

### Skill 2: api-designer
| 模块 | 职责 | 任务数 |
|------|------|--------|
| 规范指南 | RESTful/GraphQL 设计规范 | 2 |
| 版本管理 | API 版本策略、兼容性 | 2 |
| 文档生成 | OpenAPI/Swagger、错误码 | 2 |

### Skill 3: devops-architect
| 模块 | 职责 | 任务数 |
|------|------|--------|
| CI/CD 设计 | 流水线模板、部署策略 | 3 |
| 容器化 | Docker/K8s 配置模板 | 2 |
| 可观测性 | 监控、告警、日志架构 | 3 |

### Skill 4: performance-architect
| 模块 | 职责 | 任务数 |
|------|------|--------|
| 测试策略 | 负载/压力/容量测试 | 2 |
| 分析工具 | 瓶颈识别、性能剖析 | 2 |
| 优化方案 | 缓存、异步、限流 | 3 |

### Skill 5: data-architect
| 模块 | 职责 | 任务数 |
|------|------|--------|
| 建模方法 | 维度建模、范式设计 | 2 |
| 数据管道 | ETL、流处理、实时分析 | 3 |
| 治理规范 | 数据质量、血缘、安全 | 2 |

## 任务清单

### 阶段一：database-architect
- [ ] T01 创建目录结构 [S]
- [ ] T02 编写 SKILL.md + skill.toml [M]
- [ ] T03 编写数据库选型指南 [M]
- [ ] T04 编写表设计模板 [M]
- [ ] T05 编写索引优化策略 [M]
- [ ] T06 编写分库分表方案 [L]
- [ ] T07 编写数据迁移指南 [M]

### 阶段二：api-designer
- [ ] T08 创建目录结构 [S]
- [ ] T09 编写 SKILL.md + skill.toml [M]
- [ ] T10 编写 RESTful 设计规范 [M]
- [ ] T11 编写 GraphQL 设计指南 [M]
- [ ] T12 编写 API 版本管理策略 [S]
- [ ] T13 编写错误码规范模板 [S]
- [ ] T14 编写 OpenAPI 模板 [M]

### 阶段三：devops-architect
- [ ] T15 创建目录结构 [S]
- [ ] T16 编写 SKILL.md + skill.toml [M]
- [ ] T17 编写 CI/CD 流水线模板 [L]
- [ ] T18 编写 Docker 配置模板 [M]
- [ ] T19 编写 Kubernetes 部署模板 [L]
- [ ] T20 编写监控告警体系 [M]
- [ ] T21 编写日志架构设计 [M]
- [ ] T22 编写 IaC 最佳实践 [M]

### 阶段四：performance-architect
- [ ] T23 创建目录结构 [S]
- [ ] T24 编写 SKILL.md + skill.toml [M]
- [ ] T25 编写性能测试策略 [M]
- [ ] T26 编写瓶颈分析方法 [L]
- [ ] T27 编写缓存架构设计 [M]
- [ ] T28 编写异步处理方案 [M]
- [ ] T29 编写限流熔断策略 [M]

### 阶段五：data-architect
- [ ] T30 创建目录结构 [S]
- [ ] T31 编写 SKILL.md + skill.toml [M]
- [ ] T32 编写数据建模方法 [M]
- [ ] T33 编写 ETL 设计模式 [L]
- [ ] T34 编写实时数据处理 [M]
- [ ] T35 编写数据治理框架 [M]

### 阶段六：整合
- [ ] T36 更新 architecture/README.md [S]

## 关键路径
T01 → T02 → T03 → T07（T01~T07 并行执行）

## 并行机会
- 5 个 Skill 的 T01~T02 可并行
- 5 个 Skill 的 T03~T07 可并行

**总工时预估**：5 天（并行执行）
