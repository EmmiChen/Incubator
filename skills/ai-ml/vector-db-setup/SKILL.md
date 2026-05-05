# Vector DB Setup

向量数据库设置，支持多种向量存储。

## 用途
- 配置向量数据库
- 管理向量索引
- 执行相似度搜索
- 数据持久化

## 使用方法

### 1. 初始化数据库
```javascript
const vectorDB = new VectorDBSetup({
  provider: 'qdrant',  // qdrant | pinecone | weaviate
  collection: 'documents',
  dimension: 1536
});
```

### 2. 存储向量
```javascript
await vectorDB.upsert({
  id: 'doc-1',
  vector: [0.1, 0.2, ...],
  payload: { text: '文档内容' }
});
```

### 3. 相似度搜索
```javascript
const results = await vectorDB.search({
  vector: queryVector,
  limit: 10,
  score_threshold: 0.8
});
```

## 支持的数据库

| 数据库 | 说明 |
|------|------|
| Qdrant | 开源向量数据库 |
| Pinecone | 云端向量服务 |
| Weaviate | 开源向量搜索引擎 |
| Chroma | 轻量级向量库 |

## 触发关键词
- "向量数据库"
- "vector db"
- "相似度搜索"
- "向量存储"
