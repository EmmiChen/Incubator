# LLM API Caller

## 用途说明

LLM API Caller 是一个用于调用各种大语言模型 API 的 Skill，支持 OpenAI、Anthropic、Google、Azure OpenAI 等主流 LLM 提供商。它提供标准化的接口来发送请求、处理响应和错误管理，帮助开发者快速集成 AI 能力到应用中。

## 使用方法

### 1. 配置 API 密钥

在环境变量中设置 API 密钥：
```bash
export OPENAI_API_KEY="sk-..."
export ANTHROPIC_API_KEY="sk-ant-..."
```

### 2. 调用 LLM

使用标准化的调用方式：
```python
from llm_caller import LLMCaller

caller = LLMCaller(provider="openai", model="gpt-4")
response = caller.call(
    prompt="解释什么是机器学习",
    temperature=0.7,
    max_tokens=1000
)
print(response)
```

### 3. 支持的提供商

| 提供商 | 模型 | 配置 |
|-------|------|------|
| OpenAI | gpt-4, gpt-3.5-turbo | `api_key`, `organization` |
| Anthropic | claude-3-opus, claude-3-sonnet | `api_key` |
| Google | gemini-pro, gemini-pro-vision | `api_key` |
| Azure | gpt-4, gpt-3.5-turbo | `api_key`, `azure_endpoint` |
| Ollama | llama2, mistral | `base_url` |

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `provider` | string | 是 | - | LLM 提供商名称 |
| `model` | string | 是 | - | 模型名称 |
| `prompt` | string | 是 | - | 输入提示 |
| `temperature` | float | 否 | 0.7 | 采样温度 (0-2) |
| `max_tokens` | int | 否 | 4096 | 最大生成 token 数 |
| `top_p` | float | 否 | 1.0 | Top-p 采样 |
| `stream` | bool | 否 | false | 是否流式输出 |

## Prompt 示例

### 基础调用
```
User: 请用简洁的语言解释 Transformer 架构的工作原理
```

### 带系统消息的调用
```
System: 你是一位专业的AI研究助手，擅长用通俗易懂的语言解释复杂概念

User: 什么是注意力机制？
```

### 多轮对话
```python
messages = [
    {"role": "system", "content": "你是一个有用的助手"},
    {"role": "user", "content": "什么是向量数据库？"},
    {"role": "assistant", "content": "向量数据库是一种..."},
    {"role": "user", "content": "它有哪些应用场景？"}
]
response = caller.chat(messages=messages)
```

## 最佳实践

1. **API 密钥安全**：始终使用环境变量存储密钥，不要硬编码在代码中
2. **错误处理**：实现重试机制和降级策略应对 API 限流
3. **成本控制**：根据任务复杂度选择合适的模型，避免使用过大模型处理简单任务
4. **流式响应**：对于长文本生成，启用流式输出提升用户体验
5. **缓存机制**：对相同或相似的请求实现缓存，减少 API 调用次数
6. **并发控制**：设置合理的并发限制，避免触发速率限制

## 代码示例

```python
import os
from llm_caller import LLMCaller, RetryConfig

# 配置重试策略
retry_config = RetryConfig(
    max_retries=3,
    backoff_factor=2,
    retry_on_timeout=True
)

# 初始化调用器
caller = LLMCaller(
    provider="openai",
    model="gpt-4",
    retry_config=retry_config
)

# 发送请求
try:
    response = caller.call(
        prompt="解释深度学习中的反向传播算法",
        temperature=0.5,
        max_tokens=2000
    )
    print(f"响应: {response.content}")
    print(f"使用 tokens: {response.usage.total_tokens}")
except Exception as e:
    print(f"请求失败: {e}")
```
