# Changelog Generator - 更新日志生成器

## 用途说明

Changelog Generator 用于根据 Git 提交记录自动生成规范的更新日志，支持 Conventional Commits 规范。

## 核心能力

- **Git 集成**：自动读取 Git 历史
- **规范解析**：支持 Conventional Commits
- **分组展示**：按类型/模块分组
- **版本管理**：自动检测版本变更
- **多格式输出**：Markdown、JSON、HTML

## 使用方式

```
请使用 changelog-generator 生成更新日志
规范：[conventional/angular]
起始版本：[v1.0.0]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| convention | string | 否 | conventional | 提交规范 |
| from | string | 否 | v0.0.0 | 起始版本 |
| to | string | 否 | HEAD | 结束版本 |
| output | string | 否 | markdown | 输出格式 |

## 使用示例

```javascript
import { ChangelogGenerator } from 'changelog-generator';

const generator = new ChangelogGenerator({
  convention: 'conventional',
  types: {
    feat: { title: '新功能', emoji: '✨' },
    fix: { title: '问题修复', emoji: '🐛' },
    docs: { title: '文档更新', emoji: '📝' },
    style: { title: '代码格式', emoji: '💄' },
    refactor: { title: '代码重构', emoji: '♻️' }
  }
});

// 从 Git 生成
const changelog = await generator.generate({
  from: 'v1.0.0',
  to: 'v1.1.0'
});

console.log(changelog);

// 手动添加条目
generator.addEntry('feat', '用户权限管理', {
  scope: 'auth',
  author: '张三',
  PR: '#123'
});

generator.addEntry('fix', '登录页面样式问题', {
  scope: 'ui',
  author: '李四',
  PR: '#125'
});

// 输出
await generator.writeToFile('./CHANGELOG.md');
```

## 最佳实践

1. **提交规范**：团队使用统一的提交规范
2. **自动生成**：CI/CD 自动生成更新日志
3. **审核机制**：审核更新日志内容
4. **版本标注**：明确标注 breaking changes
5. **多语言支持**：支持中文和英文标签
