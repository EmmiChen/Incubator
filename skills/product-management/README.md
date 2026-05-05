# 产品设计与管理 Skills 目录

> 孵化时间：2026-05-05
> Skills 总数：25
> Agent：**product-agent**

## Agent

本目录由 **product-agent** 统一管理：

| 属性 | 值 |
|------|-----|
| **名称** | product-agent |
| **角色** | 产品经理 |
| **版本** | 1.0.0 |
| **上级管理** | pm-agent |
| **整合 Skills** | 25 个 |

## 目录结构

```
product-management/
├── product-agent/            # Agent（整合全部 Skills）
├── 01-product-strategy/      # 产品战略 (5 Skills)
├── 02-user-insight/         # 用户洞察 (4 Skills)
├── 03-product-design/       # 产品设计 (4 Skills)
├── 04-project-execution/    # 项目执行 (4 Skills)
├── 05-data-driven/          # 数据驱动 (4 Skills)
└── 06-docs-collaboration/    # 文档协作 (4 Skills)
```

---

## 模块一：产品战略 (5 Skills)

| # | Skill | 名称 | 说明 |
|---|-------|------|------|
| 1.1 | market-analyzer | 市场分析报告生成器 | PEST/市场规模/趋势分析 |
| 1.2 | competitor-analyzer | 竞品分析框架 | 功能对比/定价/定位分析 |
| 1.3 | roadmap-planner | 产品路线图规划器 | Now/Next/Later 三阶段规划 |
| 1.4 | requirement-pool | 需求池管理系统 | 需求收集/整理/追踪 |
| 1.5 | prioritization-tool | 优先级排序工具 | RICE/Kano/MoSCoW 方法论 |

---

## 模块二：用户洞察 (4 Skills)

| # | Skill | 名称 | 说明 |
|---|-------|------|------|
| 2.1 | user-persona-builder | 用户画像构建器 | 目标/动机/痛点/场景分析 |
| 2.2 | journey-mapper | 用户旅程地图生成器 | 行为/触点/情感/机会识别 |
| 2.3 | research-analyzer | 需求调研分析器 | 访谈/问卷/可用性测试 |
| 2.4 | feedback-cluster | 用户反馈聚类分析器 | 主题聚类/情感分析 |

---

## 模块三：产品设计 (4 Skills)

| # | Skill | 名称 | 说明 |
|---|-------|------|------|
| 3.1 | prd-generator | PRD 文档生成器 | 完整产品需求文档 |
| 3.2 | spec-generator | 功能规格说明书生成器 | 详细功能规格定义 |
| 3.3 | ia-designer | 信息架构设计器 | 导航/层级/内容结构 |
| 3.4 | ux-spec-generator | 交互设计规范生成器 | 组件/动效/状态规范 |

---

## 模块四：项目执行 (4 Skills)

| # | Skill | 名称 | 说明 |
|---|-------|------|------|
| 4.1 | sprint-planner | Sprint 规划助手 | Backlog/Goal/容量规划 |
| 4.2 | wbs-generator | 任务分解器 | WBS/依赖/验收标准 |
| 4.3 | milestone-tracker | 里程碑跟踪器 | 关键节点/风险预案 |
| 4.4 | risk-register | 风险登记表生成器 | 概率/影响/应对策略 |

---

## 模块五：数据驱动 (4 Skills)

| # | Skill | 名称 | 说明 |
|---|-------|------|------|
| 5.1 | kpi-definer | 核心指标定义器 | 北极星/辅助/健康度指标 |
| 5.2 | event-tracker | 数据埋点设计器 | 事件/属性/验证规范 |
| 5.3 | funnel-analyzer | 漏斗分析生成器 | 转化/流失/优化分析 |
| 5.4 | ab-test-designer | A/B 测试设计方案 | 假设/样本/成功标准 |

---

## 模块六：文档协作 (4 Skills)

| # | Skill | 名称 | 说明 |
|---|-------|------|------|
| 6.1 | prd-template | PRD/MRD 模板生成器 | 完整需求文档模板 |
| 6.2 | tech-doc-template | 技术方案文档模板 | 技术设计文档模板 |
| 6.3 | meeting-minutes | 会议纪要生成器 | 决议/行动项/跟进 |
| 6.4 | changelog-manager | 变更日志管理工具 | 版本/变更/影响追踪 |

---

## 使用指南

### AI Agent 调用
```markdown
# 使用 product-agent（推荐）
请使用 product-agent 帮我分析竞品并生成 PRD

# 直接使用特定 Skill
请使用 competitor-analyzer 帮我分析电商竞品
请使用 prd-generator 帮我生成一个电商系统的 PRD
请使用 market-analyzer 帮我做市场分析
```

### 人类产品经理参考
- 每个 Skill 包含完整的模板和最佳实践
- references/ 目录存放详细示例
- 可直接复制模板使用

---

## 贡献指南

添加新 Skill：
1. 创建目录 `xx-skill-name/`
2. 添加 `SKILL.md`（核心文档）
3. 添加 `skill.toml`（元数据）
4. 添加 `references/` 目录（模板和案例）
5. 更新本 README.md

---

*由 Ethan Auto-Pilot 孵化 | 2026-05-05*
