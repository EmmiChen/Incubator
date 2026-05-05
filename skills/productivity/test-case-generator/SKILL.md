# Test Case Generator - 测试用例生成器

智能测试用例生成器，基于代码分析创建全面的单元测试、集成测试和边界用例覆盖。

## 核心能力

- **单元测试生成**：为函数和方法生成测试用例
- **集成测试生成**：生成组件间交互的测试
- **边界用例检测**：自动识别边界条件
- **边界值分析**：最小值、最大值、临界值覆盖
- **Mock/Stub生成**：自动生成测试替身
- **断言建议**：提供合适的断言方法
- **覆盖率分析**：分析代码覆盖情况

## 使用方法

### 基本用法

```
@test-case-generator
```

### 为特定文件生成测试

```
@test-case-generator [文件路径]
```

### 生成集成测试

```
@test-case-generator [文件路径] --type integration
```

### 指定测试框架

```
@test-case-generator [文件路径] --framework jest
```

## 命令选项

| 选项 | 说明 | 示例 |
|------|------|------|
| `--path` | 源代码路径 | `--path ./src` |
| `--type` | 测试类型 | `--type unit` |
| `--framework` | 测试框架 | `--framework pytest` |
| `--output` | 输出目录 | `--output ./tests` |
| `--coverage` | 覆盖率目标 | `--coverage 80` |
| `--include-mocks` | 包含Mock代码 | `--include-mocks` |

## 测试类型

| 类型 | 说明 | 命令 |
|------|------|------|
| `unit` | 单元测试 | `--type unit` |
| `integration` | 集成测试 | `--type integration` |
| `e2e` | 端到端测试 | `--type e2e` |
| `snapshot` | 快照测试 | `--type snapshot` |

## 输出示例

### Jest 单元测试

```javascript
// userService.test.js
describe('UserService', () => {
  describe('createUser', () => {
    // 正常用例
    it('should create user with valid data', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 25
      };
      
      const result = await userService.createUser(userData);
      
      expect(result).toHaveProperty('id');
      expect(result.name).toBe('John Doe');
    });

    // 边界用例 - 空名称
    it('should throw error when name is empty', async () => {
      const userData = {
        name: '',
        email: 'john@example.com'
      };
      
      await expect(
        userService.createUser(userData)
      ).rejects.toThrow('Name is required');
    });

    // 边界用例 - 无效邮箱
    it('should throw error for invalid email', async () => {
      const userData = {
        name: 'John',
        email: 'invalid-email'
      };
      
      await expect(
        userService.createUser(userData)
      ).rejects.toThrow('Invalid email format');
    });
    
    // 边界用例 - 年龄边界
    it.each([
      [0, false],
      [17, false],
      [18, true],
      [100, true],
      [150, false]
    ])('should validate age boundary: %i', (age, shouldPass) => {
      const userData = { name: 'Test', email: 'test@test.com', age };
      const result = validateAge(userData);
      expect(result.isValid).toBe(shouldPass);
    });
  });
});
```

### Pytest 集成测试

```python
# test_integration.py
import pytest
from app import create_app, db

@pytest.fixture
def client():
    app = create_app('testing')
    with app.test_client() as client:
        with app.app_context():
            db.create_all()
        yield client
        db.drop_all()

class TestUserAPI:
    def test_create_and_get_user(self, client):
        """集成测试：创建用户后能正确获取"""
        # 创建用户
        response = client.post('/api/users', json={
            'name': 'Alice',
            'email': 'alice@example.com'
        })
        assert response.status_code == 201
        user_id = response.json['id']

        # 获取用户
        response = client.get(f'/api/users/{user_id}')
        assert response.status_code == 200
        assert response.json['name'] == 'Alice'
```

## 支持的测试框架

| 语言 | 框架 |
|------|------|
| JavaScript/TypeScript | Jest, Mocha, Vitest |
| Python | pytest, unittest, nose2 |
| Java | JUnit, TestNG |
| Go | testing, Ginkgo, Goconvey |

## 最佳实践

1. **AAA模式**：遵循 Arrange-Act-Assert 结构
2. **测试命名**：使用描述性名称，如 `should_return_error_when_email_is_invalid`
3. **单一职责**：每个测试只验证一个行为
4. **边界覆盖**：覆盖正常值、边界值、异常值
5. **独立性**：测试之间相互独立，不依赖执行顺序
6. **可重复性**：测试应能重复执行并得到一致结果

## 适用场景

- 新功能开发后的测试生成
- 遗留代码的测试补充
- 重构时的回归测试
- TDD开发辅助
- CI/CD自动化测试
