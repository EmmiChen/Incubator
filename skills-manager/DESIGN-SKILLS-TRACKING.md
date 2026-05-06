# Skills Manager v4.0 设计系统 - 追踪模块

> 基于 Design System v3.0 扩展

## 1. 追踪模块设计规范

### 1.1 色彩扩展

```css
/* 追踪专用色彩 */
--tracking-primary: #10b981;     /* 翠绿色 - 追踪主题色 */
--tracking-secondary: #06b6d4;  /* 青色 - 辅助色 */
--tracking-accent: #f59e0b;     /* 琥珀色 - 强调色 */

/* 状态色彩 */
--status-success: #22c55e;      /* 成功 */
--status-warning: #f59e0b;      /* 警告 */
--status-error: #ef4444;        /* 错误 */
--status-info: #3b82f6;         /* 信息 */

/* 图表色彩 */
--chart-blue: #3b82f6;
--chart-green: #22c55e;
--chart-yellow: #eab308;
--chart-purple: #a855f7;
--chart-orange: #f97316;
```

### 1.2 统计卡片设计

```
┌────────────────────────────────────────┐
│  ┌────┐                                │
│  │ 📊 │  主图标 (48x48)                 │
│  └────┘                                │
│                                        │
│  1,234                                 │  ← 数值 (32px, bold)
│  总调用次数                             │  ← 标签 (14px)
│                                        │
│  ↑ 12.5% vs 上周期                     │  ← 变化趋势
└────────────────────────────────────────┘
```

### 1.3 图表规范

| 图表类型 | 用途 | 配色 |
|----------|------|------|
| 折线图 | 使用趋势 | `chart-blue` |
| 柱状图 | 排行对比 | `chart-green` |
| 饼图 | 占比分析 | 渐变色系 |
| 仪表盘 | 效果指标 | 红→黄→绿 |

## 2. 组件设计

### 2.1 StatsCard 变体

```tsx
// 变体类型
type StatsCardVariant = 'default' | 'trend' | 'gauge';

// 默认卡片
<StatsCard 
  icon={<TrendingUp />}
  value={1234}
  label="总调用次数"
  trend={{ value: 12.5, direction: 'up' }}
/>

// 仪表盘卡片
<StatsCard
  variant="gauge"
  value={98.5}
  max={100}
  label="成功率"
  color="success"
/>

// 趋势卡片
<StatsCard
  variant="trend"
  data={usageData}
  label="使用趋势"
/>
```

### 2.2 TopSkillsTable 设计

```
┌──────────────────────────────────────────────────────────────────┐
│ 排名  │  Skill 名称        │  调用次数  │  成功率  │  满意度  │ 操作 │
├───────┼───────────────────┼────────────┼──────────┼───────────┼─────┤
│  🥇 1 │ frontend-agent    │    1,234   │   98.5%  │  ⭐4.9   │ 查看 │
│  🥈 2 │ ai-ml-agent       │      987   │   95.2%  │  ⭐4.7   │ 查看 │
│  🥉 3 │ devops-agent      │      756   │   99.1%  │  ⭐4.8   │ 查看 │
└──────────────────────────────────────────────────────────────────┘
```

### 2.3 效果仪表盘

```
     ╭──────────────╮
    ╱                ╲
   │    ████████░░   │  ← 进度条
   │      85%        │
   │                 │
    ╲                ╱
     ╰──────────────╯

  效果评分: 85/100
  ████████░░░░░░░░░░░░░
```

## 3. 交互动效

### 3.1 卡片入场动画

```css
.stats-card {
  animation: slideUp 0.3s ease-out;
  animation-fill-mode: both;
}

.stats-card:nth-child(1) { animation-delay: 0ms; }
.stats-card:nth-child(2) { animation-delay: 100ms; }
.stats-card:nth-child(3) { animation-delay: 200ms; }
.stats-card:nth-child(4) { animation-delay: 300ms; }

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### 3.2 数值变化动画

```css
.stat-value {
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.stat-value.increased {
  color: var(--status-success);
  transform: scale(1.1);
}

.stat-value.decreased {
  color: var(--status-error);
}
```

## 4. 响应式策略

| 断点 | 布局 | 卡片网格 |
|------|------|----------|
| < 640px | 单列 | 1 列 |
| 640-1024px | 双列 | 2 列 |
| 1024-1280px | 三列 | 3 列 |
| > 1280px | 四列 | 4 列 |

---

**文档版本**: v1.0
**扩展自**: Design System v3.0
**更新时间**: 2026-05-06
