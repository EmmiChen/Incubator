# Grafana Dashboard Builder

Grafana 仪表板构建器，快速生成可视化监控面板。

## 用途
- 生成监控仪表板
- 配置数据源
- 创建告警规则
- 模板化配置

## 使用方法

### 1. 生成仪表板
```javascript
const builder = new GrafanaDashboardBuilder();

const dashboard = await builder.generate({
  name: 'API监控面板',
  panels: ['requests', 'latency', 'errors', 'cpu', 'memory']
});
```

### 2. 配置面板
```javascript
builder.addPanel({
  type: 'graph',
  title: '请求量',
  datasource: 'prometheus',
  query: 'sum(rate(http_requests_total[5m]))'
});
```

## 面板类型

| 类型 | 用途 |
|------|------|
| graph | 时序图 |
| stat | 统计值 |
| gauge | 仪表盘 |
| table | 表格 |
| alert list | 告警列表 |

## 触发关键词
- "Grafana"
- "仪表板"
- "dashboard"
- "监控面板"
