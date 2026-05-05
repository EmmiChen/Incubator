# System Architect - 系统架构师

专业的系统架构设计与分析技能，提供端到端的架构咨询服务。

## 核心能力

- **C4 模型绘制**：Context → Container → Component → Code 四层架构图
- **ADR 管理**：架构决策记录创建与维护
- **安全性分析**：STRIDE 威胁建模 + OWASP Top10 检查
- **可扩展性设计**：水平/垂直扩展策略、弹性架构
- **权衡分析**：多维度技术决策取舍

## 使用方式

```
/system-architect [选项]

选项：
  --context         生成系统上下文图（C4 L1）
  --container       生成容器图（C4 L2）
  --component       生成组件图（C4 L3）
  --adr new         创建新 ADR 记录
  --adr list        列出所有 ADR
  --security        执行安全分析
  --scalability     评估可扩展性
  --tradeoff        权衡分析
```

## 示例

```bash
# 完整架构分析
/system-architect ./src --context --container --security --scalability

# 创建 ADR
/system-architect --adr new "采用微服务架构"

# 安全分析
/system-architect ./ --security
```

## C4 模型示例

### Level 1: Context
```mermaid
C4Context
    Person(user, "终端用户", "使用系统的最终用户")
    System(booking, "预订系统", "提供航班/酒店预订服务")
    System_Ext(payment, "支付网关", "第三方支付服务")
    
    Rel(user, booking, "预订")
    Rel(booking, payment, "支付")
```

### Level 2: Container
```mermaid
C4Container
    Container(api, "API Gateway", "Kong", "路由、认证")
    Container(web, "Web App", "React", "前端界面")
    Container(service, "Booking Service", "Spring Boot", "业务逻辑")
    ContainerDb(db, "Database", "PostgreSQL", "数据存储")
    
    Rel(web, api, "HTTPS")
    Rel(api, service, "HTTP")
    Rel(service, db, "JDBC")
```

## ADR 示例

```markdown
# ADR-001: 采用微服务架构

## 状态
Accepted

## 背景
系统需要支持高并发、频繁迭代、多团队协作

## 决策
采用微服务架构，按业务域划分服务

## 结果
### 正面
- 服务独立部署，迭代更快
- 技术栈灵活选择

### 负面
- 分布式系统复杂性
- 运维成本增加
```

## 适用场景

- 新系统架构设计
- 遗留系统重构评估
- 技术选型决策
- 架构评审准备
- 安全合规检查
