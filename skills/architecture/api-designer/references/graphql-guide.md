# GraphQL 设计指南

## Schema 设计原则

### 类型定义
```graphql
type User {
  id: ID!
  name: String!
  email: String!
  posts: [Post!]!
  createdAt: DateTime!
}

type Post {
  id: ID!
  title: String!
  content: String!
  author: User!
  comments: [Comment!]!
  publishedAt: DateTime
}

type Comment {
  id: ID!
  content: String!
  author: User!
  createdAt: DateTime!
}
```

### 查询设计
```graphql
type Query {
  user(id: ID!): User
  users(limit: Int, offset: Int): [User!]!
  postsByAuthor(authorId: ID!): [Post!]!
}

type Mutation {
  createUser(input: CreateUserInput!): User!
  updateUser(id: ID!, input: UpdateUserInput!): User!
  deleteUser(id: ID!): Boolean!
}
```

## Resolver 优化

### N+1 问题解决
```javascript
// DataLoader 批量加载
const userLoader = new DataLoader(keys => batchGetUsers(keys));

const resolvers = {
  Post: {
    author: (post, args, context) => userLoader.load(post.authorId)
  }
};
```

## 最佳实践

1. 使用 Relay 规范（节点、连接、PageInfo）
2. 避免深度嵌套查询
3. 实现查询复杂度限制
4. 合理使用 DataLoader
5. Schema 版本管理策略
