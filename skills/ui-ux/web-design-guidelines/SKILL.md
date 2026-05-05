# 网页设计指南 (Web Design Guidelines)

## 用途说明
Vercel 官方出品的网页设计指南技能，涵盖 100+ 条 UI/UX 规则，帮助 AI 生成符合专业标准的网页设计。自动审查布局结构、色彩对比度、可访问性和用户体验。

## 核心能力

### 1. 布局审查
- 检查页面结构的层次清晰度
- 验证元素对齐一致性（使用 8px 网格系统）
- 评估内容间距和呼吸感
- 确保视觉重量分布均衡

### 2. 可访问性分析
- 色彩对比度 ≥ WCAG AA 标准（4.5:1 普通文本，3:1 大文本）
- 语义化 HTML 结构（headings 层级、landmark 标签）
- ARIA 标签正确使用
- 键盘导航完整性

### 3. 用户体验评估
- 交互反馈（hover/active/focus 状态）
- 信息层级清晰度
- 加载状态和空状态处理
- 错误提示友好度

## 使用方法

在设计过程中，通过自然语言触发审查：
```
请帮我审查这个登录页面的设计，确保它符合 Vercel 的设计指南。
请对购物车页面进行 UX 评估，列出需要改进的地方。
检查首页的布局对齐和色彩对比度是否达标。
```

## 设计审查清单

### 布局检查
```css
/* 8px 网格系统示例 */
.container {
  padding: 24px; /* 8 * 3 */
  gap: 16px;     /* 8 * 2 */
  margin: 32px;  /* 8 * 4 */
}

.card {
  border-radius: 8px;  /* 8 * 1 */
  padding: 16px;        /* 8 * 2 */
}
```

### 色彩对比度检查
```typescript
interface ColorContrastRule {
  textColor: string;
  backgroundColor: string;
  ratio: number;     // 对比度比值
  wcagLevel: 'AA' | 'AAA';
  size: 'normal' | 'large';
}

function checkContrast(foreground: string, background: string): boolean {
  // 计算相对亮度
  const getLuminance = (hex: string) => {
    const rgb = hexToRgb(hex);
    const [r, g, b] = rgb.map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  
  const L1 = getLuminance(foreground);
  const L2 = getLuminance(background);
  const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
  
  return ratio >= 4.5; // AA 标准
}
```

### 响应式布局
```css
/* 响应式断点规范 */
:root {
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
}

/* 移动优先设计 */
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### 交互反馈示例
```css
/* 按钮交互状态 */
.button {
  transition: all 150ms ease-in-out;
  cursor: pointer;
}

.button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.button:active {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.button:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}
```

## 最佳实践

1. **移动优先**：始终从最小屏幕尺寸开始设计，再逐步增强
2. **一致性**：保持 UI 元素风格统一（圆角、阴影、颜色、字体）
3. **8px 网格**：所有间距和尺寸使用 8 的倍数
4. **减少认知负荷**：每个页面聚焦一个核心任务
5. **可访问性优先**：色彩对比度至少满足 AA 标准
6. **加载状态**：始终为数据加载提供骨架屏或 loading 指示器
7. **错误处理**：错误信息具体、可操作，不要只说"出错了"
8. **空状态**：列表/表格为空时提供引导文案和操作按钮
