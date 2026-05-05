# Model Fine Tuner - 模型微调助手

## 用途说明

Model Fine Tuner 用于帮助用户完成大语言模型的微调流程，从数据准备到模型训练的一站式工具。

## 核心能力

- **数据准备**：数据清洗和格式化
- **训练配置**：自动配置训练超参数
- **LoRA 支持**：低秩适配器微调
- **训练监控**：实时监控训练进度
- **模型评估**：自动评估微调效果

## 使用方式

```
请使用 model-fine-tuner 微调模型
基础模型：[model-name]
微调方法：[full/lora/qlora]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| baseModel | string | 是 | - | 基础模型名称 |
| method | string | 否 | lora | 微调方法 |
| datasetPath | string | 是 | - | 数据集路径 |
| batchSize | number | 否 | 4 | 批大小 |

## 使用示例

```javascript
import { ModelFineTuner } from 'model-fine-tuner';

const tuner = new ModelFineTuner({
  baseModel: 'llama-2-7b',
  method: 'lora',
  outputDir: './fine-tuned-model'
});

// 准备数据
await tuner.prepareData({
  path: './training-data.jsonl',
  format: 'chatml'
});

// 开始训练
await tuner.train({
  epochs: 3,
  learningRate: 2e-4,
  warmupSteps: 100,
  onProgress: (metrics) => {
    console.log(`Step ${metrics.step}: Loss = ${metrics.loss}`);
  }
});

// 评估模型
const evaluation = await tuner.evaluate({
  testSet: './test-data.jsonl'
});
```

## 最佳实践

1. **数据质量**：确保训练数据的质量
2. **超参数**：根据模型大小调整学习率
3. **验证集**：留出验证集监控过拟合
4. **梯度检查点**：大模型使用梯度检查点
5. **评估指标**：选择与业务相关的评估指标
