# Automation Framework

## 概述

规划和设计自动化测试框架，支持 Web/App/API 等多类型测试。

## 框架选型

```markdown
| 测试类型 | 推荐框架 | 语言 | 适用场景 |
|----------|----------|------|----------|
| Web UI | Playwright / Cypress | JS/TS | Web 应用 |
| Mobile App | Appium | Java/Python | 移动应用 |
| API | RestAssured / Pytest | Java/Python | 接口测试 |
| 单元测试 | JUnit / Pytest | Java/Python | 代码测试 |
```

## 框架结构

```
automation-framework/
├── config/                 # 配置
│   ├── env.yaml           # 环境配置
│   └── testdata.yaml      # 测试数据
├── pageobjects/           # Page Object
│   ├── login_page.py
│   └── home_page.py
├── tests/                # 测试用例
│   ├── smoke/
│   └── regression/
├── reports/              # 测试报告
├── utils/               # 工具类
└── pytest.ini / pom.xml
```

## Page Object 模式

```python
# pageobjects/login_page.py
class LoginPage:
    def __init__(self, driver):
        self.driver = driver
    
    @property
    def username_input(self):
        return self.driver.find_element(By.ID, "username")
    
    @property
    def password_input(self):
        return self.driver.find_element(By.ID, "password")
    
    @property
    def submit_btn(self):
        return self.driver.find_element(By.ID, "submit")
    
    def login(self, username, password):
        self.username_input.send_keys(username)
        self.password_input.send_keys(password)
        self.submit_btn.click()
        return HomePage(self.driver)
```

## 测试用例示例

```python
# tests/test_login.py
import pytest
from pageobjects.login_page import LoginPage

class TestLogin:
    @pytest.fixture(autouse=True)
    def setup(self, driver):
        self.login_page = LoginPage(driver)
    
    def test_login_success(self):
        home = self.login_page.login("test@email.com", "123456")
        assert home.is_displayed()
    
    def test_login_invalid_password(self):
        self.login_page.login("test@email.com", "wrong")
        assert self.login_page.error_message == "密码错误"
```

## CI/CD 集成

```yaml
# .github/workflows/automation.yml
name: Automation Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run Tests
        run: pytest tests/ --html=reports/report.html
      - name: Upload Reports
        uses: actions/upload-artifact@v2
        with:
          name: test-reports
          path: reports/
```

---

*由 Ethan Auto-Pilot 生成 | 2026-05-05*
