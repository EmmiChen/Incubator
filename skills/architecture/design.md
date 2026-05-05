# 方案设计

## 技术选型

| 决策点 | 候选方案 | 选择 | 理由 |
|--------|----------|------|------|
| 输出格式 | Mermaid / PlantUML / 纯文本 | **Mermaid** | 兼容性最强，IDE 原生支持，Markdown 可直接渲染 |
| 分析范围 | 静态分析 / 运行时分析 | **静态分析** | 无需执行代码，安全性高，速度快 |
| 模式库 | 内置 / 外部插件 | **内置** | 减少依赖，快速响应 |
| 配置文件 | JSON / YAML / TOML | **TOML** | OpenClaw 规范要求 |

## 架构设计

```mermaid
graph TB
    subgraph "高级架构师 Skill"
        Input[用户输入<br/>项目路径/需求]
        Analyzer[架构分析器]
        DepAnalyzer[依赖分析器]
        PatternEval[模式评估器]
        QualityEval[质量评估器]
        Generator[图表生成器]
        Output[架构报告<br/>Mermaid 图 + ADR]
    end
    
    Input --> Analyzer
    Input --> DepAnalyzer
    Analyzer --> Generator
    DepAnalyzer --> Generator
    DepAnalyzer -->|检测循环依赖| PatternEval
    PatternEval --> Generator
    QualityEval -->|代码度量| Output
    Generator --> Output
```

## 目录结构

```
architecture/senior-architect/
├── SKILL.md          # 核心文档
├── skill.toml        # 元数据配置
└── references/
    ├── patterns.md   # 架构模式库
    ├── metrics.md    # 质量指标定义
    └── templates/    # 报告模板
        └── mermaid-template.md
```

## API / 命令设计

```markdown
用法：
/senior-architect [项目路径] [--format=mermaid] [--depth=3]

示例：
/senior-architect ./src
/senior-architect ./ --analyze-deps --evaluate-patterns
```

## 数据模型

### 架构节点
```yaml
Component:
  name: string          # 组件名
  type: enum            # component|service|module|layer
  path: string          # 文件路径
  dependencies: []      # 依赖列表
  metrics:              # 质量指标
    - name: string
      value: number
```

### 依赖关系
```yaml
Dependency:
  from: string          # 源组件
  to: string            # 目标组件
  type: enum           # import|inherit|compose|invoke
  isCircular: bool     # 是否循环
```

## ADR 决策记录

### ADR-001: 使用 Mermaid 作为架构图输出格式
- **背景**：需要一种可在 Markdown 中直接渲染的架构图格式
- **决策**：选择 Mermaid 作为默认输出格式
- **后果**：
  - ✅ 主流编辑器（VS Code）和平台（GitHub、Notion）原生支持
  - ✅ 文本格式易于版本控制
  - ❌ 自定义样式能力有限

### ADR-002: 采用静态分析方法
- **背景**：需要在不执行代码的情况下进行分析
- **决策**：仅使用 AST 解析和文件扫描
- **后果**：
  - ✅ 安全，不执行未知代码
  - ✅ 速度快
  - ❌ 无法检测运行时行为
