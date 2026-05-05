# Product Roadmap Generator - 产品路线图生成器

## 用途说明

Product Roadmap Generator 用于根据产品愿景、目标和待办事项自动生成产品路线图，以可视化的方式展示产品发展规划。

## 核心能力

- **目标对齐**：将功能与产品目标关联
- **时间规划**：按季度/月度规划发布
- **依赖管理**：管理功能间的依赖关系
- **可视化输出**：生成多种格式的路线图
- **优先级排序**：基于价值/工作量排序

## 使用方式

```
请使用 product-roadmap-generator 生成路线图
时间范围：[quarter/year]
粒度：[epic/feature/story]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| timeframe | string | 否 | quarter | 时间范围 |
| granularity | string | 否 | feature | 规划粒度 |
| objectives | array | 否 | [] | 产品目标 |

## 使用示例

```markdown
import { ProductRoadmap } from 'product-roadmap-generator';

const roadmap = new ProductRoadmap({
  timeframe: 'year',
  granularity: 'feature'
});

// 添加产品目标
roadmap.addObjective({
  id: 'obj-1',
  title: '提升用户留存',
  metrics: { target: '30%', current: '20%' }
});

// 添加功能
roadmap.addFeature({
  id: 'f-1',
  title: '个性化推荐',
  quarter: 'Q1',
  team: '算法',
  status: 'planned',
  objectives: ['obj-1']
});

roadmap.addFeature({
  id: 'f-2',
  title: '推送优化',
  quarter: 'Q1',
  team: '产品',
  status: 'planned',
  objectives: ['obj-1']
});

// 生成路线图
const roadmap_md = roadmap.generate('markdown');
const roadmap_html = roadmap.generate('html');
roadmap.exportToFile('./roadmap.md');
```

## 最佳实践

1. **目标驱动**：功能服务于产品目标
2. **定期回顾**：根据反馈调整路线图
3. **透明沟通**：与团队和利益相关者分享
4. **灵活调整**：保持路线图的可调整性
5. **数据支撑**：用数据支持路线图决策
