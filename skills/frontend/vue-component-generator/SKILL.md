# Vue Component Generator - Vue 组件生成器

专业的 Vue 3 组件快速生成工具，支持 Composition API、Options API、Pinia 集成、Vue Router 配置等，自动生成 TypeScript 类型和样式文件。

## 核心能力

- **Vue 3 支持**：Composition API + `<script setup>` 语法
- **TypeScript 支持**：完整的类型推导和接口定义
- **样式方案**：SCSS、Less、Tailwind CSS、UnoCSS
- **状态管理**：Pinia store 自动生成
- **路由配置**：Vue Router 页面组件自动注册
- **单元测试**：Vitest 测试文件生成

## 使用方式

```
/vue-component-generator [选项]

选项：
  --name         组件名称（PascalCase，必填）
  --type         组件类型：component|page|composable|layout
  --typescript   使用 TypeScript
  --style        样式方案：scss|less|tailwind|unocss|none
  --with-store   生成 Pinia store
  --with-router  注册 Vue Router
  --with-test    生成测试文件
  --dir          输出目录
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| name | string | 是 | - | 组件名称（PascalCase） |
| type | string | 否 | component | 组件类型 |
| typescript | boolean | 否 | true | 是否使用 TypeScript |
| style | string | 否 | scss | 样式方案 |
| withStore | boolean | 否 | false | 生成 Pinia store |
| withRouter | boolean | 否 | false | 注册路由 |
| withTest | boolean | 否 | false | 生成测试文件 |
| dir | string | 否 | ./components | 输出目录 |

## 组件类型

### 单文件组件 (SFC)
```vue
<script setup lang="ts">
import { ref, computed } from 'vue';

interface Props {
  title: string;
  count?: number;
}

const props = withDefaults(defineProps<Props>(), {
  count: 0,
});

const emit = defineEmits<{
  (e: 'update', value: number): void;
}>();

const doubleCount = computed(() => props.count * 2);

const increment = () => {
  emit('update', props.count + 1);
};
</script>

<template>
  <div class="counter">
    <h2>{{ title }}</h2>
    <p>Count: {{ count }} (Double: {{ doubleCount }})</p>
    <button @click="increment">Increment</button>
  </div>
</template>

<style scoped lang="scss">
.counter {
  padding: 20px;
  text-align: center;
  
  h2 {
    color: #333;
    margin-bottom: 16px;
  }
  
  button {
    padding: 8px 16px;
    background: #42b983;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
}
</style>
```

### Composable (组合式函数)
```typescript
// useCounter.ts
import { ref, computed } from 'vue';

export function useCounter(initialValue = 0) {
  const count = ref(initialValue);
  
  const doubleCount = computed(() => count.value * 2);
  
  const increment = () => count.value++;
  const decrement = () => count.value--;
  const reset = () => count.value = initialValue;
  
  return {
    count,
    doubleCount,
    increment,
    decrement,
    reset,
  };
}
```

### Pinia Store
```typescript
// stores/user.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { userApi } from '@/api/user';

interface User {
  id: string;
  name: string;
  email: string;
}

export const useUserStore = defineStore('user', () => {
  const user = ref<User | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
  
  const isLoggedIn = computed(() => !!user.value);
  
  async function fetchUser(id: string) {
    isLoading.value = true;
    error.value = null;
    try {
      user.value = await userApi.getById(id);
    } catch (e) {
      error.value = (e as Error).message;
    } finally {
      isLoading.value = false;
    }
  }
  
  function logout() {
    user.value = null;
  }
  
  return { user, isLoading, error, isLoggedIn, fetchUser, logout };
});
```

### 页面组件
```vue
<script setup lang="ts">
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useUserStore } from '@/stores/user';

const route = useRoute();
const userStore = useUserStore();

onMounted(() => {
  const userId = route.params.id as string;
  userStore.fetchUser(userId);
});
</script>

<template>
  <div class="user-page">
    <div v-if="userStore.isLoading">Loading...</div>
    <div v-else-if="userStore.error" class="error">{{ userStore.error }}</div>
    <div v-else-if="userStore.user">
      <h1>{{ userStore.user.name }}</h1>
      <p>{{ userStore.user.email }}</p>
    </div>
  </div>
</template>
```

## 目录结构

```
src/
├── components/
│   ├── Button/
│   │   ├── Button.vue
│   │   ├── Button.test.ts
│   │   └── index.ts
├── composables/
│   └── useCounter.ts
├── pages/
│   └── UserProfile.vue
├── stores/
│   └── user.ts
└── router/
    └── routes.ts
```

## 最佳实践

1. **使用 `<script setup>`**：更简洁的 Composition API 语法
2. **TypeScript First**：全程类型推导
3. **自动导入**：配合 unplugin-auto-import 使用
4. **组件拆分**：原子设计原则
5. **Provide/Inject**：跨层级状态共享
