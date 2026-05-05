# E2E测试编排器

> Agent: qa-agent

## 功能描述

生成端到端测试用例，支持 Playwright、Cypress，覆盖关键用户流程。

## 使用场景

- 关键业务流程测试
- 回归测试
- 用户体验验证

## 使用方法

```markdown
使用 E2E测试编排器 为以下流程生成测试：

测试场景：[用户操作流程]
测试框架：[Playwright/Cypress]
浏览器：[Chrome/Firefox/Safari]

请生成：
1. 测试用例
2. Page Objects
3. 测试配置
```

## 输出模板

### Playwright 示例
```javascript
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');
const { DashboardPage } = require('./pages/DashboardPage');

test.describe('用户登录流程', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
  });

  test('成功登录并跳转到首页', async ({ page }) => {
    // 访问登录页
    await loginPage.goto();
    
    // 填写表单
    await loginPage.fillEmail('test@example.com');
    await loginPage.fillPassword('password123');
    
    // 提交
    await loginPage.submit();
    
    // 验证跳转
    await expect(page).toHaveURL('/dashboard');
    
    // 验证欢迎信息
    await expect(dashboardPage.getWelcomeText()).toContain('欢迎回来');
  });

  test('登录失败显示错误提示', async ({ page }) => {
    await loginPage.goto();
    await loginPage.fillEmail('wrong@example.com');
    await loginPage.fillPassword('wrongpassword');
    await loginPage.submit();
    
    await expect(loginPage.getErrorMessage()).toBeVisible();
  });
});
```

### Page Object 示例
```javascript
class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('input[name="email"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.submitButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.error-message');
  }

  async goto() {
    await this.page.goto('/login');
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  async submit() {
    await this.submitButton.click();
  }

  getErrorMessage() {
    return this.errorMessage;
  }
}

module.exports = { LoginPage };
```

### Cypress 配置
```javascript
// cypress.config.js
module.exports = {
  e2e: {
    baseUrl: 'http://localhost:3000',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true,
  },
};
```

## 最佳实践

- 使用 Page Objects 模式
- 测试独立不依赖
- 适当等待异步操作
- 失败时截图

## 相关 Skills

- 单元测试生成器
- 性能测试助手
- CI/CD配置器
