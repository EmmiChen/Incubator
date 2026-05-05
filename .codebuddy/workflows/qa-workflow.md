# QA Workflow v1.0 - 完整测试流程

> **版本**：v1.0
> **更新时间**：2026-05-05
> **核心定位**：确保所有需求和修改都经过完整测试
> **主导 Agent**：qa-agent

---

## 概述

测试是产品交付前的最后一道防线，本流程确保：
- 所有需求都经过验证
- 所有修改都经过回归测试
- 测试覆盖率达到标准
- 质量报告完整可追溯

---

## 测试原则

| 原则 | 说明 |
|------|------|
| **完整性** | 每个需求必须有对应的测试用例 |
| **可追溯性** | 测试用例与需求一一对应 |
| **自动化** | 优先使用自动化测试 |
| **可重复** | 测试结果稳定可重复 |
| **独立性** | 测试用例之间无依赖 |

---

## 测试金字塔

```
                        ▲
                       /E\
                      /2E \
                     / E2E \         E2E 测试 (少)
                    /───────\        覆盖率：核心用户路径 100%
                   /   IT    \       集成测试 (中)
                  /───────────\      覆盖率：核心模块 100%
                 /     UT       \    单元测试 (多)
                /─────────────────\  覆盖率：≥ 80%
```

---

## 测试流程总览

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              测试流程                                            │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│  1. 测试准备 ───────────────────────────────────────────────────────────────┐   │
│     ├── 需求分析：理解产品需求                                                  │
│     ├── 测试用例设计：根据需求设计测试用例                                        │
│     └── 测试环境搭建：准备测试环境                                                │
│                                                                                  │
│  2. API 测试 ───────────────────────────────────────────────────────────────┐   │
│     ├── 功能测试：验证API功能是否正常                                            │
│     ├── 边界测试：测试参数边界                                                 │
│     ├── 异常测试：测试错误处理                                                 │
│     └── 性能测试：测试API响应时间                                              │
│                                                                                  │
│  3. 项目启动测试 ───────────────────────────────────────────────────────────┐   │
│     ├── 环境验证：Node/Python环境                                              │
│     ├── 依赖检查：npm install/pip install                                     │
│     ├── 服务启动：npm run dev                                                  │
│     └── 健康检查：/health端点                                                  │
│                                                                                  │
│  4. 测试执行 ───────────────────────────────────────────────────────────────┐   │
│     ├── 单元测试(UT)：jest/vitest                                            │
│     ├── 集成测试(IT)：模块联调                                                 │
│     └── E2E测试：Playwright/Cypress                                           │
│                                                                                  │
│  5. 质量保证 ───────────────────────────────────────────────────────────────┐   │
│     ├── 安全扫描：OWASP Top 10                                               │
│     ├── 性能测试：压力/负载测试                                               │
│     ├── 可用性测试：可访问性/兼容性                                            │
│     └── 代码质量：lint/format                                                 │
│                                                                                  │
│  6. 测试报告 ───────────────────────────────────────────────────────────────┐   │
│     ├── 测试用例执行结果                                                       │
│     ├── 覆盖率报告                                                            │
│     ├── 问题清单                                                              │
│     └── 质量评估                                                              │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## 第一步：测试准备

### 1.1 需求分析

**目标**：深入理解产品需求，为测试用例设计提供基础

**Skill 调用**：
- `prd-generator`：获取PRD文档
- `test-case-generator`：分析需求生成测试点

**分析清单**：

```markdown
## 需求分析清单

### 功能需求
- [ ] 功能点1：输入 → 预期输出
- [ ] 功能点2：输入 → 预期输出
- [ ] 功能点3：输入 → 预期输出

### 用户场景
- [ ] 场景1：用户操作路径
- [ ] 场景2：用户操作路径
- [ ] 场景3：用户操作路径

### 非功能需求
- [ ] 性能要求：响应时间 < Xms
- [ ] 可用性要求：99.9% uptime
- [ ] 安全要求：数据加密、权限控制
```

### 1.2 测试用例设计

**Skill 调用**：`test-case-generator`

**测试用例模板**：

```markdown
## 测试用例模板

### 用例编号
TC-{模块}-{序号}

### 用例名称
{功能点描述}

### 前置条件
{执行前需要满足的条件}

### 测试步骤
1. {步骤1}
2. {步骤2}
3. {步骤3}

### 测试数据
{使用的测试数据}

### 预期结果
{期望的输出}

### 优先级
{P0/P1/P2/P3}

### 关联需求
{对应的需求编号}
```

### 1.3 测试环境搭建

**Skill 调用**：`qa-agent`

**环境检查清单**：

```markdown
## 测试环境检查

### 前端环境
- [ ] Node.js 版本：>= 18.x
- [ ] npm install 成功
- [ ] npm run dev 可启动
- [ ] 浏览器可访问 http://localhost:3000

### 后端环境
- [ ] Python/Node.js 环境
- [ ] 依赖安装成功
- [ ] 数据库连接正常
- [ ] API 服务可启动

### 测试工具
- [ ] Jest/Vitest 已安装
- [ ] Playwright/Cypress 已安装
- [ ] Postman 已配置
```

---

## 第二步：API 测试

**Skill 调用**：`qa-agent`, Postman, curl

### 2.1 功能测试

```markdown
## API 功能测试清单

### 用户管理模块
- [ ] POST /api/users/register - 用户注册
- [ ] POST /api/users/login - 用户登录
- [ ] GET /api/users/profile - 获取用户信息
- [ ] PUT /api/users/profile - 更新用户信息
- [ ] DELETE /api/users/logout - 用户登出

### 业务模块
- [ ] GET /api/products - 获取产品列表
- [ ] GET /api/products/{id} - 获取产品详情
- [ ] POST /api/orders - 创建订单
- [ ] GET /api/orders - 获取订单列表
```

### 2.2 边界测试

```markdown
## 边界测试用例

### 参数边界
| 字段 | 最小值 | 最大值 | 边界测试 |
|------|--------|--------|----------|
| username | 3字符 | 20字符 | 2字符、21字符 |
| password | 6字符 | 50字符 | 5字符、51字符 |
| page | 1 | 9999 | 0、10000 |
| pageSize | 1 | 100 | 0、101 |

### 特殊字符
- [ ] SQL注入：' OR 1=1 --
- [ ] XSS攻击：<script>alert(1)</script>
- [ ] 空值：null, undefined, ""
- [ ] 特殊字符：!@#$%^&*()
```

### 2.3 异常测试

```markdown
## 异常测试用例

### HTTP状态码
- [ ] 200 OK - 成功
- [ ] 400 Bad Request - 参数错误
- [ ] 401 Unauthorized - 未授权
- [ ] 403 Forbidden - 权限不足
- [ ] 404 Not Found - 资源不存在
- [ ] 500 Internal Server Error - 服务器错误

### 错误消息
- [ ] 格式统一
- [ ] 包含错误码
- [ ] 包含错误描述
- [ ] 不暴露内部信息
```

### 2.4 性能测试

```markdown
## API 性能测试

### 响应时间标准
| 接口类型 | P50 | P95 | P99 |
|----------|-----|-----|-----|
| 简单查询 | < 50ms | < 100ms | < 200ms |
| 复杂查询 | < 200ms | < 500ms | < 1000ms |
| 数据写入 | < 100ms | < 300ms | < 500ms |

### 并发测试
- [ ] 10并发：全部通过
- [ ] 50并发：全部通过
- [ ] 100并发：响应时间符合标准
```

---

## 第三步：项目启动测试

**Skill 调用**：`qa-agent`

### 3.1 环境验证

```markdown
## 环境验证清单

### Node.js 环境
```bash
node --version  # >= 18.x
npm --version   # >= 9.x
```

### Python 环境（后端）
```bash
python --version  # >= 3.9
pip --version
```

### 依赖安装
```bash
npm ci  # 干净安装
# 或
npm install
```

### 环境变量
- [ ] .env 文件存在
- [ ] 必需的环境变量已配置
- [ ] 敏感信息不使用默认值
```

### 3.2 服务启动

```markdown
## 服务启动测试

### 前端服务
```bash
npm run dev
# 验证：
# - 服务启动成功
# - 无端口冲突
# - 无编译错误
```

### 后端服务
```bash
npm run start  # 或 python main.py
# 验证：
# - 服务启动成功
# - 数据库连接成功
# - 无启动错误
```

### 健康检查
```bash
curl http://localhost:3000/health
# 期望：{"status": "ok"}
```
```

---

## 第四步：测试执行

### 4.1 单元测试 (UT)

**Skill 调用**：`test-case-generator`, Jest/Vitest

**覆盖率要求**：≥ 80%

**测试执行**：

```bash
# 运行所有测试
npm run test

# 运行并生成覆盖率报告
npm run test:coverage

# 监视模式
npm run test:watch
```

**单元测试模板**：

```typescript
// src/__tests__/utils.test.ts

describe('Utility Functions', () => {
  describe('formatDate', () => {
    it('should format date correctly', () => {
      const result = formatDate('2024-01-01');
      expect(result).toBe('2024年1月1日');
    });

    it('should handle invalid date', () => {
      const result = formatDate('invalid');
      expect(result).toBe('Invalid Date');
    });
  });
});
```

### 4.2 集成测试 (IT)

**Skill 调用**：`qa-agent`, Supertest/Postman

**覆盖率要求**：核心模块 100%

**测试执行**：

```bash
# 运行集成测试
npm run test:integration

# 使用 Postman
# 导入 collection：tests/integration/postman_collection.json
# 运行 Newman：newman run collection.json
```

### 4.3 E2E 测试

**Skill 调用**：`e2e-test-designer`, Playwright/Cypress

**覆盖率要求**：核心用户路径 100%

**E2E 测试场景**：

```typescript
// e2e/login.spec.ts

import { test, expect } from '@playwright/test';

test.describe('用户登录流程', () => {
  test('正确登录后跳转首页', async ({ page }) => {
    // 1. 打开登录页
    await page.goto('/login');
    
    // 2. 输入用户名密码
    await page.fill('[name="username"]', 'test@example.com');
    await page.fill('[name="password"]', 'password123');
    
    // 3. 点击登录
    await page.click('button[type="submit"]');
    
    // 4. 验证跳转
    await expect(page).toHaveURL('/dashboard');
    
    // 5. 验证显示
    await expect(page.locator('.user-name')).toContainText('Test User');
  });
});
```

---

## 第五步：质量保证

### 5.1 安全扫描

**Skill 调用**：`security-scanner`

**扫描范围**：OWASP Top 10

```bash
# 使用 SonarQube
npm run sonar

# 使用 Snyk
npm run security:snyk

# 使用 npm audit
npm audit
```

**OWASP Top 10 检查清单**：

| # | 类别 | 检查项 |
|---|------|--------|
| A01 | Broken Access Control | 权限验证、越权访问 |
| A02 | Cryptographic Failures | 数据加密、密钥管理 |
| A03 | Injection | SQL注入、XSS、命令注入 |
| A04 | Insecure Design | 架构设计安全 |
| A05 | Security Misconfiguration | 配置错误 |
| A06 | Vulnerable Components | 依赖漏洞 |
| A07 | Auth Failures | 认证失败 |
| A08 | Data Integrity | 数据完整性 |
| A09 | Logging Failures | 日志记录 |
| A10 | SSRF | 服务端请求伪造 |

### 5.2 性能测试

**Skill 调用**：`performance-tester`

```bash
# 使用 Lighthouse
npm run lighthouse

# 使用 k6
k6 run tests/performance/script.js

# 使用 Artillery
artillery run tests/performance/config.yaml
```

**性能测试指标**：

| 指标 | 目标值 | 警告值 |
|------|--------|--------|
| First Contentful Paint (FCP) | < 1.8s | > 3s |
| Largest Contentful Paint (LCP) | < 2.5s | > 4s |
| Time to Interactive (TTI) | < 3.8s | > 7s |
| Cumulative Layout Shift (CLS) | < 0.1 | > 0.25 |
| Total Blocking Time (TBT) | < 200ms | > 600ms |

### 5.3 可用性测试

**Skill 调用**：`qa-agent`

```markdown
## 可用性测试清单

### 可访问性
- [ ] 键盘可导航
- [ ] 屏幕阅读器支持
- [ ] 颜色对比度符合 WCAG 2.1 AA
- [ ] 表单标签正确关联

### 兼容性
- [ ] Chrome 最新版
- [ ] Firefox 最新版
- [ ] Safari 最新版
- [ ] Edge 最新版
- [ ] 移动端 Safari (iOS)
- [ ] 移动端 Chrome (Android)

### 响应式
- [ ] 桌面端 (1920px+)
- [ ] 笔记本 (1366px-1919px)
- [ ] 平板 (768px-1365px)
- [ ] 手机 (320px-767px)
```

---

## 第六步：测试报告

### 报告模板

```markdown
# 测试报告 - {项目名称}

## 基本信息
- 项目名称：{名称}
- 测试日期：{日期}
- 测试人员：{人员}
- 测试版本：{版本}

## 测试概要
- 测试类型：{UT/IT/E2E/API}
- 用例总数：{数量}
- 通过数：{数量}
- 失败数：{数量}
- 通过率：{百分比}

## 覆盖率报告
| 类型 | 覆盖率 |
|------|--------|
| 单元测试 | {百分比} |
| 分支覆盖 | {百分比} |
| 函数覆盖 | {百分比} |

## 问题清单
| # | 用例 | 描述 | 严重度 | 状态 |
|---|------|------|--------|------|
| 1 | TC-001 | {描述} | P0 | Open |
| 2 | TC-002 | {描述} | P1 | Fixed |

## 质量评估
- 整体质量：{优秀/良好/一般/差}
- 风险等级：{高/中/低}
- 是否可发布：{是/否}

## 测试结论
{测试结论}
```

---

## 测试工具清单

| 类型 | 工具 | 用途 |
|------|------|------|
| 单元测试 | Jest, Vitest | 前端单元测试 |
| 单元测试 | Pytest | Python 单元测试 |
| 集成测试 | Supertest | API 集成测试 |
| E2E 测试 | Playwright, Cypress | 端到端测试 |
| API 测试 | Postman, Newman | API 测试 |
| 安全扫描 | SonarQube, Snyk | 代码安全扫描 |
| 性能测试 | Lighthouse, k6, Artillery | 性能测试 |
| 覆盖率 | Istanbul, Coverage.py | 覆盖率报告 |
| CI/CD | GitHub Actions, Jenkins | 自动化测试 |

---

## 测试检查清单

### 上线前检查

```
□ 所有测试用例执行完成
□ 覆盖率达标（UT ≥ 80%）
□ E2E 测试全部通过
□ API 测试全部通过
□ 安全扫描无高危漏洞
□ 性能测试达标
□ 可用性测试通过
□ 测试报告已生成
□ 产品负责人已确认
```

---

## 更新日志

### v1.0 (2026-05-05)
- ✨ 初始版本
- ✨ 完整六步测试流程
- ✨ 测试用例模板
- ✨ 测试工具清单
- ✨ 测试报告模板
