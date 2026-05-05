# Vue.js 最佳实践 (Vue Best Practices)

## 用途说明
Vue.js 官方最佳实践指南，包含组合式 API、组件设计模式、TypeScript 集成和性能优化。

## 核心能力

### 1. 组合式 API 模式

```vue
<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue';

// 响应式状态
const count = ref(0);
const user = ref<User | null>(null);

// 计算属性
const doubleCount = computed(() => count.value * 2);

// 监听
watch(count, (newVal, oldVal) => {
  console.log(`count changed: ${oldVal} → ${newVal}`);
});

// 生命周期
onMounted(async () => {
  user.value = await fetchUser();
});

// 方法
function increment() {
  count.value++;
}
</script>

<template>
  <div>
    <p>{{ count }} × 2 = {{ doubleCount }}</p>
    <button @click="increment">+1</button>
    <div v-if="user">
      <p>欢迎, {{ user.name }}!</p>
    </div>
  </div>
</template>
```

### 2. 自定义组合函数

```typescript
// composables/useCounter.ts
export function useCounter(initialValue = 0) {
  const count = ref(initialValue);
  
  function increment(step = 1) {
    count.value += step;
  }
  
  function decrement(step = 1) {
    count.value -= step;
  }
  
  function reset() {
    count.value = initialValue;
  }
  
  return {
    count: readonly(count),
    increment,
    decrement,
    reset,
  };
}

// 使用
const { count, increment, decrement } = useCounter(10);
```

### 3. 组件设计模式

```vue
<script setup lang="ts">
// props 定义
interface Props {
  title: string;
  description?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  description: '',
  variant: 'primary',
  disabled: false,
});

// emits 定义
const emit = defineEmits<{
  click: [event: MouseEvent];
  'update:modelValue': [value: string];
}>();

// v-model 支持
const model = defineModel<string>();
</script>

<template>
  <button
    :class="['btn', `btn--${variant}`, { 'btn--disabled': disabled }]"
    :disabled="disabled"
    @click="emit('click', $event)"
  >
    <slot name="icon" />
    <span>{{ title }}</span>
    <slot />
  </button>
</template>
```

### 4. 性能优化

```vue
<script setup lang="ts">
import { shallowRef, triggerRef } from 'vue';

// 1. 使用 shallowRef/shallowReactive 减少深层响应式开销
const largeList = shallowRef<Item[]>([]);

function updateList(items: Item[]) {
  largeList.value = items;
  triggerRef(largeList);
}

// 2. v-memo 缓存
// v-memo="[item.id, item.changed]"

// 3. keep-alive 缓存组件
// <KeepAlive>
//   <component :is="currentView" />
// </KeepAlive>

// 4. 异步组件
const HeavyComponent = defineAsyncComponent(() =>
  import('@/components/HeavyComponent.vue')
);
</script>
```

## 使用方法
```
使用 vue-best-practices 技能，帮我设计一个可复用的弹窗组件。
用组合式 API 重构这个 Options API 组件。
我的 Vue 应用列表渲染很卡，帮我优化性能。
```

## 最佳实践
1. **Script Setup**：优先使用 `<script setup>` 语法
2. **组合函数**：将逻辑抽取到 `composables/` 目录
3. **TypeScript**：所有 props 和 emits 使用 TypeScript 定义
4. **单向数据流**：始终遵循 props down, events up
5. **v-for 加 key**：用唯一 id 而非 index
6. **按需加载**：非首屏组件使用 defineAsyncComponent
7. **shallowRef**：大数据集使用 shallowRef 避免深层响应式开销
8. **Pinia 替代 Vuex**：状态管理使用 Pinia
