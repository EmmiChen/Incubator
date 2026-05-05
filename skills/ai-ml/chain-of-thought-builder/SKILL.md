# Chain of Thought Builder

## 用途说明

Chain of Thought (CoT) Builder 是用于构建思维链提示的工具 Skill。它通过引导 AI 模型逐步推理，提升复杂任务的回答质量。适用于数学推理、逻辑分析、代码调试、多步骤决策等需要深度思考的场景。

## 使用方法

### 1. 选择思维模式

```python
from cot_builder import ChainOfThoughtBuilder

# 基础思维链
cot = ChainOfThoughtBuilder(mode="basic")

# 带验证的思维链
cot = ChainOfThoughtBuilder(mode="self-verification")

# 辩论式思维链
cot = ChainOfThoughtBuilder(mode="debate")
```

### 2. 构建 Prompt

```python
prompt = cot.build(
    question="小明有5个苹果，小红给了他3个，他又吃了2个，还剩多少个？",
    include_steps=True,
    add_verification=True
)
```

### 3. 自定义思维模板

```python
cot.define_template("""
## 问题分析
首先，让我理解这个问题...
关键信息: {key_info}

## 推理步骤
{steps}

## 中间检查
每个步骤是否正确？{verification}

## 最终答案
{answer}
""")
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `mode` | string | 否 | basic | 思维模式 |
| `question` | string | 是 | - | 原始问题 |
| `include_steps` | bool | 否 | true | 包含步骤 |
| `add_verification` | bool | 否 | false | 添加验证 |
| `max_steps` | int | 否 | 10 | 最大步骤数 |

## 思维模式

| 模式 | 说明 | 适用场景 |
|------|------|----------|
| `basic` | 基础逐步推理 | 数学计算、逻辑推理 |
| `self-verification` | 自我验证推理 | 重要决策、答案确认 |
| `debate` | 辩论式推理 | 权衡利弊、多角度分析 |
| `tree-of-thought` | 树状思维探索 | 复杂问题求解、方案设计 |
| `contrastive` | 对比分析推理 | 优劣势分析、方案对比 |

## Prompt 示例

### 基础思维链

```
问题: {question}

请按以下步骤思考:

步骤1: 理解问题
...

步骤2: 识别关键信息
...

步骤3: 执行推理
...

步骤4: 得出结论
...

答案: [在此处填写最终答案]
```

### 带验证的思维链

```
问题: {question}

让我逐步推理并验证:

## 第一步
推理: ...
验证: ✓/✗ (正确/错误)

## 第二步
推理: ...
验证: ✓/✗

## 回顾检查
- 所有假设是否成立?
- 计算是否正确?
- 逻辑是否连贯?

最终答案: ...
置信度: 高/中/低
```

### 树状思维 (Tree of Thought)

```
问题: {question}

## 探索分支

分支 A:
- 思路: ...
- 可能性: 高/中/低
- 继续探索: 是/否

分支 B:
- 思路: ...
- 可能性: 高/中/低
- 继续探索: 是/否

## 评估与选择
根据上述探索，最优路径是: [分支X]

## 最终解答
{answer}
```

## 最佳实践

1. **适当粒度**：将复杂问题分解为中等大小的步骤(3-8步为宜)
2. **明确标记**：使用序号或符号清晰标记每个步骤
3. **中间结论**：每个步骤后给出中间结论，便于追踪
4. **验证机制**：对关键步骤添加自验证或外部验证
5. **回溯设计**：允许在发现错误时回溯到前面的步骤
6. **置信度标注**：对不确定的步骤进行标注
7. **格式一致性**：保持思维链的格式一致性便于解析

## 应用场景

| 场景 | 思维模式 | 效果提升 |
|------|---------|----------|
| 数学推理 | basic + verification | 20-40% |
| 代码调试 | tree-of-thought | 30-50% |
| 商业决策 | debate + verification | 15-30% |
| 创意分析 | contrastive | 25-35% |
| 法律分析 | tree + verification | 20-40% |
