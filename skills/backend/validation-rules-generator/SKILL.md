# Validation Rules Generator

## 用途说明

Validation Rules Generator 提供数据验证规则的快速生成，支持多种验证场景、规则组合、自定义验证器和国际化错误消息。

## 使用方法

### 第一步：定义数据模型

```typescript
interface User {
  email: string;
  password: string;
  age: number;
  website?: string;
  role: 'admin' | 'user' | 'guest';
}
```

### 第二步：生成验证规则

```
为用户注册生成验证规则
邮箱：必填，邮箱格式
密码：必填，最少8位，包含大小写和数字
年龄：可选，18-120
角色：枚举 admin/user/guest
```

### 第三步：使用验证中间件

```typescript
app.post('/users', validate(rules), handler);
```

## 参数说明

| 参数 | 类型 | 必填 | 说明 | 示例 |
|------|------|------|------|------|
| rules | object | 是 | 验证规则对象 | { email: 'required|email' } |
| locale | string | 否 | 错误消息语言 | zh-CN |
| abortEarly | boolean | 否 | 首次失败停止 | false |

## 代码示例

### Validation Rules (Zod)

```typescript
// validation/schemas/UserSchema.ts
import { z } from 'zod';

// Registration schema
export const RegisterSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email format')
    .max(255, 'Email must be less than 255 characters')
    .transform(val => val.toLowerCase()),
  
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password must be less than 100 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  
  confirmPassword: z.string(),
  
  age: z
    .number()
    .int('Age must be an integer')
    .min(18, 'You must be at least 18 years old')
    .max(120, 'Age must be less than 120'),
  
  website: z
    .string()
    .url('Invalid URL format')
    .optional()
    .or(z.literal('')),
  
  role: z.enum(['admin', 'user', 'guest']),
  
  agreeToTerms: z
    .boolean()
    .refine(val => val === true, 'You must agree to the terms')
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword']
});

// Login schema
export const LoginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required')
});

// Type inference
export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
```

### Validation Rules (Joi)

```typescript
// validation/schemas/UserSchema.ts
import Joi from 'joi';

export const RegisterSchema = Joi.object({
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .min(1)
    .max(255)
    .required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'string.max': 'Email must be less than 255 characters',
      'any.required': 'Email is required'
    }),
  
  password: Joi.string()
    .min(8)
    .max(100)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .required()
    .messages({
      'string.min': 'Password must be at least 8 characters',
      'string.pattern.base': 'Password must contain uppercase, lowercase, number and special character'
    }),
  
  confirmPassword: Joi.string()
    .valid(Joi.ref('password'))
    .required()
    .messages({
      'any.only': 'Passwords do not match'
    }),
  
  age: Joi.number()
    .integer()
    .min(18)
    .max(120)
    .optional(),
  
  role: Joi.string()
    .valid('admin', 'user', 'guest')
    .default('user'),
  
  agreeToTerms: Joi.boolean()
    .valid(true)
    .required()
    .messages({
      'any.only': 'You must agree to the terms'
    })
});
```

### Express Validation Middleware

```typescript
// middleware/validation.ts
import { Request, Response, NextFunction } from 'express';
import { z, ZodError, ZodSchema } from 'zod';
import Joi, { ValidationError } from 'joi';

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

// Zod middleware factory
export function validateZod(schema: ZodSchema, options: ZodOptions = {}) {
  const { stripUnknown = true, abortEarly = false } = options;
  
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = schema.parse(req.body, {
        stripUnknown,
        errorMap: (issue, ctx) => ({
          message: getErrorMessage(issue),
          path: [...issue.path]
        })
      });
      
      req.body = result;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message,
          code: err.code
        }));
        
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Validation failed',
            details: errors
          }
        });
      }
      next(error);
    }
  };
}

// Joi middleware factory
export function validateJoi(schema: Joi.Schema, options: JoiOptions = {}) {
  return (req: Request, res: Response, next: NextFunction) => {
    const { abortEarly = false } = options;
    
    const { error, value } = schema.validate(req.body, {
      abortEarly,
      stripUnknown: true
    });
    
    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message,
        code: detail.type
      }));
      
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: errors
        }
      });
    }
    
    req.body = value;
    next();
  };
}
```

### Common Validation Rules

```typescript
// validation/rules/index.ts

// String validations
export const stringRules = {
  required: (message = 'This field is required') => 
    z.string().min(1, message),
  
  minLength: (min: number, field = 'This field') => 
    z.string().min(min, `${field} must be at least ${min} characters`),
  
  maxLength: (max: number, field = 'This field') => 
    z.string().max(max, `${field} must be less than ${max} characters`),
  
  pattern: (regex: RegExp, message: string) => 
    z.string().regex(regex, message),
  
  email: () => z.string().email('Invalid email format'),
  
  url: () => z.string().url('Invalid URL format'),
  
  uuid: () => z.string().uuid('Invalid UUID format'),
  
  phone: () => z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number'),
  
  postalCode: (country = 'US') => {
    const patterns: Record<string, RegExp> = {
      US: /^\d{5}(-\d{4})?$/,
      UK: /^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i,
      CN: /^\d{6}$/
    };
    return z.string().regex(patterns[country] || patterns.US, 'Invalid postal code');
  }
};

// Number validations
export const numberRules = {
  required: () => z.number({
    required_error: 'This field is required',
    invalid_type_error: 'Must be a number'
  }),
  
  min: (min: number, field = 'Value') => 
    z.number().min(min, `${field} must be at least ${min}`),
  
  max: (max: number, field = 'Value') => 
    z.number().max(max, `${field} must be at most ${max}`),
  
  int: () => z.number().int('Must be an integer'),
  
  positive: () => z.number().positive('Must be a positive number'),
  
  range: (min: number, max: number) => 
    z.number().min(min).max(max)
};

// Array validations
export const arrayRules = {
  minSize: (min: number) => 
    z.array(z.any()).min(min, `Must have at least ${min} items`),
  
  maxSize: (max: number) => 
    z.array(z.any()).max(max, `Must have at most ${max} items`),
  
  of: <T>(schema: z.ZodType<T>) => 
    z.array(schema)
};

// Date validations
export const dateRules = {
  required: () => z.date({
    errorMap: () => ({ message: 'Invalid date' })
  }),
  
  min: (minDate: Date, field = 'Date') => 
    z.date().min(minDate, `${field} must be after ${minDate.toISOString()}`),
  
  max: (maxDate: Date, field = 'Date') => 
    z.date().max(maxDate, `${field} must be before ${maxDate.toISOString()}`),
  
  past: () => z.date().max(new Date(), 'Date must be in the past'),
  
  future: () => z.date().min(new Date(), 'Date must be in the future')
};

// Custom validators
export const customRules = {
  password: () => 
    z.string()
      .min(8)
      .regex(/[A-Z]/, 'Must contain uppercase letter')
      .regex(/[a-z]/, 'Must contain lowercase letter')
      .regex(/[0-9]/, 'Must contain number')
      .regex(/[^A-Za-z0-9]/, 'Must contain special character'),
  
  strongPassword: () => 
    z.string()
      .min(8)
      .max(100)
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
  
  username: () => 
    z.string()
      .min(3)
      .max(30)
      .regex(/^[a-zA-Z0-9_-]+$/, 'Only letters, numbers, - and _ allowed'),
  
  fileType: (allowed: string[]) => 
    z.string().refine(
      val => allowed.some(type => val.toLowerCase().endsWith(type)),
      `File type must be one of: ${allowed.join(', ')}`
    ),
  
  image: () => 
    z.string().refine(
      val => /\.(jpg|jpeg|png|gif|webp)$/i.test(val),
      'Must be an image file'
    )
};
```

### Validation Error Messages

```typescript
// validation/messages/index.ts
export const messages = {
  'string.empty': 'This field cannot be empty',
  'string.min': '{{#field}} must be at least {{#limit}} characters',
  'string.max': '{{#field}} must be less than {{#limit}} characters',
  'string.email': 'Please enter a valid email address',
  'string.url': 'Please enter a valid URL',
  'string.pattern.base': '{{#field}} format is invalid',
  
  'number.min': '{{#field}} must be at least {{#limit}}',
  'number.max': '{{#field}} must be at most {{#limit}}',
  'number.int': '{{#field}} must be an integer',
  
  'any.required': 'This field is required',
  'any.invalid': 'This field has an invalid value',
  
  'array.min': '{{#field}} must have at least {{#limit}} items',
  'array.max': '{{#field}} must have at most {{#limit}} items',
  
  'date.min': '{{#field}} must be after {{#limit}}',
  'date.max': '{{#field}} must be before {{#limit}}'
};

// Chinese messages
export const messagesZh = {
  'string.empty': '此字段不能为空',
  'string.min': '{{#field}}至少需要{{#limit}}个字符',
  'string.max': '{{#field}}不能超过{{#limit}}个字符',
  'string.email': '请输入有效的邮箱地址',
  'string.url': '请输入有效的URL',
  'number.min': '{{#field}}不能小于{{#limit}}',
  'number.max': '{{#field}}不能大于{{#limit}}',
  'any.required': '此字段为必填项',
  'array.min': '{{#field}}至少需要{{#limit}}项',
  'array.max': '{{#field}}最多允许{{#limit}}项'
};
```

## 最佳实践

1. **验证在边界**：在 API 入口处进行验证
2. **分层验证**：前端、API、数据库层都要验证
3. **清晰错误**：返回具体的字段级错误信息
4. **安全优先**：密码等敏感字段严格验证
5. **性能考虑**：避免复杂的正则表达式
6. **国际化**：错误消息支持多语言
7. **规则复用**：将验证规则提取为可复用模块
8. **测试覆盖**：为验证规则编写单元测试
