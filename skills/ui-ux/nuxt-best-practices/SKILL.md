# Nuxt 最佳实践 (Nuxt Best Practices)

## 用途说明
Nuxt 框架官方最佳实践技能，涵盖服务端渲染（SSR）、性能优化、模块生态和数据获取模式。

## 核心能力

### 1. 项目初始化与配置

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxtjs/color-mode',
    '@vueuse/nuxt',
    '@pinia/nuxt',
  ],
  
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'My Nuxt App',
      meta: [
        { name: 'description', content: 'My amazing Nuxt application' }
      ]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  
  css: ['~/assets/css/main.css'],
  
  nitro: {
    preset: 'vercel',   // 部署目标
  },
  
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || '/api'
    }
  }
});
```

### 2. 数据获取模式

```vue
<template>
  <div>
    <div v-if="pending">加载中...</div>
    <div v-else-if="error">{{ error.message }}</div>
    <div v-else>
      <h1>{{ product.title }}</h1>
      <p>{{ product.description }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
// 自动缓存，SSR时在服务端执行
const { data: product, pending, error } = await useFetch('/api/products/1', {
  key: 'product-1',
  lazy: true,  // 客户端懒加载
  server: true, // SSR时也获取
});

// 复杂数据获取
const { data: products, refresh } = await useAsyncData('products', async () => {
  const [products, categories] = await Promise.all([
    $fetch('/api/products'),
    $fetch('/api/categories')
  ]);
  
  return { products, categories };
});
</script>
```

### 3. 自动导入与组件

```vue
<script setup lang="ts">
// Nuxt 自动导入 composables 目录中的函数
const counter = useCounter();    // composables/useCounter.ts
const { user } = useAuth();      // composables/useAuth.ts

// VueUse 自动导入（如安装了模块）
const mouse = useMouse();
const { x, y } = useWindowScroll();
</script>

<template>
  <div>
    <!-- 组件自动导入 -->
    <MyButton variant="primary" />
    <UserCard :user="user" />
    
    <!-- 客户端独占渲染 -->
    <ClientOnly>
      <HeavyChart />
      <template #fallback>
        <ChartSkeleton />
      </template>
    </ClientOnly>
  </div>
</template>
```

## 使用方法
```
使用 nuxt-best-practices 初始化一个 Nuxt 3 项目。
帮我配置 Nuxt 的 SSR 和自动导入功能。
用 useFetch 实现带缓存的产品列表页面。
```

## 最佳实践
1. **目录即路由**：`pages/` 目录结构自动映射路由
2. **useFetch vs useAsyncData**：简单 API 用 useFetch，复杂聚合用 useAsyncData
3. **layers 复用**：用 Nuxt Layers 共享公共配置和组件
4. **Server Routes**：用 `server/api/` 替代独立的后端服务
5. **懒加载**：非首屏组件用 `lazy: true`
6. **ClientOnly**：第三方库和重组件用 ClientOnly 包裹
