# UI 设计规范 (ui-ux-agent)

> Pipeline：新需求导入（dev-workflow）
> 项目：creat-workflow

---

## 1. CLI 界面设计原则

### 1.1 设计目标

- **清晰**：信息层次分明，一目了然
- **简洁**：避免视觉噪音，聚焦核心操作
- **美观**：适当的色彩和间距，提升使用体验
- **一致**：保持全流程风格统一

### 1.2 CLI 配色方案

| 用途 | 颜色代码 | 示例 |
|------|----------|------|
| **主色** | `cyan` | Logo、标题高亮 |
| **成功** | `green` | 完成状态、成功提示 |
| **警告** | `yellow` | 警告信息 |
| **错误** | `red` | 错误状态 |
| **信息** | `blue` | 链接、次要信息 |
| **文字** | `white/black` | 主要文字 |
| **灰色** | `gray` | 次要信息、边框 |

### 1.3 字体与间距

```javascript
// 使用 picocolors 进行 CLI 着色
const pc = require('picocolors');

// 标准间距
const SPACING = {
  xs: 1,   // 紧凑
  sm: 2,   // 小间距
  md: 4,   // 中等间距
  lg: 8,   // 大间距
  xl: 12,  // 特大间距
};
```

---

## 2. Pipeline 列表设计

### 2.1 当前 Pipeline (4个)

| # | Emoji | 名称 | 步数 | 描述 |
|---|-------|------|------|------|
| 1 | ✨ | 新需求导入 | 4步 | 新功能/需求开发 |
| 2 | 🐛 | 问题修复 | 4步 | Bug 修复与问题处理 |
| 3 | 📊 | 产品分析 | 5步 | 多Agent产品规划分析 |
| 4 | 🚀 | **UI改版 v2.0** | **6步** | **竞品分析+UI思维图+精美改版** |

### 2.2 选项设计

```javascript
const buildPipelineOptions = (pipelines) => {
  return pipelines.map((p, i) => ({
    value: String(i + 1),
    label: `${p.emoji} ${p.name}`,
    hint: `${pc.gray(p.tagline)}  ${pc.dim(`(${p.steps}步)`)}`,
  }));
};
```

---

## 3. 设计交付物

### 3.1 设计系统清单

| 组件 | 状态 | 说明 |
|------|------|------|
| Logo | ✅ | picocolors 样式 |
| 列表选项 | ✅ | emoji + 名称 + tagline |
| 文本输入 | ✅ | @clack/prompts text |
| 加载动画 | ✅ | @clack/prompts spinner |
| 成功提示 | ✅ | console.log + 颜色 |
| 错误提示 | ✅ | validate + cancel |

### 3.2 页面清单

| 页面 | 路径 | 状态 |
|------|------|------|
| 主界面 | auto.js | ✅ |
| Pipeline 详情 | pipelines.js | ✅ |
| 工作流生成 | workflows/*.js | ✅ |

---

## 4. 下一步背景信息

**背景信息摘要（传递给下一步）：**

> UI 改版 v2.0 工作流已成功重新添加到 creat-workflow 项目中，包含 6 步完整流程：市场分析、产品定位、设计系统、UI 思维图、前端实现、项目管理。代码已验证可正常工作。
