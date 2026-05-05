# Typography 排版参考指南

## 经典排版原则

### 垂直节奏
- 行高应作为所有垂直间距的基础单位
- 若正文 `line-height: 1.5`，字号 `16px`（即 24px），则所有间距应为 24px 的倍数

### 模块化缩放与层级
- 字号太多且太接近导致层级模糊，使用更少字号但拉开更大差距
- 常用比例：1.25（大三级）、1.333（纯四度）、1.5（纯五度），选一个并坚持

| 角色 | 典型比例 | 用途 |
|------|----------|------|
| xs | 0.75rem | 说明文字、法律条款 |
| sm | 0.875rem | 次要 UI、元数据 |
| base | 1rem | 正文 |
| lg | 1.25–1.5rem | 副标题、导语 |
| xl+ | 2–4rem | 标题、主视觉文字 |

### 可读性与行宽
- 使用 `ch` 单位控制字符行宽（如 `max-width: 65ch`）
- 行高与行宽成反比：窄栏需更紧凑行距，宽栏需更多行距
- 亮色文字在深色背景上需三维补偿：行高+0.05–0.1、字间距+0.01–0.02em、字重提一档

## 字体选择与配对
- 通常不需要第二种字体，一个多字重家族比两个竞争字体更清晰
- 配对时在多个轴上制造对比：衬线+无衬线、几何+人文、窄体+宽体
- **绝不要配对相似但不相同的字体**

## 流式排版
- 使用 `clamp(min, preferred, max)` 实现平滑缩放
- 适用：营销/内容页面标题；不适用：应用 UI、仪表盘
- 约束：`max-size ≤ ~2.5 × min-size`

## OpenType 特性
```css
.data-table { font-variant-numeric: tabular-nums; }
.recipe-amount { font-variant-numeric: diagonal-fractions; }
abbr { font-variant-caps: all-small-caps; }
code { font-variant-ligatures: none; }
body { font-kerning: normal; }
```

## 无障碍
- 永远不要禁用缩放
- 使用 rem/em 设置字号
- 正文最小 16px
- 文字链接需 44px+ 点击区域

## 避免事项
- ❌ 每个项目超过 2–3 个字体家族
- ❌ 跳过回退字体定义
- ❌ 忽视字体加载性能
- ❌ 使用装饰性字体作为正文
