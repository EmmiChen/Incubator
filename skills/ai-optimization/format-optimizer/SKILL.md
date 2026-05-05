# Response Format Optimizer

响应格式优化器，统一和规范化AI输出格式。

## 用途
- 标准化JSON输出格式
- 规范化Markdown结构
- 统一错误响应格式
- 格式化代码块输出

## 使用方法

### 1. 配置格式化规则
```javascript
const optimizer = new ResponseFormatOptimizer({
  jsonStyle: 'pretty',      // pretty | minified
  markdownHeading: true,
  codeBlockLang: true,
  errorFormat: 'standard'
});
```

### 2. 格式化响应
```javascript
const formatted = optimizer.format(rawResponse, {
  type: 'json',
  indent: 2
});
```

### 3. 验证格式
```javascript
const isValid = optimizer.validate(formatted, {
  schema: jsonSchema,
  strict: false
});
```

## 输出模板

### JSON响应模板
```json
{
  "code": 0,
  "message": "success",
  "data": {},
  "meta": {
    "timestamp": "ISO8601",
    "version": "1.0"
  }
}
```

### 错误响应模板
```json
{
  "code": 400,
  "message": "错误描述",
  "error": {
    "type": "ValidationError",
    "details": []
  }
}
```

## 触发关键词
- "格式化输出"
- "响应格式"
- "JSON规范化"
- "输出模板"
