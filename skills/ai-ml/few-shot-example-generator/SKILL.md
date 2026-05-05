# Few-shot Example Generator

## 用途说明

Few-shot Example Generator 是用于自动生成高质量 Few-shot 学习示例的工具。它帮助开发者快速创建多样化、代表性强的示例集，提升 AI 模型在特定任务上的表现。适用于分类、提取、转换等各种 NLP 任务。

## 使用方法

### 1. 定义任务

```python
from fewshot_generator import FewShotGenerator

generator = FewShotGenerator(
    task_type="classification",
    task_description="将客户反馈分类为: 投诉/建议/咨询/表扬"
)
```

### 2. 生成示例

```python
examples = generator.generate(
    domain="电商客服",
    num_examples=6,  # 生成数量
    diversity=True,  # 保持多样性
    difficulty="medium"
)
```

### 3. 评估示例质量

```python
from fewshot_generator import ExampleEvaluator

evaluator = ExampleEvaluator()
scores = evaluator.evaluate(examples)
print(f"质量分数: {scores.average}")
# 筛选高质量示例
high_quality = [ex for ex in examples if ex.score > 0.8]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `task_type` | string | 是 | - | 任务类型 |
| `domain` | string | 是 | - | 领域范围 |
| `num_examples` | int | 否 | 5 | 生成示例数量 |
| `diversity` | bool | 否 | true | 是否保持多样性 |
| `difficulty` | string | 否 | medium | 难度级别 |

## 任务类型支持

| 任务类型 | 说明 | 示例 |
|---------|------|------|
| `classification` | 文本分类 | 情感分析、意图识别 |
| `extraction` | 信息提取 | 命名实体识别、关系抽取 |
| `transformation` | 格式转换 | 翻译、摘要、改写 |
| `generation` | 内容生成 | 代码生成、对话回复 |
| `qa` | 问答任务 | 抽取式问答、生成式问答 |

## Prompt 示例

### 自动生成示例的 Prompt

```
你是一个示例生成专家。请为以下任务生成多样化的示例：

任务类型: {task_type}
任务描述: {task_description}
领域: {domain}
数量: {num_examples}

要求:
1. 示例应覆盖不同的边缘情况和难度级别
2. 保持示例的真实性和代表性
3. 确保标签/答案的准确性

输出格式:
[
    {"input": "...", "output": "...", "explanation": "..."},
    ...
]
```

### Few-shot Prompt 组合

```
任务: 实体识别

示例1:
文本: "马云是阿里巴巴的创始人"
实体: [{"name": "马云", "type": "PERSON"}, {"name": "阿里巴巴", "type": "ORGANIZATION"}]

示例2:
文本: "北京是中国的首都"
实体: [{"name": "北京", "type": "LOCATION"}]

示例3:
文本: "苹果公司发布了iPhone 15"
实体: [{"name": "苹果公司", "type": "ORGANIZATION"}, {"name": "iPhone 15", "type": "PRODUCT"}]

请识别以下文本中的实体:
文本: "{input_text}"
实体:
```

## 最佳实践

1. **数量控制**：一般 3-5 个示例效果较好，过多可能导致注意力分散
2. **多样性**：确保示例覆盖不同场景、难度和边缘情况
3. **代表性**：选择最能代表任务特征的典型示例
4. **顺序设计**：将简单示例放前面，逐步增加难度
5. **标签一致性**：确保所有示例的标签标准一致
6. **质量验证**：人工审核自动生成的示例，确保准确性
7. **动态更新**：根据实际表现持续优化示例集

## 示例生成策略

| 策略 | 适用场景 | 说明 |
|------|---------|------|
| 随机采样 | 通用任务 | 从真实数据中随机抽取 |
| 困难样本 | 边界情况 | 优先选择复杂、容易混淆的样本 |
| K-means 聚类 | 覆盖多样性 | 按聚类中心选择代表性样本 |
| 主动学习 | 数据稀缺 | 选择模型最不确定的样本 |
