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

## 2. 组件规范

### 2.1 Logo 区域

```javascript
const LOGO = `
  ${pc.bgCyan(pc.black(' creat auto '))}  ${pc.gray('AI Workflow Generator')}
  ${pc.gray('─'.repeat(50))}`;
```

**设计要点**：
- 使用背景色高亮品牌名
- 副标题使用灰色降低视觉权重
- 底部使用分隔线

### 2.2 列表选项

```javascript
// Pipeline 选项格式
const buildPipelineOptions = (pipelines) => {
  return pipelines.map((p, i) => ({
    value: String(i + 1),
    label: `${p.emoji} ${p.name}`,
    hint: `${pc.gray(p.tagline)}  ${pc.dim(`(${p.steps}步)`)}`,
  }));
};
```

**选项设计**：
| 元素 | 样式 | 说明 |
|------|------|------|
| Emoji | 原始 | 表示工作流类型 |
| 名称 | `pc.white` | 主要信息 |
| Tagline | `pc.gray` | 副标题 |
| 步数 | `pc.dim` | 次要信息 |

### 2.3 输入提示

```javascript
const textPrompt = {
  message: '  请输入任务背景',
  placeholder: '  例如：实现用户登录功能',
  validate: (value) => {
    if (!value || value.trim().length === 0) {
      return '请输入任务背景';
    }
  },
};
```

**设计要点**：
- 使用 2 个空格缩进
- placeholder 使用灰色
- 验证信息简洁明了

### 2.4 状态提示

```javascript
// 成功状态
console.log(`${pc.green('✓')} 已选择：${pipeline.name}`);

// 加载状态
const spinner = clack.spinner();
spinner.start('正在生成...');
spinner.stop('完成！');

// 取消状态
clack.cancel('已取消');
```

| 状态 | 颜色 | 图标 |
|------|------|------|
| 成功 | green | ✓ |
| 加载中 | cyan | spinner |
| 警告 | yellow | ⚠ |
| 错误 | red | ✗ |
| 取消 | - | cancel |

---

## 3. 页面结构

### 3.1 交互流程

```
┌─────────────────────────────────────────┐
│  Logo 区域                               │
│  creat auto  ·  AI Workflow Generator   │
├─────────────────────────────────────────┤
│  输入区域                                │
│  ┌─────────────────────────────────┐    │
│  │ 请输入任务背景                    │    │
│  └─────────────────────────────────┘    │
├─────────────────────────────────────────┤
│  Pipeline 列表                          │
│  1. ✨ 新需求导入 (dev-workflow)         │
│  2. 🐛 问题修复 (bugfix-workflow)       │
│  3. 📊 产品分析 (product-analysis)      │
├─────────────────────────────────────────┤
│  底部操作                                │
│  请输入选项或按 Ctrl+C 退出              │
└─────────────────────────────────────────┘
```

### 3.2 响应式设计

CLI 界面天然支持终端宽度自适应，但仍需注意：

| 终端宽度 | 建议 |
|----------|------|
| < 80 列 | 简化显示 |
| 80-100 列 | 标准显示 |
| > 100 列 | 扩展显示 |

### 3.3 分页显示

```javascript
const buildPipelineDetail = () => {
  const lines = ['', pc.gray('─'.repeat(52))];
  
  PIPELINES.forEach((p, i) => {
    lines.push(`  ${pc.cyan(num)}   ${p.emoji} ${pc.white(name)}`);
    lines.push(`       ${pc.gray(p.tagline)}`);
    lines.push(`       ${pc.dim(p.description)}`);
    lines.push(pc.gray('─'.repeat(52)));
  });
  
  return lines.join('\n');
};
```

---

## 4. 设计验收

### 4.1 与 PRD 对照检查

| PRD 功能 | 设计实现 | 状态 |
|----------|----------|------|
| 交互式 CLI | @clack/prompts | ✅ |
| Pipeline 选择 | 编号/ID 双支持 | ✅ |
| 剪贴板复制 | clipboardy | ✅ |
| 目标项目支持 | 条件显示 | ✅ |
| 错误处理 | validate 验证 | ✅ |

### 4.2 设计稿还原度目标

- **CLI 文本还原度**：≥ 95%
- **交互流程完整度**：100%
- **错误处理覆盖度**：≥ 90%

### 4.3 用户体验目标

| 指标 | 目标值 |
|------|--------|
| 新用户上手时间 | < 5 分钟 |
| 单次操作时间 | < 30 秒 |
| 错误恢复率 | > 95% |

---

## 5. 设计交付物

### 5.1 设计系统清单

| 组件 | 状态 | 说明 |
|------|------|------|
| Logo | ✅ 已实现 | picocolors 样式 |
| 列表选项 | ✅ 已实现 | @clack/prompts select |
| 文本输入 | ✅ 已实现 | @clack/prompts text |
| 加载动画 | ✅ 已实现 | @clack/prompts spinner |
| 确认提示 | ✅ 已实现 | @clack/prompts confirm |
| 成功提示 | ✅ 已实现 | console.log + 颜色 |
| 错误提示 | ✅ 已实现 | validate + cancel |

### 5.2 页面清单

| 页面 | 路径 | 状态 |
|------|------|------|
| 主界面 | auto.js | ✅ |
| Pipeline 详情 | pipelines.js | ✅ |
| 工作流生成 | workflows/*.js | ✅ |

### 5.3 后续优化建议

**可以做的优化 (P2)**：
- 添加进度条显示
- 支持颜色主题切换（亮/暗）
- 添加快捷键支持
- 支持配置文件自定义 Pipeline
- 添加 `--json` 输出模式

---

## 6. 下一步背景信息

**背景信息摘要（传递给下一步）：**

> creat-workflow CLI 工具已实现完整的交互式界面，使用 @clack/prompts 实现交互，picocolors 实现着色。下一步需要验证技术实现是否满足当前需求，并考虑代码架构优化和可扩展性增强。
