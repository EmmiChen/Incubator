# Design System Generator - 设计系统生成器

## 用途说明

Design System Generator 用于创建完整的设计系统，包括设计令牌、组件库、文档站点的一站式解决方案。

## 核心能力

- **设计令牌**：生成颜色、字体、间距令牌
- **组件生成**：批量生成基础组件
- **样式生成**：生成 CSS/SCSS/Less 样式
- **文档站点**：生成 Storybook 文档
- **多框架**：支持 React、Vue、Web Components

## 使用方式

```
请使用 design-system-generator 构建设计系统
框架：[react/vue/web-components]
主题：[light/dark/custom]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| framework | string | 否 | react | 目标框架 |
| theme | string | 否 | light | 主题类型 |
| tokens | object | 否 | {} | 设计令牌 |

## 使用示例

```markdown
import { DesignSystem } from 'design-system-generator';

const ds = new DesignSystem({
  framework: 'react',
  theme: 'light',
  name: 'my-design-system'
});

// 配置设计令牌
ds.setTokens({
  colors: {
    primary: '#1890ff',
    secondary: '#52c41a',
    error: '#ff4d4f'
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    fontSize: { sm: '12px', md: '14px', lg: '16px' }
  },
  spacing: { xs: '4px', sm: '8px', md: '16px' }
});

// 生成组件
ds.generateComponent('Button', {
  variants: ['primary', 'secondary', 'text'],
  sizes: ['sm', 'md', 'lg'],
  states: ['default', 'hover', 'active', 'disabled']
});

ds.generateComponent('Input', {
  types: ['text', 'password', 'search'],
  states: ['default', 'focus', 'error', 'disabled']
});

// 生成文档
ds.generateStorybook();

// 输出
await ds.build();
```

## 最佳实践

1. **一致性**：保持视觉和交互一致性
2. **可访问性**：遵循 WCAG 标准
3. **文档完善**：提供详细的使用文档
4. **版本控制**：语义化版本管理
5. **社区参与**：收集社区反馈改进
