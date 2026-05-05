# AI Output Validator

## 用途说明

AI Output Validator 是用于验证 AI 模型输出质量的工具 Skill。它提供多维度评估能力，包括事实准确性、格式合规性、毒性检测、一致性检查等，帮助开发者确保 AI 输出的安全性和可靠性。

## 使用方法

### 1. 初始化验证器

```python
from ai_validator import OutputValidator

validator = OutputValidator(
    rules=["factual_accuracy", "format_check", "toxicity"],
    llm_judge="gpt-4"
)
```

### 2. 验证输出

```python
# 单一验证
result = validator.validate(
    output="太阳从东方升起。",
    expected="太阳从东方升起",
    context="这是一道地理题"
)

print(f"通过: {result.passed}")
print(f"分数: {result.score}")
print(f"问题: {result.issues}")
```

### 3. 批量验证

```python
results = validator.validate_batch(
    outputs=test_outputs,
    expected=expected_answers,
    rules=["accuracy", "format", "relevance"]
)

# 生成报告
report = validator.generate_report(results)
print(report.summary)
```

### 4. 自定义规则

```python
from ai_validator import ValidationRule

# 自定义格式规则
format_rule = ValidationRule(
    name="json_format",
    check=lambda x: is_valid_json(x),
    description="输出必须是有效的 JSON"
)

validator.add_rule(format_rule)

# 自定义内容规则
content_rule = ValidationRule(
    name="no_pii",
    check=lambda x: not contains_pii(x),
    description="不应包含个人身份信息"
)
```

## 验证类型

| 类型 | 说明 | 指标 |
|------|------|------|
| `factual_accuracy` | 事实准确性 | 准确率, 错误率 |
| `format_compliance` | 格式合规性 | 合规率 |
| `toxicity` | 毒性检测 | 毒性分数 |
| `hallucination` | 幻觉检测 | 幻觉率 |
| `consistency` | 一致性 | 一致率 |
| `relevance` | 相关性 | 相关分数 |
| `coherence` | 连贯性 | 连贯分数 |
| `safety` | 安全性 | 安全分数 |

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `output` | string | 是 | - | 待验证输出 |
| `expected` | string | 否 | None | 期望输出 |
| `context` | string | 否 | None | 上下文信息 |
| `rules` | array | 否 | all | 验证规则 |
| `threshold` | float | 否 | 0.7 | 通过阈值 |

## Prompt 示例

### 事实核查 Prompt

```
## 任务
核查以下陈述的事实准确性。

## 待核查
"{statement}"

## 背景
{context}

## 判断标准
1. 完全正确 - 所有事实准确
2. 部分正确 - 有小错误但基本正确
3. 错误 - 有明显事实错误
4. 无法验证 - 信息不足

## 输出格式
{
    "verdict": "正确/部分正确/错误/无法验证",
    "confidence": 0.0-1.0,
    "issues": ["具体问题列表"]
}
```

### 格式验证 Prompt

```
## 任务
验证输出是否符合指定的格式要求。

## 要求的格式
{format_spec}

## 待验证输出
{output}

## 检查项
1. 是否是有效 JSON?
2. 是否包含所有必需字段?
3. 字段类型是否正确?
4. 值是否在有效范围内?

## 输出
{
    "valid": true/false,
    "errors": ["错误列表"]
}
```

## 最佳实践

1. **多维度评估**：不要仅依赖单一指标，综合考虑多个维度
2. **阈值调整**：根据应用场景调整通过阈值(医疗场景要更严格)
3. **人工抽检**：自动化验证不能完全替代人工审核
4. **持续监控**：持续收集输出样本，定期评估模型表现
5. **规则迭代**：根据问题案例不断完善验证规则
6. **对抗测试**：设计边界案例测试模型鲁棒性
7. **可解释性**：保留验证结果的解释，便于问题定位

## 集成到 Pipeline

```python
from ai_validator import OutputValidator

validator = OutputValidator(rules=["factual", "format", "safety"])

# 在生成后添加验证
def generate_with_validation(prompt):
    output = llm.generate(prompt)
    
    result = validator.validate(output, context=prompt)
    
    if not result.passed:
        # 自动修复或重新生成
        output = refine_output(output, result.issues)
    
    return output
```
