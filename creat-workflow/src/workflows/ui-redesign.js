'use strict';

/**
 * UI 改版 v2.0 工作流
 * 多 Agent 协作 UI 改版，6步完整精美界面重设计
 */
function uiRedesignWorkflow(taskBackground, targetProject = '') {
  const timestamp = new Date().toISOString().split('T')[0];
  const outputDir = targetProject ? `${targetProject}/UI-REDESIGN/${timestamp}/` : `UI-REDESIGN/${timestamp}/`;

  return `# Auto-Pilot 工作流指令

**任务背景**：${taskBackground}

**Pipeline**：UI改版 v2.0（多Agent协作）

---

## pm-agent 调度规则

> UI 改版必须遵循的执行顺序：
> 1. **market-agent** → 市场洞察与竞品分析
> 2. **product-agent** → 产品需求与定位
> 3. **ui-ux-agent** → UI 设计系统
> 4. **ui-ux-agent** → UI 思维图与方案
> 5. **frontend-agent** → 前端实现
> 6. **pm-agent** → 项目管理与实施

---

## 步骤 1/6：市场与竞品分析（market-agent 主导）

**目标**：深度解析市场格局，识别竞品 UI 特点，发现改版机会点

**背景信息**：${taskBackground}

### 1.1 竞品识别

请对以下竞品进行深度 UI 分析：

| 竞品 | 核心功能 | UI 特点 | 差异化 |
|------|----------|---------|--------|
| ClawdHub | Agent Skills 市场 | 卡片式布局 | 开源生态 |
| Cursor | AI 代码编辑 | 深色主题 | AI First |
| MCP Studio | MCP 工具管理 | 简洁高效 | 轻量设计 |
| GitHub | 代码托管 | 经典布局 | 社区丰富 |

### 1.2 UI 分析矩阵

请从以下维度评估竞品：

| 维度 | ClawdHub | Cursor | MCP Studio | GitHub |
|------|----------|--------|------------|--------|
| 视觉风格 | | | | |
| 布局结构 | | | | |
| 色彩系统 | | | | |
| 动效体验 | | | | |
| 响应式设计 | | | | |
| 组件质量 | | | | |

### 1.3 设计趋势研究

识别当前主流设计趋势：

- **视觉风格**：现代简约、玻璃态、渐变、微阴影
- **色彩方案**：深色模式、渐变色板、语义色
- **动效系统**：微交互、过渡动画、反馈提示
- **布局趋势**：弹性网格、响应式断点、移动优先

### 1.4 机会点识别

基于竞品分析，识别以下机会：

**差异化机会**：
- 独特的视觉风格定位
- 创新的交互体验
- 更高效的浏览体验

**借鉴点**：
- 竞品优秀设计实践
- 行业最佳实践
- 用户反馈驱动的优化

---

## 步骤 2/6：产品需求与定位（product-agent 主导）

**目标**：深度解读改版需求，明确产品定位和设计目标

**背景信息**：UI改版 v2.0，目标项目：${targetProject || '未指定'}

### 2.1 需求深度解读

**原始需求**：
${taskBackground}

**需求拆解**：

| 需求类型 | 具体内容 | 设计响应 |
|----------|----------|----------|
| 功能需求 | | |
| 体验需求 | | |
| 性能需求 | | |
| 兼容需求 | | |

### 2.2 产品定位

**一句话定位**：[描述产品的核心价值和差异化]

**核心价值主张**：

| 价值维度 | 描述 | 设计体现 |
|----------|------|----------|
| 效率 | 快速找到目标 | 高效的导航和搜索 |
| 美观 | 赏心悦目 | 现代视觉风格 |
| 易用 | 直观操作 | 清晰的交互反馈 |

### 2.3 目标用户画像

| 维度 | 描述 |
|------|------|
| **职业** | 前端开发者、UI设计师 |
| **场景** | 浏览技能、查看详情、收藏管理 |
| **痛点** | 信息过载、查找困难、体验不一致 |
| **期望** | 高效、美观、一致的体验 |

### 2.4 设计目标量化

| 目标 | 当前 | 目标 | 衡量指标 |
|------|------|------|----------|
| 视觉满意度 | - | +30% | 用户调研 |
| 任务完成率 | - | +20% | 转化漏斗 |
| 页面加载时间 | - | < 2s | Lighthouse |
| 骨架屏覆盖率 | - | 100% | 代码审查 |

### 2.5 MVP 范围定义

| 类型 | 内容 | 优先级 |
|------|------|--------|
| **必须做 (P0)** | 核心页面重构、组件库更新、设计系统 | P0 |
| **应该做 (P1)** | 动画效果、空状态优化、Toast集成 | P1 |
| **可以做 (P2)** | 主题切换、深色模式、高级动效 | P2 |

---

## 步骤 3/6：UI 设计系统（ui-ux-agent 主导）

**目标**：建立完整的设计系统，确保 UI 一致性和可扩展性

**背景信息**：UI改版 v2.0 设计系统，包含色彩、字体、间距、组件规范

### 3.1 色彩系统 v2.0

#### 主色板（渐变+纯色）

\`\`\`css
/* 品牌主色 */
--color-primary: #6366F1;        /* Indigo 600 */
--color-primary-hover: #4F46E5;  /* Indigo 700 */
--color-primary-light: #EEF2FF;  /* Indigo 50 */

/* 强调色 */
--color-accent: #22D3EE;         /* Cyan 400 */
--color-accent-hover: #06B6D4;   /* Cyan 500 */

/* 功能色 */
--color-success: #10B981;        /* Emerald 500 */
--color-warning: #F59E0B;        /* Amber 500 */
--color-error: #EF4444;          /* Red 500 */
--color-info: #3B82F6;           /* Blue 500 */

/* 中性色 */
--color-gray-50: #F9FAFB;
--color-gray-100: #F3F4F6;
--color-gray-200: #E5E7EB;
--color-gray-300: #D1D5DB;
--color-gray-400: #9CA3AF;
--color-gray-500: #6B7280;
--color-gray-600: #4B5563;
--color-gray-700: #374151;
--color-gray-800: #1F2937;
--color-gray-900: #111827;
\`\`\`

#### 渐变色板

\`\`\`css
/* 渐变方案 */
--gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--gradient-hero: linear-gradient(135deg, #667eea 0%, #f093fb 50%, #f5576c 100%);
--gradient-glass: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);

/* 背景渐变 */
--bg-gradient: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
--bg-card-hover: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
\`\`\`

#### 语义色映射

| 语义 | 浅色模式 | 深色模式 |
|------|----------|----------|
| 背景 | #FFFFFF | #111827 |
| 表面 | #F9FAFB | #1F2937 |
| 边框 | #E5E7EB | #374151 |
| 文字主 | #111827 | #F9FAFB |
| 文字次 | #6B7280 | #9CA3AF |

### 3.2 字体系统

#### 字体栈

\`\`\`css
/* 英文 */
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

/* 中文 */
--font-mono: 'JetBrains Mono', 'Fira Code', Consolas, monospace;

/* 字号阶梯 */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */

/* 字重 */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;

/* 行高 */
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
\`\`\`

### 3.3 间距系统

#### 4px 基准网格

\`\`\`css
--space-0: 0;
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
--space-24: 6rem;     /* 96px */
\`\`\`

### 3.4 圆角与阴影

#### 圆角规范

\`\`\`css
/* 圆角 */
--radius-none: 0;
--radius-sm: 0.25rem;      /* 4px */
--radius-md: 0.5rem;       /* 8px */
--radius-lg: 0.75rem;      /* 12px */
--radius-xl: 1rem;         /* 16px */
--radius-2xl: 1.5rem;      /* 24px */
--radius-full: 9999px;      /* 圆形 */

/* 阴影层级 */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
--shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
--shadow-inner: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);

/* 玻璃态阴影 */
--shadow-glass: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
--shadow-glow: 0 0 20px rgba(99, 102, 241, 0.3);
\`\`\`

### 3.5 动效系统

\`\`\`css
/* 过渡时长 */
--duration-fast: 100ms;     /* 快速过渡 */
--duration-normal: 200ms;    /* 常规过渡 */
--duration-slow: 300ms;      /* 页面动效 */
--duration-slower: 500ms;    /* 慢速动效 */

/* 缓动函数 */
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);  /* 弹性动效 */

/* 动画关键帧 */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
\`\`\`

### 3.6 组件规范

#### Button 组件

| 状态 | 样式描述 |
|------|----------|
| default | 背景色填充，白色文字 |
| hover | 背景加深，阴影提升 |
| active | 轻微缩小 (scale: 0.98) |
| disabled | 50% 透明度，禁止光标 |
| loading | 显示旋转图标，禁止点击 |

#### Card 组件

| 属性 | 值 |
|------|---|
| 内边距 | 24px |
| 圆角 | 16px (radius-xl) |
| 阴影 | shadow-sm |
| hover 阴影 | shadow-lg |
| hover 边框 | indigo-200 |
| hover 变换 | translateY(-4px) |

#### Input 组件

| 状态 | 样式描述 |
|------|----------|
| default | 灰色边框，浅灰背景 |
| focus | indigo 主色边框，ring 效果 |
| error | 红色边框，错误提示文字 |
| disabled | 降低透明度，禁止输入 |

---

## 步骤 4/6：UI 思维图与改版方案（ui-ux-agent 主导）

**目标**：制定详细的改版方案，包括页面结构和交互设计

**背景信息**：UI改版 v2.0，包含首页、列表页、详情页、分类页

### 4.1 UI 思维图

#### 整体架构思维图

\`\`\`mermaid
mindmap
  root((UI 改版))
    设计语言
      视觉风格
        现代简约
        玻璃态设计
        微妙渐变
      色彩系统
        主色: #6366F1
        强调: #22D3EE
        背景层次
      动效系统
        微交互
        过渡动画
        反馈提示
    组件重构
      卡片组件
        悬停效果
        状态变化
        加载骨架
      导航组件
        面包屑
        侧边栏
        标签页
      交互组件
        按钮组
        输入框
        选择器
    页面优化
      首页
        Hero区域
        快捷入口
        特色展示
      列表页
        网格布局
        筛选排序
        分页组件
      详情页
        信息架构
        操作区域
        相关推荐
\`\`\`

#### 交互流程思维图

\`\`\`mermaid
flowchart TB
    subgraph 用户流程
        A[用户进入] --> B{是否有目标}
        B -->|有| C[搜索/筛选]
        B -->|无| D[浏览推荐]
        C --> E[查看详情]
        D --> E
        E --> F[执行操作]
        F --> G{操作结果}
        G -->|成功| H[Toast反馈]
        G -->|失败| I[错误提示]
        H --> J[下一步引导]
        I --> K[重试/返回]
    end
\`\`\`

### 4.2 页面改版方案

#### 首页 Hero 区域

**改版前**：静态文字介绍
**改版后**：渐变背景 + 动态标语 + CTA按钮

\`\`\`tsx
const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      {/* 渐变背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500" />
      
      {/* 装饰性光斑 */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-white/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
      
      {/* 内容 */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-5xl font-bold text-white mb-6">
          发现、分享、提升你的开发技能
        </h1>
        <p className="text-xl text-white/90 mb-8">
          汇聚全球优质 AI Agent Skills，构建你的智能工具箱
        </p>
        
        {/* 智能搜索栏 */}
        <div className="max-w-2xl mx-auto">
          <SmartSearch />
        </div>
      </div>
    </section>
  );
};
\`\`\`

#### Skills 列表页

**改版要点**：
- 高级筛选栏（分类、排序、视图切换）
- 骨架屏加载状态
- 空状态引导
- 分页组件优化

#### Skill 详情页

**改版要点**：
- 面包屑导航
- 左侧信息区（描述、安装说明、参数）
- 右侧操作面板（安装、收藏、标签）
- 相关推荐

### 4.3 状态反馈设计

| 状态 | 组件 | 设计要点 |
|------|------|----------|
| 加载中 | Skeleton | 脉冲动画，模拟内容结构 |
| 空状态 | EmptyState | 友好插图 + 操作引导 |
| 错误 | ErrorBoundary | 错误提示 + 重试按钮 |
| 成功 | Toast | 绿色勾选 + 自动消失 |
| 失败 | Toast | 红色叉号 + 操作提示 |

---

## 步骤 5/6：前端实现（frontend-agent 主导）

**目标**：按设计规范逐步实现组件和页面

**背景信息**：React 18 + TypeScript + Tailwind CSS + TanStack Query

### 5.1 项目结构

\`\`\`
src/
├── components/
│   ├── ui/                  # 基础 UI 组件
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Skeleton.tsx
│   │   ├── EmptyState.tsx
│   │   ├── Toast.tsx (Sonner)
│   │   └── ErrorBoundary.tsx
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   └── skills/
│       ├── SkillCard.tsx
│       └── SkillGrid.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── SkillsPage.tsx
│   └── SkillDetailPage.tsx
├── hooks/
│   └── useDebounce.ts
└── lib/
    ├── toast.ts
    └── utils.ts (cn函数)
\`\`\`

### 5.2 核心组件实现

#### Button 组件

\`\`\`tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

// 使用 Tailwind CSS
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', loading, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={loading}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium",
          "transition-all duration-200",
          "focus:outline-none focus:ring-2",
          "disabled:cursor-not-allowed",
          "active:scale-[0.98]",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : children}
      </button>
    );
  }
);
\`\`\`

#### Skeleton 组件

\`\`\`tsx
const Skeleton = ({ className }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200",
      "bg-[length:200%_100%]",
      "rounded-lg",
      className
    )}
  />
);

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl border p-6">
    <div className="flex items-start gap-4">
      <Skeleton className="w-12 h-12 rounded-xl" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  </div>
);
\`\`\`

#### Toast 集成（Sonner）

\`\`\`tsx
import { Toaster } from 'sonner';

// App.tsx
<Toaster
  position="top-right"
  toastOptions={{
    style: {
      background: 'white',
      border: '1px solid #e5e7eb',
    },
  }}
/>

// 使用
import { toast } from 'sonner';

toast.success('安装成功！');
toast.error('安装失败，请重试');
toast.loading('正在加载...');
\`\`\`

### 5.3 编码规范检查清单

\`\`\`
□ 组件使用 forwardRef + displayName
□ 使用 cn() 工具函数合并类名
□ 所有 Props 有 TypeScript 类型
□ 错误处理完善（try-catch）
□ loading 状态禁用交互
□ 动画使用 CSS 而非 JS
□ 响应式使用 Tailwind 断点
□ 组件可复用、可测试
\`\`\`

---

## 步骤 6/6：项目管理与实施（pm-agent 主导）

**目标**：制定详细的实施计划，确保改版顺利上线

**背景信息**：UI改版 v2.0 完整实施方案

### 6.1 团队组成

| 角色 | 人数 | 职责 |
|------|------|------|
| 前端开发 | 2 | 组件开发、页面重构 |
| UI/UX 设计师 | 1 | 设计规范、交互设计 |
| 测试工程师 | 1 | 测试用例、回归测试 |
| 产品经理 | 1 | 需求确认、验收 |

### 6.2 分阶段计划

#### 第一阶段：基础建设（Week 1-2）

| 任务 | 工期 | 交付物 |
|------|------|--------|
| 设计系统定义 | 3天 | Design System 文档 |
| 组件库搭建 | 5天 | Button/Card/Input 组件 |
| Toast 系统 | 2天 | Sonner 集成 |
| ErrorBoundary | 1天 | 全局错误处理 |
| Skeleton 开发 | 2天 | 骨架屏组件 |

#### 第二阶段：页面重构（Week 3-4）

| 任务 | 工期 | 交付物 |
|------|------|--------|
| 首页 Hero 重构 | 3天 | 渐变背景 + 搜索 |
| 列表页筛选 | 2天 | 筛选栏 + 视图切换 |
| 详情页优化 | 3天 | 操作面板 + 面包屑 |
| 分类页优化 | 2天 | 分类卡片 |

#### 第三阶段：优化完善（Week 5-6）

| 任务 | 工期 | 交付物 |
|------|------|--------|
| 动画效果 | 3天 | 页面过渡 + 微交互 |
| 响应式适配 | 3天 | 移动端适配 |
| 性能优化 | 2天 | 首屏优化 |
| 集成测试 | 3天 | 测试报告 |

#### 第四阶段：上线发布（Week 7）

| 任务 | 工期 | 交付物 |
|------|------|--------|
| 灰度发布 | 1天 | 5% 流量 |
| 监控配置 | 1天 | 监控大盘 |
| 全量发布 | 1天 | 线上运行 |
| 上线总结 | 1天 | 复盘文档 |

### 6.3 里程碑

| 里程碑 | 日期 | 交付物 |
|--------|------|--------|
| M1 设计系统完成 | Week 1 | 完整设计规范 |
| M2 组件库完成 | Week 2 | 可用组件 |
| M3 页面重构完成 | Week 4 | 完整页面 |
| M4 测试完成 | Week 6 | 测试报告 |
| M5 上线完成 | Week 7 | 线上运行 |

### 6.4 风险评估

| 风险 | 影响 | 概率 | 应对措施 |
|------|------|------|----------|
| 设计评审延期 | 高 | 中 | 提前预约，预留 buffer |
| 组件复杂度超预期 | 中 | 中 | 渐进式开发 |
| 测试资源不足 | 中 | 低 | 自动化测试补充 |
| 上线后用户反馈 | 中 | 高 | 灰度发布 + 快速响应 |

### 6.5 质量标准

| 指标 | 目标 | 衡量方式 |
|------|------|----------|
| 设计还原度 | ≥ 95% | 设计稿对比 |
| 组件覆盖率 | 100% | 代码审查 |
| 骨架屏覆盖率 | 100% | 加载场景检查 |
| 首屏加载时间 | < 2s | Lighthouse |
| 测试通过率 | ≥ 95% | CI/CD |

---

## 产出文件结构

请在目标项目中创建以下文件：

\`\`\`
${outputDir}
├── 01-COMPETITOR-ANALYSIS.md   # 市场与竞品分析
├── 02-PRODUCT-REQUIREMENTS.md   # 产品需求与定位
├── 03-DESIGN-SYSTEM.md         # UI 设计系统
├── 04-UI-BLUEPRINT.md          # UI 思维图与改版方案
├── 05-IMPLEMENTATION.md         # 前端实现代码
├── 06-PROJECT-PLAN.md          # 项目管理计划
└── EXECUTIVE-SUMMARY.md        # 执行摘要
\`\`\`

---

*由 creat auto 生成 | UI改版 v2.0*
*生成时间：${timestamp}*
`;
}

module.exports = { uiRedesignWorkflow };
