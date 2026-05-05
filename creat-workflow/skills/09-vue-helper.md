# Vue开发助手

> Agent: frontend-agent

## 功能描述

生成 Vue 3 组件和 Composition API 代码，支持 TypeScript 和 Pinia 状态管理。

## 使用场景

- 开发 Vue 新组件
- 使用 Composition API 重构
- 集成 Pinia 状态管理

## 使用方法

```markdown
使用 Vue开发助手 生成以下组件：

组件描述：[组件功能]
API 来源：[REST/GraphQL]
状态需求：[本地/全局]

请生成：
1. TypeScript 类型定义
2. Vue 3 组件（Composition API）
3. Pinia Store（如需要）
4. 测试用例
```

## 输出模板

```vue
<template>
  <div class="item-card">
    <h3>{{ item.name }}</h3>
    <p>{{ item.description }}</p>
    <div class="actions">
      <button @click="handleEdit">编辑</button>
      <button @click="handleDelete">删除</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { useItemsStore } from '@/stores/items';

interface Item {
  id: number;
  name: string;
  description: string;
}

const props = defineProps<{
  item: Item;
}>();

const emit = defineEmits<{
  edit: [item: Item];
  delete: [id: number];
}>();

const itemsStore = useItemsStore();

const handleEdit = () => {
  emit('edit', props.item);
};

const handleDelete = () => {
  emit('delete', props.item.id);
};
</script>

<style scoped>
.item-card {
  padding: 1.5rem;
  background: white;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
}

.actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}
</style>
```

## 最佳实践

- 使用 `<script setup>` 语法
- 类型定义使用 TypeScript
- 状态使用 Pinia 管理
- 样式使用 Scoped CSS

## 相关 Skills

- React开发助手
- TailwindCSS生成器
- 单元测试生成器
