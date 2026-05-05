# Test Coverage Analyzer - 测试覆盖率分析器

## 用途说明

Test Coverage Analyzer 用于分析代码测试覆盖率，生成详细的覆盖率报告，帮助识别测试盲区。

## 核心能力

- **行覆盖率**：统计代码行覆盖比例
- **分支覆盖率**：分析条件分支覆盖
- **函数覆盖率**：统计函数调用覆盖
- **报告生成**：生成 HTML/JSON 报告
- **趋势分析**：跟踪覆盖率变化趋势

## 使用方式

```
请使用 test-coverage-analyzer 分析覆盖率
阈值：[percentage]
报告格式：[html/json/markdown]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| threshold | number | 否 | 80 | 覆盖率阈值 |
| format | string | 否 | html | 报告格式 |
| projectPath | string | 否 | . | 项目路径 |

## 使用示例

```javascript
import { CoverageAnalyzer } from 'test-coverage-analyzer';

const analyzer = new CoverageAnalyzer({
  projectPath: './src',
  threshold: 80,
  reporters: ['html', 'json', 'lcov']
});

// 运行测试并收集覆盖率
await analyzer.runWithCoverage('npm test');

// 生成报告
const report = await analyzer.generateReport();
console.log(`总覆盖率: ${report.totalCoverage}%`);
console.log(`行覆盖率: ${report.lineCoverage}%`);
console.log(`分支覆盖率: ${report.branchCoverage}%`);

// 获取未覆盖的代码
const uncovered = analyzer.getUncoveredLines();
console.log('未覆盖文件:', uncovered);

// 检查是否达标
if (analyzer.isThresholdMet()) {
  console.log('覆盖率达标 ✅');
} else {
  console.log('覆盖率未达标 ❌');
  const suggestions = analyzer.getSuggestions();
  console.log('改进建议:', suggestions);
}
```

## 最佳实践

1. **关注分支**：分支覆盖比行覆盖更重要
2. **增量分析**：只关注变更代码的覆盖
3. **设定目标**：根据项目设定合理阈值
4. **持续监控**：将覆盖率纳入 CI
5. **测试质量**：避免无意义的覆盖率刷分
