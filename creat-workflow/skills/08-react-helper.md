# React开发助手

> Agent: frontend-agent

## 功能描述

生成 React 组件和 Hooks，包含 TypeScript 类型、状态管理、API 调用。

## 使用场景

- 开发 React 新组件
- 重构现有组件
- 学习 React 最佳实践

## 使用方法

```markdown
使用 React开发助手 生成以下组件：

组件描述：[组件功能]
数据来源：[API/本地状态/Props]
交互需求：[用户操作]

请生成：
1. TypeScript 类型定义
2. 组件代码（支持 Hooks）
3. 样式方案（TailwindCSS）
4. 测试用例
```

## 输出模板

```tsx
import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cn } from '@/lib/utils';

// 类型定义
interface Item {
  id: number;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

interface ItemFormData {
  name: string;
  description: string;
}

// 组件Props
interface ItemCardProps {
  item: Item;
  onEdit?: (item: Item) => void;
  onDelete?: (id: number) => void;
}

// 主组件
export function ItemCard({ item, onEdit, onDelete }: ItemCardProps) {
  return (
    <div className="bg-white rounded-xl border p-6 hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold">{item.name}</h3>
      <p className="text-gray-500 mt-2">{item.description}</p>
      <div className="flex gap-2 mt-4">
        <button onClick={() => onEdit?.(item)}>编辑</button>
        <button onClick={() => onDelete?.(item.id)}>删除</button>
      </div>
    </div>
  );
}

// Hook 示例
export function useItems() {
  return useQuery({
    queryKey: ['items'],
    queryFn: async () => {
      const res = await fetch('/api/items');
      return res.json();
    },
  });
}
```

## 最佳实践

- 使用 TypeScript 确保类型安全
- 使用 TanStack Query 管理服务端状态
- 组件保持单一职责
- 样式使用 TailwindCSS

## 相关 Skills

- Vue开发助手
- TailwindCSS生成器
- 单元测试生成器
