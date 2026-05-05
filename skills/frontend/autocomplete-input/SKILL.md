# Autocomplete Input - 自动完成输入框

## 用途说明

Autocomplete Input（自动完成输入框）在用户输入时提供建议选项，支持本地数据和远程 API，适用于搜索框、地址输入等场景。

## 核心能力

- **实时建议**：输入时实时显示建议
- **模糊匹配**：支持模糊搜索匹配
- **远程搜索**：支持异步获取建议
- **高亮匹配**：高亮显示匹配的字符
- **键盘导航**：支持上下键选择建议

## 使用方式

```
请使用 autocomplete-input 创建搜索输入框
数据源：[本地数组/API]
匹配方式：[contains/prefix/fuzzy]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| source | array/function | 是 | - | 数据源 |
| matchType | string | 否 | contains | 匹配方式 |
| debounce | number | 否 | 300 | 防抖时间 |
| highlight | boolean | 否 | true | 高亮匹配 |

## 使用示例

```jsx
import { Autocomplete } from 'autocomplete-input';

<Autocomplete
  source={(query) => fetchSuggestions(query)}
  placeholder="搜索..."
  debounce={300}
  highlight
  onSelect={(item) => handleSelect(item)}
/>
```

## 最佳实践

1. **防抖处理**：避免频繁请求
2. **空状态处理**：无结果时友好提示
3. **加载状态**：远程搜索时显示加载
4. **键盘支持**：完整的键盘操作
5. **高亮显示**：帮助用户识别匹配内容
