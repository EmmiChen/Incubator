# Conversation Manager

## 用途说明

Conversation Manager 是用于管理多轮对话上下文的工具 Skill。它提供会话状态管理、记忆机制、上下文窗口优化等功能，帮助开发者构建具有连续记忆的 AI 对话应用，提升用户体验和交互效果。

## 使用方法

### 1. 初始化管理器

```python
from conversation_manager import ConversationManager

manager = ConversationManager(
    max_history=20,
    max_tokens=16000,
    model="gpt-4"
)
```

### 2. 添加消息

```python
# 添加用户消息
manager.add_user_message("我想学习 Python 编程")

# 添加助手消息
manager.add_assistant_message(
    "Python 是一种高级编程语言，适合初学者..."
)

# 添加系统消息
manager.add_system_message("用户正在学习编程")
```

### 3. 获取对话上下文

```python
# 获取完整上下文(自动管理 token)
context = manager.get_context()
print(context)

# 获取最近 N 条消息
recent = manager.get_recent(n=5)

# 获取摘要
summary = manager.get_summary()
```

### 4. 对话状态管理

```python
# 设置对话状态
manager.set_state("intent", "learning_python")
manager.set_state("level", "beginner")

# 获取状态
level = manager.get_state("level")

# 清除状态
manager.clear_states()
```

### 5. 长期记忆

```python
# 提取并存储重要信息
manager.remember("用户叫张三")
manager.remember("用户偏好视频学习")

# 查询记忆
memories = manager.recall("用户叫什么")
# 返回: ["用户叫张三"]

# 忘记特定记忆
manager.forget("错误的记忆")
```

## 对话模式

| 模式 | 说明 | 适用场景 |
|------|------|----------|
| `full_history` | 保留全部历史 | 短对话、精确上下文 |
| `sliding_window` | 滑动窗口 | 长对话、资源受限 |
| `summarization` | 自动摘要 | 超长对话 |
| `hybrid` | 混合模式 | 最近完整 + 早期摘要 |

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `max_history` | int | 否 | 20 | 最大消息数 |
| `max_tokens` | int | 否 | 16000 | 最大 token 数 |
| `mode` | string | 否 | hybrid | 管理模式 |
| `summarize_after` | int | 否 | 15 | 多少条消息后开始摘要 |

## Prompt 示例

### 对话摘要 Prompt

```
## 任务
为以下对话生成简洁摘要。

## 对话历史
{conversation_history}

## 要求
1. 提取关键信息点
2. 记录用户意图和偏好
3. 保留重要的上下文信息
4. 摘要长度控制在 200 tokens 以内

## 输出格式
{
    "summary": "摘要内容",
    "key_points": ["要点1", "要点2"],
    "user_preferences": ["偏好1"],
    "pending_issues": ["待处理问题"]
}
```

### 记忆提取 Prompt

```
## 任务
从对话中提取重要的用户信息。

## 对话
{conversation}

## 信息类型
1. 用户身份: 姓名、职位、背景等
2. 用户偏好: 学习风格、沟通偏好等
3. 项目信息: 正在进行的任务、目标等
4. 约束条件: 时间、资源限制等

## 输出
{
    "user_info": {},
    "preferences": {},
    "project_context": {},
    "constraints": {}
}
```

## 最佳实践

1. **状态清晰**：在对话开始时明确用户意图和约束
2. **定期摘要**：长对话定期生成摘要，节省上下文空间
3. **重要性过滤**：不是所有信息都值得记忆，只存储重要的
4. **用户确认**：关键信息通过用户确认再存储为长期记忆
5. **隐私保护**：不要存储敏感个人信息或及时匿名化
6. **遗忘机制**：实现合理的遗忘策略，避免记忆污染
7. **跨会话**：设计跨会话的记忆机制，提供连续体验

## 应用场景

| 场景 | 管理模式 | 特点 |
|------|---------|------|
| 客服机器人 | hybrid | 近期完整 + 早期摘要 |
| 个人助手 | full_history + 长期记忆 | 跨会话记忆 |
| 教育辅导 | summarization | 跟踪学习进度 |
| 代码助手 | sliding_window | 保持代码上下文 |
| 游戏 NPC | selective | 记住关键剧情点 |

## 集成示例

```python
from conversation_manager import ConversationManager
from llm_caller import LLMCaller

# 初始化
manager = ConversationManager(max_tokens=16000)
llm = LLMCaller(provider="openai", model="gpt-4")

def chat(user_input):
    # 添加用户消息
    manager.add_user_message(user_input)
    
    # 获取上下文
    context = manager.get_context()
    
    # 生成回复
    response = llm.chat(messages=context)
    
    # 添加回复
    manager.add_assistant_message(response)
    
    return response

# 定期保存对话
manager.save("./conversation_history.json")

# 加载历史
manager.load("./conversation_history.json")
```
