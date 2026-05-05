# OKR Tracker - OKR 目标跟踪器

## 用途说明

OKR Tracker 用于创建和管理 OKR（目标与关键结果），跟踪目标进度并提供可视化报告。

## 核心能力

- **目标创建**：创建公司和个人 OKR
- **进度跟踪**：实时跟踪关键结果进度
- **评分系统**：自动计算 OKR 评分
- **历史记录**：保留历史 OKR 记录
- **报告生成**：生成 OKR 进度报告

## 使用方式

```
请使用 okr-tracker 创建 OKR
周期：[quarter/year]
层级：[company/team/individual]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| cycle | string | 否 | quarter | OKR 周期 |
| level | string | 否 | team | OKR 层级 |
| startDate | string | 否 | today | 开始日期 |

## 使用示例

```markdown
import { OKRTracker } from 'okr-tracker';

const tracker = new OKRTracker({
  cycle: 'quarter',
  level: 'team'
});

// 创建目标
const objective = tracker.createObjective({
  id: 'obj-1',
  title: '打造行业领先的产品',
  owner: '产品团队',
  weight: 30
});

// 添加关键结果
tracker.addKeyResult(objective.id, {
  id: 'kr-1',
  title: 'NPS 净推荐值达到 50',
  metric: 'nps',
  startValue: 30,
  targetValue: 50,
  currentValue: 42
});

tracker.addKeyResult(objective.id, {
  id: 'kr-2',
  title: '用户留存率提升至 40%',
  metric: 'retention',
  startValue: 25,
  targetValue: 40,
  currentValue: 35
});

// 更新进度
tracker.updateProgress('kr-1', 45);

// 生成报告
const report = tracker.generateReport();
console.log(report.score); // 0.75
```

## 最佳实践

1. **对齐性**：个人 OKR 与团队对齐
2. **可衡量**：关键结果必须可量化
3. **挑战性**：设定有挑战性的目标
4. **定期回顾**：每周检查进度
5. **透明沟通**：OKR 全公司可见
