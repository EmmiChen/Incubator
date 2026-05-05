# 架构设计师

> Agent: design-agent

## 功能描述

设计系统架构，输出架构图、技术选型建议和组件划分。

## 使用场景

- 项目启动阶段设计系统架构
- 微服务拆分决策
- 架构重构规划

## 使用方法

```markdown
使用 架构设计师 设计以下系统架构：

系统描述：[系统功能概述]
用户规模：[预估并发/日活]
性能要求：[响应时间/吞吐量]

请输出：
1. 系统架构图（Mermaid）
2. 技术选型建议
3. 核心组件划分
4. 数据流设计
5. 扩展性考虑
```

## 输出模板

```markdown
## 系统架构设计

### 1. 架构概览
\`\`\`mermaid
flowchart TB
    subgraph Frontend["前端层"]
        A[Web App]
        B[Mobile App]
    end
    
    subgraph Gateway["网关层"]
        C[API Gateway]
    end
    
    subgraph Services["服务层"]
        D[Service A]
        E[Service B]
    end
    
    subgraph Data["数据层"]
        F[(数据库)]
        G[(缓存)]
    end
    
    A --> C
    B --> C
    C --> D
    C --> E
    D --> F
    E --> F
    D --> G
\`\`\`

### 2. 技术选型
| 层级 | 技术 | 理由 |
|------|------|------|
| 前端 | React 18 | 生态丰富 |
| 后端 | Node.js | 高性能 |

### 3. 组件职责
| 组件 | 职责 | 边界 |
|------|------|------|
| Gateway | 请求路由、认证 | 限流、熔断 |
```

## 最佳实践

- 架构图要清晰展示组件关系
- 技术选型要有明确理由
- 考虑未来的扩展性

## 相关 Skills

- API设计师
- 数据库设计师
- UML建模助手
