# Task Dispatcher - 任务派发器

## 用途说明

Task Dispatcher 用于将复杂任务智能分解并派发到合适的 Agent，支持并行执行和依赖管理。

## 核心能力

- **任务分解**：智能分解复杂任务
- **Agent 路由**：根据任务类型路由到合适 Agent
- **并行执行**：支持多 Agent 并行工作
- **依赖管理**：处理任务间依赖关系
- **结果汇总**：收集汇总各 Agent 执行结果

## 使用方式

```
请使用 task-dispatcher 分解并派发任务
任务描述：[task-description]
并行模式：[true/false]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| description | string | 是 | - | 任务描述 |
| parallel | boolean | 否 | true | 并行模式 |
| maxConcurrency | number | 否 | 5 | 最大并发数 |
| timeout | number | 否 | 600000 | 超时时间（ms） |

## 使用示例

```javascript
import { TaskDispatcher } from 'task-dispatcher';

const dispatcher = new TaskDispatcher({
  maxConcurrency: 5,
  timeout: 600000
});

// 定义任务
const task = {
  id: 'project-setup',
  description: '开发一个电商系统',
  requirements: {
    frontend: ['Vue/React', '响应式'],
    backend: ['用户系统', '商品系统', '订单系统'],
    database: ['PostgreSQL'],
    devops: ['Docker', 'K8s']
  }
};

// 分解任务
const subtasks = await dispatcher.decompose(task);
console.log('分解为', subtasks.length, '个子任务');

// 派发任务
const results = await dispatcher.dispatch(subtasks, {
  onProgress: (subtask, status) => {
    console.log(`${subtask.id}: ${status}`);
  }
});

// 汇总结果
const summary = dispatcher.aggregate(results);
console.log('执行完成:', summary);
```

## 最佳实践

1. **合理粒度**：子任务不宜过大或过小
2. **依赖清晰**：明确任务间的依赖关系
3. **超时控制**：设置合理的任务超时
4. **错误处理**：单个任务失败不影响其他
5. **进度反馈**：实时反馈任务执行进度
