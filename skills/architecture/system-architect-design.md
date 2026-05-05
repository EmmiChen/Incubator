# 方案设计

## 技术选型

| 决策点 | 候选方案 | 选择 | 理由 |
|--------|----------|------|------|
| 架构图格式 | Mermaid C4 / PlantUML / ASCII | **Mermaid C4** | 标准 C4  notation，工具支持广泛 |
| ADR 格式 | Markdown / Confluence / ADO | **Markdown** | 版本控制友好，易于维护 |
| 安全分析框架 | STRIDE / OWASP / 自定义 | **STRIDE + OWASP Top10** | 业界标准，覆盖全面 |
| 扩展性模型 | ALF/ACL/ACP 三层 | **三维评估模型** | 评估维度清晰 |

## 架构设计

```mermaid
graph TB
    subgraph "系统架构师 Skill"
        Input[用户需求]
        
        subgraph "分析引擎"
            C4Gen[C4 模型生成器]
            ADRMgr[ADR 管理器]
            SecAnalyzer[安全分析器]
            ScaleDesigner[扩展性设计器]
            TradeoffAnalyzer[权衡分析器]
        end
        
        subgraph "输出层"
            C4Output[C4 图表]
            ADROutput[ADR 记录]
            ReportOutput[架构报告]
        end
    end
    
    Input --> C4Gen
    Input --> SecAnalyzer
    Input --> ScaleDesigner
    C4Gen --> C4Output
    SecAnalyzer --> ReportOutput
    ScaleDesigner --> ReportOutput
    ADRMgr --> ADROutput
```

## 目录结构

```
system-architect/
├── SKILL.md
├── skill.toml
└── references/
    ├── c4-templates.md      # C4 模型模板
    ├── adr-template.md       # ADR 记录模板
    ├── security-checklist.md # 安全分析清单
    ├── scalability-patterns.md  # 扩展性模式
    └── tradeoff-matrix.md   # 权衡分析矩阵
```

## C4 模型设计

### Level 1: Context（系统上下文）
```mermaid
C4Context
    Person(user, "用户", "使用系统的终端用户")
    System(system, "系统名称", "系统描述")
    
    Rel(user, system, "使用")
```

### Level 2: Container（容器图）
```mermaid
C4Container
    ContainerDb(db, "数据库", "MySQL", "存储数据")
    ContainerApp(app, "应用服务", "Java Spring", "处理业务逻辑")
    ContainerWeb(web, "Web 前端", "React", "用户界面")
    
    Rel(web, app, "调用 API")
    Rel(app, db, "读写数据")
```

## ADR 标准格式

```markdown
# ADR-XXX: [决策标题]

## 状态
[Proposed | Accepted | Deprecated | Superseded]

## 背景
[做这个决策的场景和问题]

## 决策
[做出的具体决定]

## 结果
### 正面
- [好处1]
- [好处2]

### 负面
- [代价1]
- [代价2]

### 相关决策
- Supersedes: ADR-XXX
- Superseded by: ADR-YYY
```

## 安全分析清单 (STRIDE + OWASP)

| 类别 | 威胁 | 缓解措施 |
|------|------|----------|
| Spoofing | 身份冒充 | 强认证、MFA |
| Tampering | 数据篡改 | 完整性校验、数字签名 |
| Repudiation | 否认操作 | 审计日志、数字签名 |
| Information Disclosure | 信息泄露 | 加密、访问控制 |
| Denial of Service | 服务拒绝 | 限流、冗余 |
| Elevation of Privilege | 权限提升 | 最小权限原则 |

## 权衡分析矩阵

| 维度 | 方案 A | 方案 B | 权重 |
|------|--------|--------|------|
| 性能 | ⭐⭐⭐ | ⭐⭐ | 30% |
| 成本 | ⭐⭐ | ⭐⭐⭐ | 25% |
| 安全性 | ⭐⭐⭐ | ⭐⭐⭐ | 25% |
| 可维护性 | ⭐⭐ | ⭐⭐⭐ | 20% |

## ADR 决策记录

### ADR-001: 采用 C4 + Mermaid 作为架构图标准
- **背景**：需要一种业界认可的架构描述语言
- **决策**：选择 C4 Model + Mermaid 语法
- **后果**：
  - ✅ 业界标准，学习成本低
  - ✅ 层级清晰（Context→Container→Component→Code）
  - ❌ Mermaid C4 语法相对较新，部分工具支持有限

### ADR-002: ADR 使用 Markdown 文件管理
- **背景**：需要维护架构决策的历史记录
- **决策**：采用 Markdown 文件 + 序号命名
- **后果**：
  - ✅ 版本控制友好
  - ✅ 与代码库同仓库管理
  - ❌ 需要额外工具（如 adr-tools）辅助查找
