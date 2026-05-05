# UX Writing 用户体验文案

## 按钮标签
**永远不要使用 "OK"、"Submit" 或 "Yes/No"**，使用"具体动词 + 宾语"：

| ❌ 不好 | ✅ 好 | 原因 |
|---------|-------|------|
| OK | Save changes | 说明将会发生什么 |
| Submit | Create account | 聚焦于结果 |
| Yes | Delete message | 确认具体操作 |
| Cancel | Keep editing | 阐明实际含义 |

## 错误信息公式
每条错误信息应回答三个问题：(1) 发生了什么？(2) 为什么？(3) 如何修复？

✅ "Email address isn't valid. Please include an @ symbol."
❌ "Invalid input"

## 空状态是机会
(1) 简要承认空白 (2) 解释填充的价值 (3) 提供明确操作
✅ "No projects yet. Create your first one to get started."

## 语调 vs 语气
- Voice（语调）：品牌个性，保持一致
- Tone（语气）：根据场景调整

| 时刻 | 语气 |
|------|------|
| 成功 | 庆祝式，简短 |
| 错误 | 同情式，有帮助 |
| 破坏性确认 | 严肃，清晰 |

**永远不要在错误时使用幽默。**

## 无障碍写作
- 链接文本必须有独立含义
- Alt 文本描述信息而非图片本身
- 图标按钮需要 `aria-label`

## 术语一致性
选定一个术语并坚持使用：Delete / Remove / Trash → 统一为 Delete

## 避免事项
- ❌ 不加解释的专业术语
- ❌ 责怪用户
- ❌ 模糊错误
- ❌ 在错误时使用幽默
