# Test File Generator - 测试文件生成

专业的单元测试和集成测试文件生成工具，支持 Jest、Vitest、React Testing Library、Vue Test Utils、Playwright，自动生成测试用例、Mock 配置和覆盖率报告。

## 核心能力

- **多框架支持**：React、Vue、原生 JS
- **测试框架**：Jest、Vitest、Mocha
- **组件测试**：React Testing Library、Vue Test Utils
- **E2E 测试**：Playwright、Cypress
- **Mock 生成**：自动 Mock 文件/模块
- **覆盖率**：自动配置覆盖率报告
- **CI 集成**：GitHub Actions 配置

## 使用方式

```
/test-file-generator [选项]

选项：
  --framework    框架：react|vue|vanilla
  --test-framework  测试框架：jest|vitest|playwright
  --file         源文件路径
  --type         测试类型：unit|integration|e2e|snapshot
  --with-mock    生成 Mock 文件
  --coverage     启用覆盖率
  --dir          输出目录
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| framework | string | 是 | - | 目标框架 |
| testFramework | string | 是 | jest | 测试框架 |
| file | string | 是 | - | 源文件路径 |
| type | string | 否 | unit | 测试类型 |
| withMock | boolean | 否 | true | 生成 Mock |
| coverage | boolean | 否 | true | 启用覆盖率 |
| dir | string | 否 | ./__tests__ | 输出目录 |

## Jest + React Testing Library 示例

```tsx
// components/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

// 基础渲染测试
describe('Button', () => {
  describe('Rendering', () => {
    it('renders with correct text', () => {
      render(<Button>Click me</Button>);
      expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
    });

    it('renders with default variant', () => {
      render(<Button>Default</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('primary');
    });
  });

  describe('Interactions', () => {
    it('calls onClick when clicked', async () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click</Button>);
      
      fireEvent.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('does not call onClick when disabled', () => {
      const handleClick = jest.fn();
      render(<Button disabled onClick={handleClick}>Disabled</Button>);
      
      fireEvent.click(screen.getByRole('button'));
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('Variants', () => {
    it('renders primary variant', () => {
      render(<Button variant="primary">Primary</Button>);
      expect(screen.getByRole('button')).toHaveClass('primary');
    });

    it('renders secondary variant', () => {
      render(<Button variant="secondary">Secondary</Button>);
      expect(screen.getByRole('button')).toHaveClass('secondary');
    });
  });
});
```

## Vitest + Vue Test Utils 示例

```typescript
// composables/useCounter.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { useCounter } from './useCounter';

describe('useCounter', () => {
  it('initializes with default value', () => {
    const { count } = useCounter();
    expect(count.value).toBe(0);
  });

  it('initializes with custom value', () => {
    const { count } = useCounter(10);
    expect(count.value).toBe(10);
  });

  it('increments count', () => {
    const { count, increment } = useCounter();
    increment();
    expect(count.value).toBe(1);
  });

  it('decrements count', () => {
    const { count, decrement } = useCounter(5);
    decrement();
    expect(count.value).toBe(4);
  });

  it('resets count', () => {
    const { count, increment, reset } = useCounter();
    increment();
    increment();
    reset();
    expect(count.value).toBe(0);
  });

  it('computes doubleCount correctly', () => {
    const { doubleCount, increment } = useCounter(2);
    expect(doubleCount.value).toBe(4);
    increment();
    expect(doubleCount.value).toBe(6);
  });
});
```

## Mock 配置

```typescript
// __mocks__/axios.ts
export default {
  get: jest.fn().mockResolvedValue({ data: {} }),
  post: jest.fn().mockResolvedValue({ data: {} }),
  put: jest.fn().mockResolvedValue({ data: {} }),
  delete: jest.fn().mockResolvedValue({ data: {} }),
};

// jest.setup.ts
beforeEach(() => {
  jest.clearAllMocks();
});

// 使用 Mock
describe('UserService', () => {
  it('fetches user data', async () => {
    const mockUser = { id: 1, name: 'John' };
    (axios.get as jest.Mock).mockResolvedValueOnce({ data: mockUser });

    const user = await userService.getUser(1);
    
    expect(axios.get).toHaveBeenCalledWith('/users/1');
    expect(user).toEqual(mockUser);
  });
});
```

## API 测试

```typescript
// api/user.api.test.ts
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import { renderHook, waitFor } from '@testing-library/react';
import { useUser } from './useUser';

const server = setupServer(
  rest.get('/api/users/:id', (req, res, ctx) => {
    return res(
      ctx.json({ id: 1, name: 'John', email: 'john@example.com' })
    );
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('useUser', () => {
  it('fetches user successfully', async () => {
    const { result } = renderHook(() => useUser(1));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual({ id: 1, name: 'John' });
  });

  it('handles error', async () => {
    server.use(
      rest.get('/api/users/:id', (req, res, ctx) => {
        return res(ctx.status(404));
      })
    );

    const { result } = renderHook(() => useUser(999));

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
```

## E2E 测试 (Playwright)

```typescript
// e2e/login.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Login Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('successful login', async ({ page }) => {
    await page.getByLabel('Email').fill('user@example.com');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL('/dashboard');
    await expect(page.getByText('Welcome')).toBeVisible();
  });

  test('shows error on invalid credentials', async ({ page }) => {
    await page.getByLabel('Email').fill('invalid@example.com');
    await page.getByLabel('Password').fill('wrongpassword');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByRole('alert')).toContainText('Invalid credentials');
  });

  test('validates required fields', async ({ page }) => {
    await page.getByRole('button', { name: 'Login' }).click();
    
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
  });
});
```

## 配置示例

```javascript
// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  testMatch: ['**/__tests__/**/*.test.[jt]s?(x)'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
};
```

## 目录结构

```
__tests__/
├── unit/
│   ├── components/
│   │   └── Button.test.tsx
│   ├── hooks/
│   │   └── useCounter.test.ts
│   └── utils/
│       └── format.test.ts
├── integration/
│   └── user.test.ts
├── e2e/
│   ├── login.spec.ts
│   └── dashboard.spec.ts
└── __mocks__/
    ├── axios.ts
    └── fileMock.js
```

## 最佳实践

1. **测试行为而非实现**：使用 Testing Library 的查询方式
2. **Arrange-Act-Assert**：清晰的测试结构
3. **单一职责**：每个测试只验证一个功能点
4. **Mock 外部依赖**：API、计时器、本地存储
5. **有意义的测试名称**：描述测试场景和期望结果
