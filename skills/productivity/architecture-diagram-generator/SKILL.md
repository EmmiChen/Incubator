# Architecture Diagram Generator

架构图生成器，自动生成系统架构图和C4模型图。

## 用途
- 自动生成 C4 架构图
- 绘制组件关系图
- 生成部署架构图
- 导出多种格式（PNG/SVG/Mermaid）

## 使用方法

### 1. 定义系统结构
```yaml
system:
  name: "电商系统"
  type: "web_application"
  
components:
  - name: "Web前端"
    type: "frontend"
    technology: "React"
    
  - name: "API网关"
    type: "gateway"
    technology: "Kong"
    
  - name: "订单服务"
    type: "microservice"
    technology: "Node.js"
```

### 2. 生成架构图
```javascript
const generator = new ArchitectureDiagramGenerator();
const diagram = await generator.generate(systemDefinition, {
  level: 'C4',
  format: 'mermaid'
});
```

### 3. 导出格式
```javascript
await generator.export(diagram, {
  format: 'svg',
  theme: 'dark',
  scale: 2
});
```

## C4 层级

| 层级 | 说明 |
|------|------|
| Context | 系统上下文 |
| Container | 容器/应用 |
| Component | 组件 |
| Code | 代码细节 |

## 触发关键词
- "架构图"
- "C4模型"
- "系统结构"
- "组件图"
- "部署图"
