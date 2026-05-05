# Jenkins Pipeline Builder - Jenkins Pipeline 构建器

## 用途说明

Jenkins Pipeline Builder 用于创建和管理 Jenkins CI/CD Pipeline，支持声明式和脚本式 Pipeline。

## 核心能力

- **Pipeline 生成**：生成 Jenkinsfile
- **阶段模板**：提供常用阶段模板
- **并行执行**：配置并行构建
- **制品管理**：构建产物管理
- **通知集成**：邮件、Slack 通知

## 使用方式

```
请使用 jenkins-pipeline-builder 创建 Pipeline
语言：[declarative/scripted]
节点：[kubernetes/docker]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| syntax | string | 否 | declarative | 语法类型 |
| agent | string | 否 | any | 执行代理 |
| repositories | array | 否 | [] | 代码仓库 |

## 使用示例

```groovy
// 生成 Jenkins Pipeline
import { JenkinsPipeline } from 'jenkins-pipeline-builder';

const pipeline = new JenkinsPipeline({
  syntax: 'declarative',
  agent: { kubernetes: 'jenkins-agent' }
});

// 添加阶段
pipeline.addStage('Checkout', {
  steps: 'git checkout $GIT_COMMIT'
});

pipeline.addStage('Build', {
  parallel: ['Frontend': 'npm run build', 'Backend': 'mvn package']
});

pipeline.addStage('Test', {
  steps: [
    'npm test',
    'npm run e2e'
  ],
  post: {
    always: 'junit test-results/**/*.xml'
  }
});

pipeline.addStage('Deploy', {
  when: { branch 'main' },
  steps: 'kubectl apply -f k8s/'
});

pipeline.addNotification({
  type: 'slack',
  channel: '#ci-cd',
  onSuccess: true,
  onFailure: true
});

const jenkinsfile = pipeline.generate();
pipeline.writeToFile('./Jenkinsfile');
```

## 最佳实践

1. **环境隔离**：不同环境使用不同配置
2. **缓存策略**：利用构建缓存加速
3. **失败处理**：合理的重试和超时
4. **制品追溯**：保留构建产物历史
5. **安全扫描**：集成安全扫描步骤
