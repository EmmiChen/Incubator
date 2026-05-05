# Refactor Suggestion Engine - 重构建议引擎

智能代码重构顾问，识别代码异味、反模式并提供优先级建议的改进方案。

## 核心能力

- **异味检测**：识别常见代码问题
- **反模式识别**：发现架构级问题
- **复杂度分析**：评估代码复杂度
- **重复检测**：发现重复代码
- **依赖分析**：分析模块依赖
- **风险评估**：评估重构风险
- **优先级排序**：按影响程度排序

## 使用方法

```
@refactor-suggestion-engine --path ./src
```

## 代码异味类型

| 类型 | 说明 |
|------|------|
| Long Method | 方法过长 |
| Large Class | 类过大 |
| Duplicate Code | 重复代码 |
| Dead Code | 死代码 |
| God Class | 上帝类 |
| Feature Envy | 功能依恋 |
| Switch Statements | 过多switch |
| Primitive Obsession | 原始类型偏执 |

## 输出示例

```markdown
# 重构建议报告

## 🔴 高优先级

### 1. [Long Method] userService.js:50
- 位置: `processUserData()`
- 圈复杂度: 15
- 行数: 120
- 建议: 拆分为多个小方法

## 🟡 中优先级

### 2. [Duplicate Code] validation.js
- 相似度: 85%
- 建议: 提取公共函数
```

## 适用场景

- 代码质量评估
- 重构计划制定
- 代码审查辅助
- 技术债务分析
