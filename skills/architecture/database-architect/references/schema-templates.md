# 数据库选型指南

## 选型决策矩阵

| 维度 | PostgreSQL | MySQL | MongoDB | Redis |
|------|------------|-------|---------|-------|
| 事务支持 | 完整 ACID | InnoDB 完全 | 单文档 ACID | Lua 脚本 |
| 扩展性 | 垂直扩展 | 垂直扩展 | 水平扩展 | 集群模式 |
| 查询能力 | 复杂查询强 | 适中 | 聚合管道 | Key-Value |
| 一致性 | 强一致 | 强一致 | 可调一致 | 最终一致 |
| 适用场景 | 核心系统 | Web 应用 | 文档存储 | 缓存/会话 |

## 按场景选型

### 高并发 OLTP
**推荐**：TiDB / CockroachDB / PostgreSQL
**特点**：水平扩展、强一致、HTAP 能力

### 大数据分析
**推荐**：ClickHouse / Snowflake / BigQuery
**特点**：列式存储、向量化执行、压缩率高

### 实时分析
**推荐**：Druid / Pinot / ClickHouse
**特点**：亚秒级查询、实时摄入

### 缓存与会话
**推荐**：Redis Cluster / Memcached
**特点**：内存存储、高并发、丰富数据结构

### 全文搜索
**推荐**：Elasticsearch / MeiliSearch
**特点**：倒排索引、相关性评分、分词器
