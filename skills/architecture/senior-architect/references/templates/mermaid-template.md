# Mermaid 架构图模板

## 基础架构图

```mermaid
%%{init: {'theme':'base'}}%%
graph TB
    subgraph {{project_name}}
        {{#each layers}}
        {{name}}[{{display_name}}]
        {{/each}}
    {{/each}}
    {{/each}}
    
    {{#each connections}}
    {{from}} --> {{to}}
    {{/each}}
    
    classDef layer fill:#f9f,stroke:#333
    {{#each layers}}
    class {{name}} layer
    {{/each}}
```

## 微服务架构图

```mermaid
%%{init: {'theme':'base'}}%%
graph TB
    subgraph "客户端"
        Web[Web App]
        Mobile[Mobile App]
    end
    
    subgraph "网关层"
        GW[API Gateway]
    end
    
    subgraph "服务层"
        S1[Service A]
        S2[Service B]
        S3[Service C]
    end
    
    subgraph "数据层"
        DB1[(DB A)]
        DB2[(DB B)]
        MQ[(Message Queue)]
    end
    
    Web --> GW
    Mobile --> GW
    GW --> S1
    GW --> S2
    GW --> S3
    S1 --> DB1
    S2 --> DB2
    S1 <--> MQ
    S2 <--> MQ
```

## 依赖关系图

```mermaid
%%{init: {'theme':'base'}}%%
graph LR
    A{{package.json}} --> B[react]
    A --> C[express]
    A --> D[typescript]
    B --> E[fbjs]
    C --> F[mongoose]
```

## ADR 记录模板

```markdown
## ADR-{{number}}: {{title}}

### 状态
{{status}}（Proposed | Accepted | Deprecated | Superseded）

### 背景
{{context}}

### 决策
{{decision}}

### 结果
#### 正面
- {{pros}}

#### 负面
- {{cons}}

### 相关决策
- Supersedes: [ADR-XXX]
- Superseded by: [ADR-YYY]
```
