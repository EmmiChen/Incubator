# Prompt Template Designer

## 用途说明

Prompt Template Designer 是用于设计、测试和优化 Prompt 模板的工具 Skill。它帮助开发者创建结构化、可复用、效果稳定的提示词模板，支持变量插值、条件逻辑、示例注入等功能，大幅提升 AI 应用开发效率。

## 使用方法

### 1. 创建模板

```python
from prompt_designer import PromptTemplate

template = PromptTemplate(
    name="技术文档生成器",
    system="你是一位专业的技术文档工程师，擅长撰写清晰、准确的技术文档。",
    template="""
## 任务
为以下功能编写技术文档：

功能名称: {function_name}
功能描述: {function_description}
目标用户: {target_audience}

## 输出要求
{output_format}

## 示例
{examples}
"""
)
```

### 2. 渲染模板

```python
rendered = template.render(
    function_name="用户认证",
    function_description="支持多因素认证的登录系统",
    target_audience="后端开发工程师",
    output_format="包含API说明、参数表、示例代码",
    examples=None  # 可选
)
```

### 3. 测试和优化

```python
from prompt_designer import TemplateTester

tester = TemplateTester(template)
results = tester.test(
    test_cases=[
        {"function_name": "支付", "function_description": "..."},
        {"function_name": "搜索", "function_description": "..."},
    ],
    model="gpt-4",
    evaluation_metrics=["relevance", "clarity", "completeness"]
)
```

## 参数说明

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `name` | string | 是 | 模板名称 |
| `system` | string | 否 | 系统提示词 |
| `template` | string | 是 | 主模板内容 |
| `variables` | dict | 否 | 默认变量值 |
| `metadata` | dict | 否 | 模板元数据 |

## Prompt 示例

### 模板设计模式

```
# 模式1: Zero-shot Prompt
请将以下英文翻译成中文: {text}

# 模式2: Few-shot Prompt
请判断情感(正面/负面/中性):

示例1:
文本: "这家餐厅太棒了！服务热情周到。"
情感: 正面

示例2:
文本: "等了2小时还没上菜，太失望了。"
情感: 负面

待判断:
文本: "{input_text}"
情感:
```

### 结构化输出模板

```
系统: 你是一个JSON数据生成器，必须严格输出有效的JSON格式。

任务: 提取文本中的实体信息

文本: {text}

输出格式:
{
    "entities": [
        {
            "name": "实体名称",
            "type": "PERSON|LOCATION|ORGANIZATION",
            "confidence": 0.95
        }
    ]
}
```

## 最佳实践

1. **清晰的结构**：使用分隔符(如 `##`、`===`)区分不同部分
2. **明确的指令**：使用动词开头，如"提取"、"分类"、"总结"
3. **变量命名**：使用描述性名称，避免单字母变量
4. **示例注入**：复杂任务提供 2-3 个高质量示例
5. **输出格式指定**：明确期望的输出格式和结构
6. **约束条件**：明确说明不要做什么(如"不要编造信息")
7. **版本管理**：为模板添加版本号，便于追踪优化

## 模板变量类型

| 类型 | 语法 | 说明 |
|------|------|------|
| 简单变量 | `{name}` | 基础字符串替换 |
| 条件变量 | `{if:condition}...{endif}` | 条件渲染 |
| 循环变量 | `{for:item}...{endfor}` | 列表渲染 |
| 默认值 | `{name:default}` | 未提供时使用默认值 |
