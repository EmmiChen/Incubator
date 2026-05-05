# Pagination Control - 分页组件

## 用途说明

Pagination Control（分页组件）用于分页展示数据，支持页码跳转、每页条数选择、总数显示等功能。

## 核心能力

- **页码展示**：显示页码和跳转
- **每页条数**：支持选择每页显示数量
- **上一页/下一页**：基础翻页控制
- **首页/末页**：快速跳转
- **总数显示**：显示总记录数

## 使用方式

```
请使用 pagination-control 创建分页
显示模式：[simple/full]
每页条数：[10/20/50/100]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| current | number | 是 | 1 | 当前页码 |
| total | number | 是 | 0 | 总记录数 |
| pageSize | number | 否 | 10 | 每页条数 |
| showSizeChanger | boolean | 否 | true | 显示条数选择 |
| showTotal | boolean | 否 | true | 显示总数 |

## 使用示例

```jsx
import { Pagination } from 'pagination-control';

<Pagination
  current={currentPage}
  total={totalRecords}
  pageSize={pageSize}
  showSizeChanger
  showTotal={(total) => `共 ${total} 条`}
  onChange={(page, size) => handleChange(page, size)}
/>
```

## 最佳实践

1. **合理页码范围**：显示合理的页码数量
2. **键盘支持**：支持方向键导航
3. **保持状态**：切换页码保持其他筛选条件
4. **懒加载数据**：页码变化时懒加载数据
5. **无障碍**：ARIA 分页 role
