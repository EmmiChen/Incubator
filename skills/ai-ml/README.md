# AI/ML Skills

人工智能和机器学习相关的 Skills。

## Agent

本目录由 **ai-ml-agent** 统一管理：

| 属性 | 值 |
|------|-----|
| **名称** | ai-ml-agent |
| **角色** | AI/ML 工程师 |
| **版本** | 1.0.0 |
| **上级管理** | pm-agent |

## 用途
- LLM 大语言模型调用
- AI 应用开发
- Prompt 工程
- 机器学习模型训练
- RAG 向量检索增强生成
- Agent 智能体构建

## Skills 列表

| ID | 名称 | 名称(中文) | 说明 | 优先级 |
|----|------|-----------|------|--------|
| 1 | `llm-api-caller` | LLM API调用器 | 标准化的大语言模型 API 调用工具，支持 OpenAI、Anthropic、Google 等多提供商 | 85 |
| 2 | `prompt-template-designer` | Prompt模板设计器 | 设计和优化 Prompt 模板的工具，支持变量插值、条件逻辑和示例注入 | 80 |
| 3 | `few-shot-example-generator` | Few-shot示例生成器 | 自动生成高质量 Few-shot 学习示例，支持多种任务类型和多样性控制 | 75 |
| 4 | `chain-of-thought-builder` | 思维链构建器 | 构建 Chain of Thought 提示的工具，支持多种思维模式和验证机制 | 80 |
| 5 | `rag-pipeline-builder` | RAG流水线构建器 | 构建 Retrieval-Augmented Generation 流水线的完整工具，支持文档处理、向量存储和混合检索 | 85 |
| 6 | `embedding-generator` | 向量嵌入生成器 | 生成文本向量嵌入的工具，支持多种模型和批量处理 | 80 |
| 7 | `vector-db-setup` | 向量数据库设置 | 配置和部署向量数据库的工具，支持多种数据库和索引优化 | 75 |
| 8 | `agent-tool-integrator` | Agent工具集成器 | 构建 AI Agent 工具系统的工具，支持工具定义、注册和管理 | 85 |
| 9 | `function-calling-designer` | 函数调用设计器 | 设计和实现 LLM 函数调用功能的工具，支持多提供商函数模式 | 80 |
| 10 | `ai-output-validator` | AI输出验证器 | 验证 AI 模型输出质量的工具，支持多维度评估和自定义规则 | 75 |
| 11 | `token-optimizer` | Token优化器 | 优化 Token 使用效率的工具，支持文本压缩和上下文管理 | 70 |
| 12 | `conversation-manager` | 对话管理器 | 管理多轮对话上下文的工具，支持记忆机制和上下文优化 | 75 |

## 快速开始

### 调用 LLM API

```python
from llm_api_caller import LLMCaller

caller = LLMCaller(provider="openai", model="gpt-4")
response = caller.call(prompt="解释什么是机器学习")
print(response)
```

### 构建 RAG 应用

```python
from rag_pipeline_builder import RAGPipeline

pipeline = RAGPipeline(
    embedding_model="text-embedding-ada-002",
    vector_store="chroma"
)
pipeline.add_documents(source="./docs")
results = pipeline.query(question="产品特点是什么？")
```

### 设计 Prompt 模板

```python
from prompt_template_designer import PromptTemplate

template = PromptTemplate(
    name="技术问答",
    template="请回答以下问题: {question}"
)
rendered = template.render(question="Python的特点")
```

## 目录结构

```
ai-ml/
├── llm-api-caller/           # LLM API 调用
│   ├── SKILL.md
│   └── skill.toml
├── prompt-template-designer/ # Prompt 模板设计
│   ├── SKILL.md
│   └── skill.toml
├── few-shot-example-generator/ # Few-shot 示例生成
│   ├── SKILL.md
│   └── skill.toml
├── chain-of-thought-builder/ # 思维链构建
│   ├── SKILL.md
│   └── skill.toml
├── rag-pipeline-builder/     # RAG 流水线
│   ├── SKILL.md
│   └── skill.toml
├── embedding-generator/      # 向量嵌入
│   ├── SKILL.md
│   └── skill.toml
├── vector-db-setup/          # 向量数据库
│   ├── SKILL.md
│   └── skill.toml
├── agent-tool-integrator/    # Agent 工具集成
│   ├── SKILL.md
│   └── skill.toml
├── function-calling-designer/ # 函数调用设计
│   ├── SKILL.md
│   └── skill.toml
├── ai-output-validator/      # AI 输出验证
│   ├── SKILL.md
│   └── skill.toml
├── token-optimizer/          # Token 优化
│   ├── SKILL.md
│   └── skill.toml
└── conversation-manager/     # 对话管理
    ├── SKILL.md
    └── skill.toml
```

## 贡献指南

创建新的 AI/ML Skill 时，请确保：

1. 包含完整的 `SKILL.md` 文档
2. 包含正确的 `skill.toml` 元数据
3. 更新本 README.md 添加新 Skill
4. 遵循命名规范和最佳实践
