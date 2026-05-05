# Parallel Execution Controller

并行执行控制器，优化多任务并行执行效率。

## 用途
- 智能拆分可并行任务
- 控制并发数量避免过载
- 协调任务依赖关系
- 汇总并行执行结果

## 使用方法

### 1. 定义任务
```javascript
const tasks = [
  { id: 'task1', execute: () => doWork1(), parallel: true },
  { id: 'task2', execute: () => doWork2(), parallel: true },
  { id: 'task3', execute: () => doWork3(), dependsOn: ['task1'] }
];
```

### 2. 执行控制
```javascript
const controller = new ParallelExecutionController({
  maxConcurrency: 3,
  timeout: 5000,
  retryCount: 2
});

const results = await controller.execute(tasks);
```

### 3. 监控进度
```javascript
controller.onProgress((completed, total) => {
  console.log(`进度: ${completed}/${total}`);
});

controller.onComplete((results) => {
  console.log('所有任务完成');
});
```

## 并行模式

| 模式 | 说明 | 适用场景 |
|------|------|---------|
| fully_parallel | 全部并行 | 无依赖任务 |
| limited_parallel | 限制并发 | 资源受限 |
| pipeline | 流水线 | 有顺序依赖 |
| adaptive | 自适应 | 动态调整 |

## 触发关键词
- "并行执行"
- "并发控制"
- "任务调度"
- "多任务"
