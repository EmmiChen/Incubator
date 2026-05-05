# Code Editor - 代码编辑器组件

## 用途说明

Code Editor（代码编辑器组件）提供代码编辑功能，支持语法高亮、自动补全、多语言支持，适用于在线 IDE、代码演示等场景。

## 核心能力

- **语法高亮**：支持 100+ 种语言
- **自动补全**：代码智能提示
- **多光标编辑**：同时编辑多处
- **代码折叠**：支持代码块折叠
- **主题支持**：多种代码主题切换

## 使用方式

```
请使用 code-editor 创建代码编辑器
语言：[javascript/python/go...]
主题：[monokai/dracula/vs-dark]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| language | string | 否 | javascript | 编程语言 |
| theme | string | 否 | vs-dark | 编辑器主题 |
| value | string | 否 | '' | 初始代码 |
| readOnly | boolean | 否 | false | 是否只读 |

## 使用示例

```jsx
import { CodeEditor } from 'code-editor';

<CodeEditor
  language="typescript"
  theme="monokai"
  value={code}
  onChange={(code) => setCode(code)}
  options={{
    minimap: { enabled: true },
    fontSize: 14,
    lineNumbers: 'on'
  }}
/>
```

## 最佳实践

1. **性能优化**：大文件使用虚拟化
2. **按需加载**：语言支持按需加载
3. **主题一致**：与应用主题保持一致
4. **无障碍**：屏幕阅读器支持
5. **安全考虑**：沙箱执行用户代码
