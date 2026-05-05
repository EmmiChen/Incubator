# UML建模助手

> Agent: design-agent

## 功能描述

生成 UML 类图、时序图、用例图，帮助理解系统设计。

## 使用场景

- 设计阶段展示类关系
- 开发阶段理解调用流程
- 文档编写需要 UML 图

## 使用方法

```markdown
使用 UML建模助手 生成以下图表：

类型：[类图/时序图/用例图]
主题：[描述内容]

请用 Mermaid 语法生成图表。
```

## 输出模板

### 类图示例
\`\`\`mermaid
classDiagram
    class User {
        +int id
        +string name
        +string email
        +create()
        +update()
        +delete()
    }
    
    class Order {
        +int id
        +int userId
        +decimal total
        +create()
        +calculate()
    }
    
    class OrderItem {
        +int id
        +int orderId
        +int productId
        +int quantity
    }
    
    User "1" o-- "N" Order : has
    Order "1" o-- "N" OrderItem : contains
\`\`\`

### 时序图示例
\`\`\`mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Database
    
    User->>Frontend: 提交表单
    Frontend->>Backend: POST /api/items
    Backend->>Database: INSERT
    Database-->>Backend: 返回ID
    Backend-->>Frontend: 201 Created
    Frontend-->>User: 显示成功
\`\`\`

### 用例图示例
\`\`\`mermaid
useCaseDiagram
    actor User
    actor Admin
    
    usecase "登录" as UC1
    usecase "浏览商品" as UC2
    usecase "下单购买" as UC3
    usecase "管理用户" as UC4
    
    User --> UC1
    User --> UC2
    User --> UC3
    Admin --> UC4
\`\`\`

## 最佳实践

- 类图展示核心实体关系
- 时序图展示关键业务流程
- 用例图展示系统功能边界

## 相关 Skills

- 架构设计师
- API设计师
