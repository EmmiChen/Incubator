# Embedding Indexer - 向量索引构建器

## 用途说明

Embedding Indexer 用于构建高效的向量索引，支持文本、图片等多种嵌入向量的索引和检索。

## 核心能力

- **多模型支持**：OpenAI、Sentence-BERT、CLIP 等
- **索引构建**：HNSW、FAISS、Annoy 等
- **批量处理**：支持批量向量索引
- **增量更新**：支持向量增删改
- **相似度搜索**：高效相似向量检索

## 使用方式

```
请使用 embedding-indexer 构建索引
嵌入模型：[model-name]
索引类型：[hnsw/faiss]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| model | string | 否 | sentence-transformers | 嵌入模型 |
| indexType | string | 否 | hnsw | 索引类型 |
| dimension | number | 否 | 768 | 向量维度 |
| metric | string | 否 | cosine | 距离度量 |

## 使用示例

```javascript
import { EmbeddingIndexer } from 'embedding-indexer';

const indexer = new EmbeddingIndexer({
  model: 'sentence-transformers/all-MiniLM-L6-v2',
  indexType: 'hnsw',
  metric: 'cosine'
});

// 添加向量
await indexer.addVectors([
  { id: 'doc1', text: '机器学习是人工智能的分支' },
  { id: 'doc2', text: '深度学习使用神经网络' },
  { id: 'doc3', text: '自然语言处理研究语言' }
]);

// 构建索引
await indexer.build();

// 搜索
const results = await indexer.search('人工智能', { topK: 5 });
console.log(results);
// [{ id: 'doc1', score: 0.95 }, ...]
```

## 最佳实践

1. **模型选择**：根据任务选择合适的嵌入模型
2. **维度控制**：在精度和性能间权衡
3. **批量处理**：大批量使用批处理减少内存
4. **定期重建**：数据变化大时重建索引
5. **混合搜索**：结合关键词和向量搜索
