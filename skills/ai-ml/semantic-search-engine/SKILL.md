# Semantic Search Engine - 语义搜索引擎

## 用途说明

Semantic Search Engine 用于构建语义搜索系统，理解查询意图而不仅是关键词匹配，提供更准确的搜索结果。

## 核心能力

- **语义理解**：理解查询的真实意图
- **向量搜索**：基于嵌入的语义匹配
- **混合搜索**：结合关键词和语义搜索
- **重排序**：对结果进行语义重排序
- **多语言**：支持多语言搜索

## 使用方式

```
请使用 semantic-search-engine 构建搜索引擎
索引类型：[hybrid/dense/sparse]
重排模型：[model-name]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| indexType | string | 否 | hybrid | 索引类型 |
| rerankModel | string | 否 | cross-encoder | 重排模型 |
| topK | number | 否 | 10 | 返回结果数 |
| alpha | number | 否 | 0.5 | 语义/关键词权重 |

## 使用示例

```javascript
import { SemanticSearch } from 'semantic-search-engine';

const search = new SemanticSearch({
  indexType: 'hybrid',
  rerankModel: 'cross-encoder/ms-marco-MiniLM-L-6-v2'
});

// 索引文档
await search.indexDocuments([
  { id: '1', title: 'Python 教程', content: '学习 Python 编程...' },
  { id: '2', title: 'JavaScript 入门', content: 'JavaScript 基础...' }
], { batchSize: 100 });

// 搜索
const results = await search.search('怎么学编程', {
  topK: 5,
  alpha: 0.7
});

console.log(results);
// [
//   { id: '1', title: 'Python 教程', score: 0.92, snippet: '...' },
//   { id: '2', title: 'JavaScript 入门', score: 0.85, snippet: '...' }
// ]
```

## 最佳实践

1. **数据清洗**：确保文档质量
2. **分块策略**：合理切分长文档
3. **权重调整**：根据业务调整 alpha
4. **缓存策略**：缓存热门查询结果
5. **A/B 测试**：测试不同配置效果
