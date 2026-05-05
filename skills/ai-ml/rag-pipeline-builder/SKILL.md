# RAG Pipeline Builder

## 用途说明

RAG (Retrieval-Augmented Generation) Pipeline Builder 是用于构建和优化 RAG 流水线的工具 Skill。它提供从文档处理、向量存储、检索策略到生成的完整解决方案，帮助开发者快速构建知识问答、文档检索等应用。

## 使用方法

### 1. 初始化 Pipeline

```python
from rag_builder import RAGPipeline

pipeline = RAGPipeline(
    embedding_model="text-embedding-ada-002",
    vector_store="chroma",
    llm_provider="openai"
)
```

### 2. 配置数据源

```python
pipeline.add_documents(
    source="./docs",
    file_types=["pdf", "txt", "md"],
    chunk_size=1000,
    chunk_overlap=200
)
```

### 3. 构建索引

```python
pipeline.build_index(
    collection_name="knowledge_base",
    metadata={"source": "product_docs"}
)
```

### 4. 查询

```python
results = pipeline.query(
    question="产品的退换货政策是什么？",
    top_k=5,
    rerank=True
)
```

## 架构组件

| 组件 | 功能 | 选项 |
|------|------|------|
| 文档加载器 | 加载各种格式文档 | PDF, TXT, MD, DOCX, HTML |
| 文本分割器 | 文档分块 | Recursive, Title, Semantic |
| 嵌入模型 | 向量化文本 | OpenAI, HuggingFace, Cohere |
| 向量数据库 | 存储向量 | Chroma, Pinecone, FAISS, Milvus |
| 检索器 | 相似度搜索 | Dense, Sparse, Hybrid |
| 重排序器 | 结果优化 | Cohere, BAAI |
| 生成器 | LLM 生成答案 | GPT-4, Claude, Llama |

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `chunk_size` | int | 否 | 1000 | 文本块大小 |
| `chunk_overlap` | int | 否 | 200 | 块重叠大小 |
| `top_k` | int | 否 | 4 | 检索数量 |
| `rerank` | bool | 否 | false | 是否重排序 |
| `temperature` | float | 否 | 0.0 | 生成温度 |

## Prompt 示例

### RAG 系统提示

```
你是一个知识库问答助手。请根据提供的上下文信息回答用户问题。

## 上下文
{context}

## 要求
1. 只基于提供的上下文回答，不要编造信息
2. 如果上下文中没有相关信息，请明确说明
3. 引用相关上下文来支持你的回答
4. 保持回答清晰、有条理

## 问题
{question}

## 回答
```

### 混合检索提示

```
## 检索策略
1. 语义相似度检索 (向量搜索)
2. 关键词精确匹配 (BM25)
3. 混合评分合并

## 融合方法
使用 RRF (Reciprocal Rank Fusion) 合并不同检索结果

## 最终检索
结合以上方法，检索与问题最相关的文档片段
```

## 最佳实践

1. **文档预处理**：清洗文档，移除无关内容，标准化格式
2. **分块策略**：根据内容类型选择合适的分块大小(长文档用大块，FAQ 用小块)
3. **元数据丰富**：添加文档来源、日期、类别等元数据，便于过滤
4. **检索优化**：使用混合检索(向量+关键词)提升召回率
5. **重排序**：添加重排序模型优化结果相关性
6. **缓存机制**：缓存常用查询结果，减少重复计算
7. **评估迭代**：持续评估 RAG 质量，优化各个环节

## 评估指标

| 指标 | 说明 | 目标值 |
|------|------|--------|
| Retriever Recall@k | 正确文档被检索到的比例 | > 0.8 |
| Retriever Precision@k | 检索结果中相关文档比例 | > 0.6 |
| Generation Relevance | 生成内容与问题的相关性 | > 0.7 |
| Generation Accuracy | 答案的事实准确性 | > 0.85 |
| RAGAS Score | 综合 RAG 评估分数 | > 0.6 |
