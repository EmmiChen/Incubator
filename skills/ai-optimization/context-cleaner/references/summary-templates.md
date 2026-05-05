# 摘要模板库

## 任务完成摘要

```markdown
## 任务完成摘要

### 任务
{任务描述}

### 完成状态
- ✅ 已完成：{completed_items}
- ⚠️ 未完成：{pending_items}

### 核心产出
{产出列表}

### 文件变更
| 文件 | 操作 | 说明 |
|------|------|------|
| {path} | {op} | {desc} |

### 技术决策
{adr_list}

### 继续建议
{next_steps}
```

## 中断摘要（自动生成）

```markdown
## 对话中断摘要

### 当前状态
- 任务：{current_task}
- 进度：{progress}%
- 阶段：{current_phase}

### 已完成
- [x] {item_1}
- [x] {item_2}

### 待继续
- [ ] {item_1}
- [ ] {item_2}

### 关键文件
{file_list}

### 恢复建议
{recovery_tips}
```

## 上下文压缩摘要

```markdown
## 上下文压缩摘要

### 原始对话轮次
{original_rounds}

### 压缩后
保留：{kept_rounds}
清理：{cleaned_rounds}

### 保留的核心信息
1. 用户目标：{goal}
2. 当前进度：{progress}
3. 关键文件：{files}
4. 技术决策：{decisions}

### 清理内容
- {cleaned_item_1}
- {cleaned_item_2}
```
