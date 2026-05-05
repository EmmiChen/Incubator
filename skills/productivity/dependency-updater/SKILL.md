# Dependency Updater - 依赖更新助手

## 用途说明

Dependency Updater 用于管理和更新项目依赖，自动检查更新、安全漏洞并生成更新 PR。

## 核心能力

- **更新检查**：检查依赖最新版本
- **安全扫描**：检测已知安全漏洞
- **兼容性检查**：检查版本兼容性
- **自动更新**：自动更新依赖版本
- **PR 生成**：自动创建更新 PR

## 使用方式

```
请使用 dependency-updater 检查更新
包管理器：[npm/yarn/pnpm]
严格模式：[true/false]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| manager | string | 否 | npm | 包管理器 |
| strict | boolean | 否 | false | 严格模式 |
| security | boolean | 否 | true | 安全检查 |

## 使用示例

```javascript
import { DependencyUpdater } from 'dependency-updater';

const updater = new DependencyUpdater({
  manager: 'npm',
  security: true
});

// 检查更新
const updates = await updater.checkUpdates();
console.log('可用更新:', updates);

// 过滤更新
const major = updates.filter(u => u.type === 'major');
const minor = updates.filter(u => u.type === 'minor');
const patch = updates.filter(u => u.type === 'patch');

// 安全漏洞
const vulnerabilities = updater.getVulnerabilities();
if (vulnerabilities.length > 0) {
  console.log('发现安全漏洞:', vulnerabilities);
}

// 自动更新 minor 和 patch
await updater.update(['minor', 'patch']);

// 生成更新报告
const report = updater.generateReport();
await updater.writeReport('./dependency-report.md');

// 创建 PR
if (updates.length > 0) {
  await updater.createPR({
    title: 'chore: 更新依赖包',
    description: report,
    labels: ['dependencies', 'automated']
  });
}
```

## 最佳实践

1. **定期检查**：设置定时任务检查更新
2. **分层更新**：major 手动审核，其他自动
3. **测试验证**：更新后运行测试
4. **安全优先**：安全漏洞优先处理
5. **变更日志**：记录重要依赖变更
