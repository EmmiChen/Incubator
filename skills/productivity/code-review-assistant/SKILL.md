# Code Review Assistant - 代码审查助手

专业的代码审查助手，分析代码质量、识别潜在bug、安全问题并提供可执行的改进建议。

## 核心能力

- **语法分析**：检测代码语法错误和潜在问题
- **安全扫描**：识别常见安全漏洞（SQL注入、XSS、CSRF等）
- **Bug检测**：发现逻辑错误、空指针、边界条件等问题
- **性能提示**：识别性能瓶颈和优化机会
- **风格检查**：代码规范一致性检查
- **最佳实践**：遵循SOLID、DRY、KISS等原则
- **可读性评分**：评估代码可读性
- **复杂度分析**：圈复杂度、方法长度等指标

## 使用方法

### 基本用法

```
@code-review-assistant
```

### 审查特定文件

```
@code-review-assistant [文件路径]
```

### 审查目录

```
@code-review-assistant [目录路径] --recursive
```

### 审查PR

```
@code-review-assistant --pr [PR编号]
```

## 命令选项

| 选项 | 说明 | 示例 |
|------|------|------|
| `--path` | 指定审查路径 | `--path ./src` |
| `--recursive` | 递归审查子目录 | `--recursive` |
| `--language` | 指定语言 | `--language javascript` |
| `--severity` | 最小严重级别 | `--severity high` |
| `--exclude` | 排除文件/目录 | `--exclude node_modules` |
| `--format` | 输出格式 | `--format markdown` |

## 严重级别

| 级别 | 说明 | 颜色 |
|------|------|------|
| `critical` | 必须立即修复 | 🔴 红色 |
| `high` | 应尽快修复 | 🟠 橙色 |
| `medium` | 建议修复 | 🟡 黄色 |
| `low` | 可以考虑改进 | 🔵 蓝色 |
| `info` | 参考信息 | ⚪ 灰色 |

## 输出示例

```markdown
# 🔍 代码审查报告

## 📊 概览
- **文件数**: 15
- **问题总数**: 23
- **严重问题**: 3
- **可维护性评分**: 78/100

## 🔴 严重问题 (3)

### 1. [SQL注入风险] src/database/users.js:45
```javascript
// 危险代码
const query = `SELECT * FROM users WHERE id = ${userId}`;
```
**建议**: 使用参数化查询
```javascript
const query = `SELECT * FROM users WHERE id = ?`;
db.execute(query, [userId]);
```

### 2. [XSS漏洞] src/components/UserInput.js:23
...

## 🟡 建议改进 (12)
...
```

## 支持的语言

- JavaScript / TypeScript
- Python
- Java
- Go
- Rust
- C#

## 最佳实践

1. **定期审查**：建议在每次PR前进行代码审查
2. **关注安全**：优先处理安全相关问题
3. **小步提交**：每次提交尽量小，便于审查
4. **关注可读性**：代码首先是写给人看的
5. **遵循规范**：使用项目的编码规范

## 适用场景

- PR代码审查
- 代码合并前检查
- 重构前评估
- 代码质量报告
- 安全漏洞扫描
