# C4 Model Templates - C4 模型模板库

## Level 1: System Context (系统上下文)

### 基础模板
```mermaid
C4Context
    Person(person, "角色名称", "角色描述")
    System(system, "系统名称", "系统职责")
    System_Ext(ext_system, "外部系统", "外部系统描述")
    
    Rel(person, system, "交互关系")
    Rel(system, ext_system, "依赖关系")
```

### 多角色多系统模板
```mermaid
C4Context
    Person(admin, "管理员", "系统管理员")
    Person(user, "普通用户", "终端用户")
    
    System(backend, "业务系统", "核心业务逻辑")
    System_Ext(sso, "SSO 系统", "统一认证")
    System_Ext(mail, "邮件服务", "发送通知邮件")
    
    Rel(user, backend, "使用业务功能")
    Rel(admin, backend, "管理系统")
    Rel(backend, sso, "认证")
    Rel(backend, mail, "发送邮件")
    
    UpdateRelStyle(user, backend, $offsetX="-20", $offsetY="10")
```

---

## Level 2: Container (容器图)

### 典型 Web 应用
```mermaid
C4Container
    Person(user, "用户", "使用浏览器的用户")
    
    Container(spa, "单页应用", "React", "提供 UI")
    Container(api, "API 网关", "Kong/AWS ALB", "路由、限流")
    Container_Boundary(bounded_context, "业务域") {
        Container(service, "业务服务", "Spring Boot", "处理业务逻辑")
        Container(queue, "消息队列", "Kafka", "异步通信")
    }
    ContainerDb(db, "主数据库", "PostgreSQL", "存储业务数据")
    Container(cache, "缓存", "Redis", "热点数据缓存")
    
    Rel(user, spa, "HTTPS")
    Rel(spa, api, "REST API")
    Rel(api, service, "HTTP/gRPC")
    Rel(service, db, "JDBC")
    Rel(service, cache, "GET/SET")
    Rel(service, queue, "发布事件")
```

### 微服务架构
```mermaid
C4Container
    Container(gateway, "API Gateway", "Spring Cloud Gateway", "路由、认证")
    
    Container_Boundary(services, "服务层") {
        Container(order, "订单服务", "Go", "订单管理")
        Container(inventory, "库存服务", "Go", "库存管理")
        Container(payment, "支付服务", "Go", "支付处理")
        Container(user, "用户服务", "Go", "用户管理")
    }
    
    ContainerDb(order_db, "订单库", "MySQL", "")
    ContainerDb(inventory_db, "库存库", "MySQL", "")
    ContainerDb(payment_db, "支付库", "MySQL", "")
    ContainerDb(user_db, "用户库", "MySQL", "")
    
    ContainerMq(mq, "消息总线", "RabbitMQ", "服务间通信")
    
    Rel(gateway, order, "HTTP")
    Rel(gateway, inventory, "HTTP")
    Rel(gateway, payment, "HTTP")
    Rel(gateway, user, "HTTP")
    
    Rel(order, order_db, "R/W")
    Rel(inventory, inventory_db, "R/W")
    Rel(payment, payment_db, "R/W")
    Rel(user, user_db, "R/W")
    
    Rel(order, mq, "发布")
    Rel(payment, mq, "订阅")
    Rel(inventory, mq, "订阅")
```

---

## Level 3: Component (组件图)

### 组件图模板
```mermaid
C4Component
    Container(spa, "前端应用", "React", "用户界面")
    
    Container_Boundary(api, "API 服务") {
        Component(auth, "认证组件", "Spring Security", "JWT 认证")
        Component(user_ctrl, "用户控制器", "REST", "用户 CRUD")
        Component(order_ctrl, "订单控制器", "REST", "订单 CRUD")
        Component(service, "业务服务", "", "业务逻辑")
        Component(repo, "仓储层", "JPA", "数据访问")
    }
    
    ContainerDb(db, "数据库", "PostgreSQL", "")
    
    Rel(spa, auth, "登录")
    Rel(spa, user_ctrl, "调用")
    Rel(spa, order_ctrl, "调用")
    Rel(user_ctrl, auth, "验证 Token")
    Rel(user_ctrl, service, "调用")
    Rel(order_ctrl, service, "调用")
    Rel(service, repo, "调用")
    Rel(repo, db, "SQL")
```

---

## C4 样式指南

### 关系线样式
```markdown
Rel_U (向上): 单向数据流向上
Rel_D (向下): 单向数据流向下
Rel_L (向左): 单向左
Rel_R (向右): 单向右
```

### 边界样式
```markdown
Container_Boundary(api, "API 域") {
    Container(svc1, "服务1", "", "")
    Container(svc2, "服务2", "", "")
}
```

### 自定义样式
```markdown
UpdateRelStyle(from, to, $offsetX="0", $offsetY="0")
UpdateElementStyle(element, $bgColor="", $borderColor="", $textColor="")
```
