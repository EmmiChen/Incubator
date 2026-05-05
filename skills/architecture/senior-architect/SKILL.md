# Senior Architect - 高级架构师

系统架构设计与分析技能，帮助做出技术决策。

## 功能特性

- **架构图生成**：支持单体与微服务架构，用 Mermaid 格式输出
- **依赖分析**：分析项目依赖关系，检测循环依赖
- **模式评估**：识别架构模式，提供优化建议
- **代码质量**：评估代码复杂度、耦合度等指标

## 使用方式

```
/senior-architect [项目路径] [--选项]

选项：
  --format=mermaid    输出格式（默认 mermaid）
  --depth=3           分析深度（默认 3 层）
  --analyze-deps      分析依赖关系
  --evaluate-patterns 评估架构模式
  --quality           代码质量评估
```

## 示例

```bash
# 分析当前项目架构
/senior-architect ./

# 完整分析（依赖 + 模式 + 质量）
/senior-architect ./src --analyze-deps --evaluate-patterns --quality
```

## 输出示例

### 架构图（Mermaid）

```mermaid
graph TB
    Client[Client Layer]
    API[API Layer]
    Service[Service Layer]
    DB[(Database)]
    
    Client --> API
    API --> Service
    Service --> DB
```

### 依赖分析报告

- 检测到 3 层架构
- 发现 1 处循环依赖警告
- 核心模块耦合度：中等

### 模式评估结果

- 检测到模式：分层架构、模块化设计
- 建议：考虑引入依赖注入容器

## 适用场景

- 新项目技术选型
- 现有项目架构评审
- 微服务拆分决策
- 代码重构分析
