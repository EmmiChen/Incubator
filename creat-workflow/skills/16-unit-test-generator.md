# 单元测试生成器

> Agent: qa-agent

## 功能描述

生成单元测试用例，支持 Jest、Vitest、Mocha 框架，覆盖核心业务逻辑。

## 使用场景

- 开发完成后的测试编写
- 重构前的回归测试
- 提高代码覆盖率

## 使用方法

```markdown
使用 单元测试生成器 为以下代码生成测试：

代码文件：[粘贴代码]
测试框架：[Jest/Vitest]
测试目标：[要覆盖的场景]

请生成：
1. 测试用例
2. Mock 配置
3. 覆盖率报告
```

## 输出模板

### Jest 示例
```javascript
const { add, subtract, multiply, divide } = require('./math');

// 测试分组
describe('math utils', () => {
  // 正常场景
  describe('add', () => {
    it('should add two positive numbers', () => {
      expect(add(1, 2)).toBe(3);
    });

    it('should handle zero', () => {
      expect(add(5, 0)).toBe(5);
    });

    it('should handle negative numbers', () => {
      expect(add(-1, -2)).toBe(-3);
    });
  });

  // 边界场景
  describe('divide', () => {
    it('should divide two numbers', () => {
      expect(divide(6, 2)).toBe(3);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => divide(1, 0)).toThrow('Division by zero');
    });
  });

  // Mock 示例
  describe('fetchUser', () => {
    it('should fetch user by id', async () => {
      const mockUser = { id: 1, name: 'John' };
      global.fetch = jest.fn().mockResolvedValue({
        json: () => Promise.resolve(mockUser)
      });

      const user = await fetchUser(1);
      
      expect(fetch).toHaveBeenCalledWith('/api/users/1');
      expect(user).toEqual(mockUser);
    });
  });
});
```

### 覆盖率配置
```javascript
// jest.config.js
module.exports = {
  collectCoverage: true,
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70
    }
  }
};
```

## 最佳实践

- 测试用例命名清晰
- 使用 AAA 模式（Arrange-Act-Assert）
- Mock 外部依赖
- 覆盖正常和异常场景

## 相关 Skills

- E2E测试编排器
- React开发助手
- Node.js开发助手
