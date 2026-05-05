# Code Snippet Library - 代码片段库

可复用代码片段的有序集合，按编程语言和使用场景分类，可搜索。

## 核心能力

- **片段搜索**：关键词快速搜索
- **语言过滤**：按语言筛选
- **分类浏览**：按类别查看
- **模板渲染**：自定义变量替换
- **片段预览**：查看完整代码

## 使用方法

```
@code-snippet-library [关键词]
@code-snippet-library --list algorithms
@code-snippet-library --get binary-search
```

## 分类

| 分类 | 示例 |
|------|------|
| algorithms | 排序、搜索、图算法 |
| data_structures | 链表、树、哈希表 |
| patterns | 单例、工厂、观察者 |
| utilities | 日期、字符串、验证 |
| api | REST客户端、WebSocket |
| database | CRUD、迁移、查询 |

## 支持语言

JavaScript, TypeScript, Python, Java, Go, Rust, C#, SQL, Bash

## 输出示例

```javascript
// 二分查找
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
```

## 适用场景

- 常见模式快速复用
- 学习参考
- 代码模板生成
