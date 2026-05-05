# Form Generator - 表单生成器

专业的表单生成工具，支持 React Hook Form、React Final Form、Vue VeeValidate 等主流表单库，自动生成表单结构、验证规则、错误提示和提交处理逻辑。

## 核心能力

- **多框架支持**：React、Vue、原生 HTML5
- **表单库集成**：React Hook Form、React Final Form、VeeValidate
- **验证规则**：必填、邮箱、手机、URL、自定义正则
- **复杂字段**：数组字段、嵌套对象、条件字段
- **UI 组件**：自动生成 Input、Select、DatePicker 等
- **样式方案**：Tailwind、Chakra UI、Ant Design

## 使用方式

```
/form-generator [选项]

选项：
  --framework    框架：react|vue|vanilla
  --library      表单库：react-hook-form|final-form|veevalidate
  --form-name    表单名称
  --fields       字段定义（JSON）
  --validation   验证规则
  --ui-library   UI 库：tailwind|chakra|antd|mui
  --typescript   使用 TypeScript
  --dir          输出目录
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| framework | string | 是 | - | 目标框架 |
| library | string | 是 | - | 表单库 |
| formName | string | 是 | - | 表单名称 |
| fields | Field[] | 是 | - | 字段定义数组 |
| validation | ValidationRules | 否 | {} | 验证规则 |
| uiLibrary | string | 否 | tailwind | UI 组件库 |
| typescript | boolean | 否 | true | 使用 TypeScript |
| dir | string | 否 | ./forms | 输出目录 |

## 字段类型

```typescript
// 字段定义接口
interface Field {
  name: string;           // 字段名（支持嵌套：user.address.city）
  type: FieldType;        // 字段类型
  label: string;          // 标签
  placeholder?: string;   // 占位符
  defaultValue?: any;     // 默认值
  required?: boolean;     // 是否必填
  disabled?: boolean;      // 是否禁用
  visible?: boolean;      // 是否显示
  options?: Option[];      // Select/Radio/Checkbox 选项
  validation?: ValidationRule[];
}

type FieldType = 
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'textarea'
  | 'select'
  | 'multiselect'
  | 'radio'
  | 'checkbox'
  | 'switch'
  | 'date'
  | 'datetime'
  | 'time'
  | 'file'
  | 'image'
  | 'color'
  | 'range'
  | 'hidden';
```

## React Hook Form 示例

```typescript
// forms/LoginForm.tsx
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// 验证 Schema
const loginSchema = z.object({
  email: z.string().email('请输入有效的邮箱地址'),
  password: z.string().min(8, '密码至少8个字符').max(20, '密码最多20个字符'),
  remember: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

// 表单组件
export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      remember: false,
    },
  });

  const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
    await loginAPI(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="email">邮箱</label>
        <input
          id="email"
          type="email"
          {...register('email')}
          className={errors.email ? 'input-error' : 'input'}
        />
        {errors.email && <span className="error">{errors.email.message}</span>}
      </div>

      <div>
        <label htmlFor="password">密码</label>
        <input
          id="password"
          type="password"
          {...register('password')}
          className={errors.password ? 'input-error' : 'input'}
        />
        {errors.password && <span className="error">{errors.password.message}</span>}
      </div>

      <label className="flex items-center gap-2">
        <input type="checkbox" {...register('remember')} />
        <span>记住我</span>
      </label>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? '登录中...' : '登录'}
      </button>
    </form>
  );
}
```

## 复杂表单：动态数组字段

```typescript
// Dynamic Array Fields
const experienceSchema = z.object({
  experiences: z.array(z.object({
    company: z.string().min(1, '公司名称必填'),
    position: z.string().min(1, '职位必填'),
    startDate: z.string(),
    endDate: z.string().optional(),
    current: z.boolean().optional(),
  })).min(1, '至少添加一条工作经历'),
});

// Component with Field Array
export function ExperienceForm() {
  const { register, control, handleSubmit } = useForm({
    resolver: zodResolver(experienceSchema),
    defaultValues: { experiences: [{ company: '', position: '' }] },
  });
  
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'experiences',
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      {fields.map((field, index) => (
        <div key={field.id} className="field-group">
          <input {...register(`experiences.${index}.company`)} placeholder="公司" />
          <input {...register(`experiences.${index}.position`)} placeholder="职位" />
          <button type="button" onClick={() => remove(index)}>删除</button>
        </div>
      ))}
      <button type="button" onClick={() => append({ company: '', position: '' })}>
        添加经历
      </button>
    </form>
  );
}
```

## Vue VeeValidate 示例

```vue
<script setup lang="ts">
import { useForm, Field, FieldArray } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import * as z from 'zod';

const schema = toTypedSchema(z.object({
  name: z.string().min(2, '姓名至少2个字符'),
  email: z.string().email('无效的邮箱格式'),
  skills: z.array(z.string()).min(1, '至少选择一个技能'),
}));

const { handleSubmit, errors, values } = useForm({
  validationSchema: schema,
  initialValues: {
    name: '',
    email: '',
    skills: [],
  },
});

const onSubmit = handleSubmit((values) => {
  console.log('Form submitted:', values);
});
</script>

<template>
  <form @submit="onSubmit" class="form">
    <Field name="name" v-slot="{ field, errorMessage }">
      <div>
        <label>姓名</label>
        <input v-bind="field" :class="{ error: errorMessage }" />
        <span class="error">{{ errorMessage }}</span>
      </div>
    </Field>

    <Field name="email" v-slot="{ field, errorMessage }">
      <div>
        <label>邮箱</label>
        <input v-bind="field" type="email" :class="{ error: errorMessage }" />
        <span class="error">{{ errorMessage }}</span>
      </div>
    </Field>

    <button type="submit">提交</button>
  </form>
</template>
```

## 验证规则

| 规则 | 说明 | 示例 |
|------|------|------|
| required | 必填 | `{ required: '此字段必填' }` |
| min | 最小长度/值 | `{ min: 8, message: '至少8个字符' }` |
| max | 最大长度/值 | `{ max: 20, message: '最多20个字符' }` |
| pattern | 正则验证 | `{ pattern: /^\d+$/, message: '仅数字' }` |
| minLength | 数组最小长度 | `{ minLength: 1 }` |
| validate | 自定义函数 | `{ validate: (v) => v > 0 }` |

## 目录结构

```
forms/
├── LoginForm/
│   ├── LoginForm.tsx
│   ├── LoginForm.schema.ts
│   ├── LoginForm.test.tsx
│   └── index.ts
├── ContactForm/
│   └── ...
└── types/
    └── form.types.ts
```
