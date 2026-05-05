# UI/UX 设计 Skills 目录

> 角色：UI/UX 设计师
> Skills 总数：6
> 整合 Agent：ui-ux-agent

## 目录结构

```
ui-ux/
├── README.md                       # 本目录说明
├── design-system-builder/         # 设计系统构建器
├── wireframe-generator/           # 线框图生成器
├── prototype-designer/            # 原型设计助手
├── accessibility-checker/         # 可访问性检查器
├── design-token-manager/          # 设计令牌管理器
├── ui-component-library/          # UI 组件库
└── ui-ux-agent/                   # 整合 Agent
```

---

## Skills 列表

| # | Skill | 名称 | 说明 |
|---|-------|------|------|
| 1 | design-system-builder | 设计系统构建器 | 色彩/字体/间距/组件规范 |
| 2 | wireframe-generator | 线框图生成器 | 低保真原型设计 |
| 3 | prototype-designer | 原型设计助手 | 中高保真原型 |
| 4 | accessibility-checker | 可访问性检查器 | WCAG 合规性检查 |
| 5 | design-token-manager | 设计令牌管理器 | 设计变量系统 |
| 6 | ui-component-library | UI 组件库 | 常用组件模板 |

---

## 整合 Agent

### ui-ux-agent
**职责**：整合 UI/UX 全流程能力，提供一站式设计服务

**聚合 Skills**：
- design-system-builder
- wireframe-generator
- prototype-designer
- accessibility-checker
- design-token-manager
- ui-component-library

**使用场景**：
- 新产品 UI 设计规划
- 设计系统建设
- 可访问性审计
- 组件库搭建

---

## 使用指南

### AI Agent 调用
```
请使用 ui-ux-agent 帮我设计 XX 产品的界面
或直接调用单个 Skill：design-system-builder, wireframe-generator 等
```

### 人类设计师参考
- 每个 Skill 包含完整的模板和最佳实践
- 可直接复制模板使用
- references/ 目录存放详细案例

---

*由 Ethan Auto-Pilot 孵化 | 2026-05-05*
