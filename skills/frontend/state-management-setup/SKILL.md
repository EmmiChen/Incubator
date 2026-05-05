# State Management Setup - 状态管理初始化

快速搭建前端状态管理架构，支持 React Context、Zustand、Redux Toolkit、Vue Pinia、Jotai 等主流方案，自动生成 store 结构、actions、reducers 和测试配置。

## 核心能力

- **多框架支持**：React、Vue、Solid
- **多种方案**：Context API、Zustand、Redux Toolkit、Pinia、Jotai
- **TypeScript First**：完整的类型推导
- **中间件集成**：Logger、Persistence、Async Thunk
- **DevTools 支持**：开发工具调试集成
- **测试脚手架**：Jest/Vitest 测试模板

## 使用方式

```
/state-management-setup [选项]

选项：
  --framework    框架：react|vue|solid
  --solution     方案：context|zustand|redux|pinia|jotai
  --store-name   Store 名称
  --with-persist 启用持久化
  --with-logger  启用日志中间件
  --typescript   使用 TypeScript
  --dir          输出目录
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| framework | string | 是 | - | 目标框架 |
| solution | string | 是 | - | 状态管理方案 |
| storeName | string | 是 | - | Store 名称 |
| withPersist | boolean | 否 | false | 启用 localStorage 持久化 |
| withLogger | boolean | 否 | false | 启用日志中间件 |
| typescript | boolean | 否 | true | 使用 TypeScript |
| dir | string | 否 | ./store | 输出目录 |

## Zustand 方案 (React)

```typescript
// store/useCounterStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export const useCounterStore = create<CounterState>()(
  persist(
    (set) => ({
      count: 0,
      increment: () => set((state) => ({ count: state.count + 1 })),
      decrement: () => set((state) => ({ count: state.count - 1 })),
      reset: () => set({ count: 0 }),
    }),
    {
      name: 'counter-storage',
    }
  )
);

// 使用
function Counter() {
  const { count, increment } = useCounterStore();
  return (
    <div>
      <span>{count}</span>
      <button onClick={increment}>+</button>
    </div>
  );
}
```

## Redux Toolkit 方案 (React)

```typescript
// store/counterSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CounterState {
  count: number;
  status: 'idle' | 'loading';
}

const initialState: CounterState = {
  count: 0,
  status: 'idle',
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.count += 1;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    setCount: (state, action: PayloadAction<number>) => {
      state.count = action.payload;
    },
  },
});

export const { increment, decrement, setCount } = counterSlice.actions;
export default counterSlice.reducer;
```

```typescript
// store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

## Pinia 方案 (Vue)

```typescript
// stores/user.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export const useUserStore = defineStore('user', () => {
  // State
  const user = ref<User | null>(null);
  const token = ref<string | null>(null);
  const isLoading = ref(false);

  // Getters
  const isAuthenticated = computed(() => !!token.value);
  const userName = computed(() => user.value?.name ?? 'Guest');

  // Actions
  async function login(credentials: { email: string; password: string }) {
    isLoading.value = true;
    try {
      const response = await api.login(credentials);
      token.value = response.token;
      user.value = response.user;
      localStorage.setItem('token', response.token);
    } finally {
      isLoading.value = false;
    }
  }

  function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('token');
  }

  return {
    user,
    token,
    isLoading,
    isAuthenticated,
    userName,
    login,
    logout,
  };
});
```

## Jotai 方案 (React)

```typescript
// atoms/counterAtoms.ts
import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

// Primitive atoms
export const countAtom = atomWithStorage<number>('count', 0);
export const stepAtom = atom(1);

// Derived atom
export const doubleCountAtom = atom((get) => get(countAtom) * 2);

// Writable derived atom
export const incrementAtom = atom(
  (get) => get(countAtom),
  (get, set) => {
    const step = get(stepAtom);
    set(countAtom, get(countAtom) + step);
  }
);

// Atom with async action
export const fetchUserAtom = atom(
  null,
  async (get, set, userId: string) => {
    set(userAtom, { status: 'loading' });
    try {
      const user = await api.getUser(userId);
      set(userAtom, { data: user, status: 'success' });
    } catch (error) {
      set(userAtom, { error, status: 'error' });
    }
  }
);
```

## 持久化配置

```typescript
// Zustand + Persist
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      // state
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => localStorage),
      // 仅持久化部分字段
      partialize: (state) => ({
        user: state.user,
        theme: state.theme,
      }),
    }
  )
);
```

## 目录结构

```
store/
├── index.ts                 # Store 入口
├── counter/
│   ├── counterSlice.ts      # Redux slice (RTK)
│   ├── useCounterStore.ts   # Zustand store
│   └── counter.test.ts      # 测试文件
├── user/
│   ├── userSlice.ts
│   ├── userSelectors.ts
│   └── user.test.ts
└── middleware/
    ├── logger.ts
    └── persistence.ts
```

## 中间件集成

### Logger 中间件
```typescript
// 中间件用于追踪状态变化
const loggerMiddleware = (set) => (fn) => (args) => {
  console.log('[State Update]', args);
  return set(fn)(args);
};
```

### Async Thunk (RTK)
```typescript
export const fetchUserAsync = createAsyncThunk(
  'user/fetchUser',
  async (userId: string) => {
    const response = await userApi.getById(userId);
    return response.data;
  }
);
```
