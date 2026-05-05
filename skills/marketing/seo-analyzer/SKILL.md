# SEO Analyzer - SEO 分析工具

## 用途说明

SEO Analyzer 用于分析网页的 SEO 优化情况，提供改进建议，帮助提升搜索引擎排名。

## 核心能力

- **页面分析**：分析页面 SEO 元素
- **关键词分析**：分析关键词密度和分布
- **竞品对比**：与竞品 SEO 对比
- **建议生成**：生成优化建议
- **报告导出**：导出分析报告

## 使用方式

```
请使用 seo-analyzer 分析页面
关键词：[keyword]
深度：[basic/deep]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| url | string | 是 | - | 分析的 URL |
| keywords | array | 否 | [] | 目标关键词 |
| depth | string | 否 | basic | 分析深度 |

## 使用示例

```javascript
import { SEOAnalyzer } from 'seo-analyzer';

const analyzer = new SEOAnalyzer({
  depth: 'deep'
});

const result = await analyzer.analyze('https://example.com', {
  keywords: ['产品管理', 'SaaS工具']
});

console.log('SEO 评分:', result.score);
console.log('问题列表:', result.issues);

// 分类问题
const critical = result.issues.filter(i => i.level === 'critical');
const warnings = result.issues.filter(i => i.level === 'warning');
const infos = result.issues.filter(i => i.level === 'info');

// 生成报告
const report = analyzer.generateReport(result);
await analyzer.exportReport(report, './seo-report.md');

// 详细分析
const meta = result.analyzeMeta();
const content = result.analyzeContent();
const technical = result.analyzeTechnical();
const backlinks = result.analyzeBacklinks();
```

## 最佳实践

1. **内容为王**：高质量内容是 SEO 核心
2. **关键词策略**：自然使用关键词
3. **技术优化**：确保网站可抓取
4. **移动优先**：移动端体验优化
5. **持续监测**：定期分析 SEO 效果
