# 架构模式库

## 常用架构模式

### 1. 分层架构 (Layered Architecture)

```
┌─────────────────────┐
│    Presentation     │
├─────────────────────┤
│    Application      │
├─────────────────────┤
│      Domain         │
├─────────────────────┤
│    Infrastructure   │
└─────────────────────┘
```

**特征**：
- 清晰的分层边界
- 每层只依赖下一层
- 上层依赖下层，下层不依赖上层

**适用**：传统 Web 应用、企业级系统

---

### 2. 微服务架构 (Microservices)

**特征**：
- 服务独立部署
- 去中心化数据管理
- 进程隔离
- 轻量级通信（HTTP/API）

**适用**：大规模系统、需要快速迭代的团队

---

### 3. 事件驱动架构 (Event-Driven)

**组件**：
- Event Producer（事件生产者）
- Event Channel（事件通道）
- Event Consumer（事件消费者）

**适用**：实时系统、异步处理场景

---

### 4. CQRS (Command Query Responsibility Segregation)

**分离**：
- Command：写操作（增删改）
- Query：读操作（查询）

**适用**：读写性能差异大的系统

---

### 5. 六边形架构 (Hexagonal / Ports & Adapters)

```
        ┌─────────────────────┐
        │      Domain         │
        │   (核心业务逻辑)      │
        └──────────┬──────────┘
                   │
     ┌─────────────┼─────────────┐
     │             │             │
  ┌──▼──┐      ┌──▼──┐      ┌───▼───┐
  │ Port │      │ Port │      │  Port │
  │ (入) │      │ (出) │      │ (出)  │
  └──┬───┘      └──┬───┘      └───────┘
     │             │             │
  ┌──▼───┐    ┌───▼───┐     ┌────▼────┐
  │Adapter│    │Adapter│     │ Adapter │
  │ (Driving) │  │(Driven)│   │(Driven) │
  └────────┘   └────────┘   └─────────┘
```

**优势**：核心业务与外部依赖完全解耦

---

## 模式识别规则

| 模式 | 检测关键词 | 文件特征 |
|------|-----------|---------|
| MVC | controller, view, model | router, handler |
| MVVM | viewmodel, binding | component |
| Repository | repository, dao | db, storage |
| Factory | factory, builder | create, new |
| Singleton | getInstance, static | global |
