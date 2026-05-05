# Terraform Generator - Terraform 配置生成器

## 用途说明

Terraform Generator 用于自动生成 Terraform 配置文件，支持常见云资源的标准化模板生成。

## 核心能力

- **云支持**：AWS、Azure、GCP、阿里云
- **资源模板**：VPC、EC2、RDS、K8s 等
- **模块生成**：生成可复用的 Terraform 模块
- **状态管理**：状态文件配置指导
- **变量处理**：自动生成 variables 和 outputs

## 使用方式

```
请使用 terraform-generator 生成配置
云平台：[aws/azure/gcp]
资源类型：[vpc/ec2/rds]
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| provider | string | 是 | aws | 云提供商 |
| resources | array | 是 | - | 资源列表 |
| region | string | 否 | us-east-1 | 区域 |
| stateBackend | string | 否 | s3 | 状态后端 |

## 使用示例

```hcl
# 生成 Terraform 配置
import { TerraformGenerator } from 'terraform-generator';

const gen = new TerraformGenerator({
  provider: 'aws',
  region: 'ap-southeast-1'
});

// 生成 VPC
gen.addModule('vpc', {
  name: 'my-vpc',
  cidr: '10.0.0.0/16',
  availabilityZones: ['ap-southeast-1a', 'ap-southeast-1b'],
  publicSubnets: ['10.0.1.0/24', '10.0.2.0/24'],
  privateSubnets: ['10.0.11.0/24', '10.0.12.0/24']
});

// 生成 RDS
gen.addModule('rds', {
  identifier: 'my-db',
  engine: 'postgres',
  engineVersion: '14.7',
  instanceClass: 'db.t3.medium',
  allocatedStorage: 100
});

// 输出配置
const config = gen.generate();
gen.writeToFile('./infra');
```

## 最佳实践

1. **后端配置**：使用远程状态后端
2. **状态锁定**：启用状态文件锁定
3. **命名规范**：使用标准化命名
4. **版本锁定**：锁定 Provider 版本
5. **模块复用**：提取公共模块
