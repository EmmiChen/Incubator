# Impeccable — 专业 UI 设计系统

> 来源：[pbakaus/impeccable](https://github.com/pbakaus/impeccable) (25k+ ⭐) | 版本 3.0.7 | Apache 2.0

## 用途说明

设计和迭代生产级前端界面。真实可用的代码，坚定的设计选择，卓越的工艺。包含 23 个设计命令、7 个领域参考、27 条反模式规则和完整的文案编辑规范。

## 核心设计法则

### 颜色（OKLCH 色彩空间）
- **永不使用** `#000` 或 `#fff`，所有中性色都向品牌色调倾斜
- 四级颜色策略：
  - **Restrained**：着色中性色 + 一个强调色 ≤10%（产品默认）
  - **Committed**：一个饱和色占 30–60%（品牌默认）
  - **Full palette**：3-4 个命名角色，各司其职
  - **Drenched**：表面即颜色（品牌英雄区、活动页）

### 排版
- 正文行宽限制在 65–75ch
- 通过字号 + 字重对比建立层级（步骤间 ≥1.25 比率）
- 标题使用 `clamp()` 流体尺寸，正文使用固定 `rem`

### 布局
- 间距变化创造节奏，相同间距 = 单调
- 卡片是偷懒的答案，只在真正需要时使用
- 嵌套卡片永远是错的
- 不把所有东西都包在容器里

### 动效
- 不动画化 CSS 布局属性（width/height/padding/margin）
- 仅用 transform 和 opacity
- 使用指数曲线缓出，不要弹跳或弹性效果
- 每个动画尊重 `prefers-reduced-motion`

### 主题选择
深色/浅色不是默认选择。选择前需写出一句具体场景描述：谁使用、在哪里、什么环境光、什么心情。

## 23 个设计命令

### 构建 (Build)
| 命令 | 描述 |
|------|------|
| `craft [feature]` | 端到端塑造并构建功能 |
| `shape [feature]` | 编写代码前规划 UX/UI |
| `teach` | 设置 PRODUCT.md 和 DESIGN.md 上下文 |
| `document` | 从现有项目代码生成 DESIGN.md |
| `extract [target]` | 提取可复用 token 和组件到设计系统 |

### 评估 (Evaluate)
| 命令 | 描述 |
|------|------|
| `critique [target]` | UX 设计评审（启发式评分） |
| `audit [target]` | 技术质量检查（无障碍、性能、响应式） |

### 精炼 (Refine)
| 命令 | 描述 |
|------|------|
| `polish [target]` | 发货前最终质量检查 |
| `bolder [target]` | 放大过于保守/平淡的设计 |
| `quieter [target]` | 降低过于激进/过度刺激的设计 |
| `distill [target]` | 剥离至本质，移除复杂性 |
| `harden [target]` | 生产就绪：错误、国际化、边缘情况 |
| `onboard [target]` | 设计首次运行流程、空状态、激活 |

### 增强 (Enhance)
| 命令 | 描述 |
|------|------|
| `animate [target]` | 添加有目的的动画和动效 |
| `colorize [target]` | 为单色 UI 添加策略性颜色 |
| `typeset [target]` | 改善排版层级和字体 |
| `layout [target]` | 修复间距、节奏和视觉层级 |
| `delight [target]` | 添加个性和令人难忘的细节 |
| `overdrive [target]` | 突破常规限制 |

### 修复 (Fix)
| 命令 | 描述 |
|------|------|
| `clarify [target]` | 改善 UX 文案、标签和错误消息 |
| `adapt [target]` | 适配不同设备和屏幕尺寸 |
| `optimize [target]` | 诊断并修复 UI 性能 |

### 迭代 (Iterate)
| 命令 | 描述 |
|------|------|
| `live` | 可视化变体模式：浏览器中选择元素，生成替代方案 |

## 🚫 绝对禁止（反模式规则）

| 禁止项 | 原因 |
|--------|------|
| 侧条纹边框（>1px 的彩色 `border-left/right`） | 最可识别的 AI 仪表盘特征 |
| 渐变文字（`background-clip: text` + 渐变） | 装饰性，无意义 |
| 玻璃拟态作为默认 | 罕见且有目的性时可用 |
| 英雄指标模板（大数字+小标签+渐变强调） | SaaS 陈词滥调 |
| 相同卡片网格（同样大小卡片无限重复） | 视觉单调 |
| 模态框作为首选 | 先穷尽内联/渐进替代方案 |
| 纯黑 `#000` 或纯白 `#fff` | 始终用着色中性色 |
| 卡片内嵌套卡片 | 扁平化层级 |
| 弹跳/弹性缓动 | 真实物体平滑减速 |
| 动画化布局属性 | 仅用 transform 和 opacity |

## 文案规则（STYLE.md 精华）

1. 以读者的错误认知或最强有力的主张开篇
2. 持有别人可能不同意的立场
3. 点出名字，使用数字（"54 KB" 而非 "轻量级"）
4. 动词先行，名词跟随
5. 有意识地变换句子长度（长，长，短）
6. 用朴素的词语，技术术语要有冲击力
7. 具体胜过全面
8. **禁用词**：seamless, robust, elevate, empower, delve, moreover, furthermore, 破折号

## 使用方法

```
使用 impeccable 技能，帮我对这个页面进行 UX 评审。
使用 impeccable 的 colorize 命令，为我的应用添加策略性色彩。
使用 impeccable audit 检查无障碍和性能问题。
使用 impeccable shape 在编码前规划 UI 结构。
使用 impeccable polish 做发货前最终检查。
帮我用 OKLCH 色彩空间设计一套配色方案。
检测我的页面是否有 AI 痕迹反模式。
```

## 参考文件

`references/` 目录下包含 35 个专业参考文档，涵盖：

| 领域 | 文件 |
|------|------|
| 排版 | `typography.md`, `typeset.md` |
| 色彩 | `color-and-contrast.md`, `colorize.md` |
| 布局 | `spatial-design.md`, `layout.md`, `responsive-design.md`, `adapt.md` |
| 动效 | `motion-design.md`, `animate.md` |
| 交互 | `interaction-design.md`, `delight.md`, `overdrive.md` |
| UX | `ux-writing.md`, `clarify.md`, `cognitive-load.md`, `heuristics-scoring.md` |
| 流程 | `craft.md`, `shape.md`, `teach.md`, `document.md`, `extract.md` |
| 评审 | `critique.md`, `audit.md`, `polish.md` |
| 精炼 | `bolder.md`, `quieter.md`, `distill.md`, `harden.md`, `onboard.md` |
| 上下文 | `brand.md`, `product.md`, `personas.md` |
| 迭代 | `live.md`, `optimize.md` |

---

*集成自 [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache 2.0 | 2026-05-05*
