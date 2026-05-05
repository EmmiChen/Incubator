# Embedding Generator

向量化生成器，将文本转换为向量表示。

## 用途
- 文本向量化
- 批量处理
- 多模型支持
- 维度优化

## 使用方法

### 1. 初始化
```javascript
const embedder = new EmbeddingGenerator({
  model: 'text-embedding-ada-002',
  dimension: 1536
});
```

### 2. 生成向量
```javascript
const vector = await embedder.embed('Hello, world!');
console.log(vector.length); // 1536
```

### 3. 批量处理
```javascript
const vectors = await embedder.embedBatch([
  '文本1',
  '文本2',
  '文本3'
]);
```

## 支持模型

| 模型 | 维度 | 提供商 |
|------|------|--------|
| text-embedding-ada-002 | 1536 | OpenAI |
| text-embedding-3-small | 1536 | OpenAI |
| text-embedding-3-large | 3072 | OpenAI |
| sentence-transformers | 384-768 | HuggingFace |

## 触发关键词
- "embedding"
- "向量化"
- "文本嵌入"
- "vector"
