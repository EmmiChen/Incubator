# Frontend Skills

前端开发相关的 Skills，涵盖 React、Vue 等主流框架的组件开发、状态管理、性能优化等场景。

## Agent

本目录由 **frontend-agent** 统一管理：

| 属性 | 值 |
|------|-----|
| **名称** | frontend-agent |
| **角色** | 前端开发工程师 |
| **版本** | 1.0.0 |
| **上级管理** | pm-agent |

## 用途
- React/Vue/Angular 等框架开发
- CSS/SCSS/Tailwind 样式处理
- 前端性能优化
- 组件库开发

## Skills 列表

| ID | 名称 | 描述 | 版本 |
|----|------|------|------|
| react-component-generator | React 组件生成器 | 快速生成 React 组件，支持函数组件、类组件、HOC、ForwardRef 等多种模式 | 1.0.0 |
| vue-component-generator | Vue 组件生成器 | 快速生成 Vue 3 组件，支持 Composition API、script setup、Pinia Store | 1.0.0 |
| state-management-setup | 状态管理初始化 | 快速搭建状态管理架构，支持 Zustand、Redux Toolkit、Pinia、Jotai 等 | 1.0.0 |
| responsive-design-toolkit | 响应式设计工具包 | 提供断点系统、媒体查询、容器查询、网格系统等响应式设计解决方案 | 1.0.0 |
| form-generator | 表单生成器 | 快速生成表单，支持 React Hook Form、VeeValidate，自动生成验证规则 | 1.0.0 |
| data-table-generator | 数据表格生成器 | 功能强大的数据表格生成器，支持排序、分页、筛选、虚拟滚动、导出 | 1.0.0 |
| lazy-loading-helper | 懒加载辅助 | 全面的懒加载解决方案，支持组件懒加载、图片懒加载、骨架屏、虚拟列表 | 1.0.0 |
| css-in-js-patterns | CSS-in-JS 模式库 | CSS-in-JS 样式解决方案，支持 Styled Components、Emotion、主题系统 | 1.0.0 |
| error-boundary-creator | 错误边界创建 | React 错误边界组件生成，支持降级 UI、日志上报、重试机制 | 1.0.0 |
| i18n-setup-helper | 国际化设置 | 完整的国际化解决方案，支持多语言切换、复数处理、日期格式化 | 1.0.0 |
| test-file-generator | 测试文件生成 | 单元测试和集成测试文件生成，支持 Jest、Vitest、Playwright | 1.0.0 |
| performance-analyzer | 性能分析器 | Core Web Vitals 监控、Lighthouse 集成、性能报告生成 | 1.0.0 |

## 使用方式

每个 Skill 包含：
- `SKILL.md` - 详细说明文档
- `skill.toml` - 元数据配置
- `references/` - 参考文档（可选）

## 快速开始

```bash
# 查看可用 Skills
ls d:/AIProject/skills/frontend/

# 查看特定 Skill 详情
cat d:/AIProject/skills/frontend/react-component-generator/SKILL.md
```
