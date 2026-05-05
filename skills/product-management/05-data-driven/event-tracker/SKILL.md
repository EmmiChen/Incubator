# 数据埋点设计器

## 用途说明

Event Tracker 用于设计数据埋点方案，确保数据采集完整、可分析。

## 埋点规范

### 命名规范
```
事件命名：模块_动作_对象
示例：user_login_success, order_submit_click
```

### 属性定义
| 属性 | 类型 | 说明 |
|------|------|------|
| user_id | string | 用户ID |
| timestamp | number | 时间戳 |
| platform | string | 平台 |
| version | string | 版本号 |

## 模板

```markdown
# 埋点方案

## 页面浏览
| 事件名 | 说明 | 属性 |
|--------|------|------|
| page_view | 页面浏览 | page_name, referrer |

## 按钮点击
| 事件名 | 说明 | 属性 |
|--------|------|------|
| btn_click | 按钮点击 | btn_name, page_name |

## 业务事件
| 事件名 | 说明 | 属性 |
|--------|------|------|
| order_submit | 提交订单 | order_amount, product_count |
| user_register | 用户注册 | register_channel |
```
