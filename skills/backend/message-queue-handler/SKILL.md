# Message Queue Handler - 消息队列处理器

## 用途说明

Message Queue Handler 用于创建消息队列的消费者和生产者，支持 RabbitMQ、Kafka、Redis 等多种队列实现。

## 核心能力

- **多队列支持**：RabbitMQ、Kafka、Redis
- **消息发布**：可靠的消息发布机制
- **消息消费**：支持并发消费
- **重试机制**：失败消息自动重试
- **死信队列**：处理无法消费的消息

## 使用方式

```
请使用 message-queue-handler 创建队列处理器
类型：[rabbitmq/kafka/redis]
队列名：[queue-name]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| type | string | 是 | rabbitmq | 队列类型 |
| queueName | string | 是 | - | 队列名称 |
| concurrency | number | 否 | 1 | 并发数 |
| retryCount | number | 否 | 3 | 重试次数 |

## 使用示例

```javascript
import { MessageQueue } from 'message-queue-handler';

// 创建消费者
const consumer = new MessageQueue({
  type: 'rabbitmq',
  queueName: 'user-events',
  concurrency: 5
});

consumer.subscribe(async (msg) => {
  await processUserEvent(msg);
});

// 创建生产者
const producer = new MessageQueue({
  type: 'rabbitmq',
  queueName: 'notifications'
});

await producer.publish({ type: 'email', to: 'user@example.com' });
```

## 最佳实践

1. **幂等性**：消费者需要保证幂等
2. **超时处理**：设置合理的消息超时
3. **监控告警**：监控队列积压情况
4. **顺序保证**：需要时使用分区保证顺序
5. **优雅关闭**：关闭时处理完正在处理的消息
