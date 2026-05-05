# JWT Authentication Implementation

## 用途说明

JWT Authentication Implementation 提供完整的 JWT 认证系统实现，包括 token 生成、验证、刷新、刷新令牌机制，以及常见的攻击防护措施。

## 使用方法

### 第一步：初始化认证模块

```
为项目添加 JWT 认证
需要 access token 和 refresh token
token 过期时间: access 15min, refresh 7d
```

### 第二步：配置环境变量

```bash
# .env
JWT_SECRET=your-super-secret-key-min-32-chars
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
```

### 第三步：集成到应用

在路由和需要认证的地方使用中间件。

## 参数说明

| 参数 | 类型 | 必填 | 说明 | 示例 |
|------|------|------|------|------|
| tokenExpiry | string | 否 | Access Token 过期时间 | 15m |
| refreshExpiry | string | 否 | Refresh Token 过期时间 | 7d |
| algorithm | string | 否 | 加密算法 | HS256 |
| requireRefresh | boolean | 否 | 是否需要刷新机制 | true |

## 代码示例

### Token Service

```typescript
// services/TokenService.ts
import jwt from 'jsonwebtoken';
import { addMinutes, addDays } from 'date-fns';

interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export class TokenService {
  constructor(
    private secret: string,
    private accessExpiry: string = '15m',
    private refreshExpiry: string = '7d'
  ) {}

  generateTokens(payload: TokenPayload): TokenPair {
    const accessToken = jwt.sign(payload, this.secret, {
      expiresIn: this.accessExpiry,
      issuer: 'your-app-name'
    });

    const refreshToken = jwt.sign(
      { ...payload, type: 'refresh' },
      this.secret,
      { expiresIn: this.refreshExpiry, issuer: 'your-app-name' }
    );

    return {
      accessToken,
      refreshToken,
      expiresIn: this.parseExpiry(this.accessExpiry)
    };
  }

  verifyToken(token: string): TokenPayload {
    try {
      return jwt.verify(token, this.secret) as TokenPayload;
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw new AuthError('TOKEN_EXPIRED', 'Token has expired');
      }
      throw new AuthError('INVALID_TOKEN', 'Invalid token');
    }
  }

  verifyRefreshToken(token: string): TokenPayload {
    const payload = this.verifyToken(token);
    if ((payload as any).type !== 'refresh') {
      throw new AuthError('INVALID_TOKEN_TYPE', 'Not a refresh token');
    }
    return payload;
  }

  private parseExpiry(expiry: string): number {
    const match = expiry.match(/^(\d+)([mhd])$/);
    if (!match) return 900; // default 15 min
    const [, value, unit] = match;
    const multipliers = { m: 60, h: 3600, d: 86400 };
    return parseInt(value) * multipliers[unit as keyof typeof multipliers];
  }
}

class AuthError extends Error {
  constructor(
    public code: string,
    message: string
  ) {
    super(message);
    this.name = 'AuthError';
  }
}
```

### Auth Middleware

```typescript
// middleware/auth.ts
import { Request, Response, NextFunction } from 'express';
import { TokenService } from '../services/TokenService';

export const authenticate = (
  tokenService: TokenService,
  options: { optional?: boolean } = {}
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    
    if (!authHeader?.startsWith('Bearer ')) {
      if (options.optional) {
        req.user = null;
        return next();
      }
      return res.status(401).json({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'No token provided' }
      });
    }

    const token = authHeader.substring(7);

    try {
      const payload = tokenService.verifyToken(token);
      req.user = payload;
      next();
    } catch (error) {
      if (options.optional) {
        req.user = null;
        return next();
      }
      return res.status(401).json({
        success: false,
        error: {
          code: (error as AuthError).code || 'UNAUTHORIZED',
          message: error.message
        }
      });
    }
  };
};

// Extend Express Request
declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload | null;
    }
  }
}
```

### Auth Controller

```typescript
// controllers/AuthController.ts
export class AuthController {
  constructor(
    private tokenService: TokenService,
    private userService: UserService,
    private refreshTokenRepo: RefreshTokenRepository
  ) {}

  async login(req: Request, res: Response) {
    const { email, password } = req.body;

    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new ValidationError('Invalid credentials');
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      throw new ValidationError('Invalid credentials');
    }

    const tokens = this.tokenService.generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role
    });

    // Store refresh token
    await this.refreshTokenRepo.create({
      userId: user.id,
      token: tokens.refreshToken,
      expiresAt: addDays(new Date(), 7)
    });

    return res.json({
      success: true,
      data: {
        ...tokens,
        user: sanitizeUser(user)
      }
    });
  }

  async refresh(req: Request, res: Response) {
    const { refreshToken } = req.body;

    const stored = await this.refreshTokenRepo.findByToken(refreshToken);
    if (!stored || stored.expiresAt < new Date()) {
      throw new AuthError('INVALID_REFRESH_TOKEN', 'Invalid or expired refresh token');
    }

    const payload = this.tokenService.verifyRefreshToken(refreshToken);
    const tokens = this.tokenService.generateTokens({
      userId: payload.userId,
      email: payload.email,
      role: payload.role
    });

    // Rotate refresh token
    await this.refreshTokenRepo.rotate(stored.id, tokens.refreshToken);

    return res.json({ success: true, data: tokens });
  }

  async logout(req: Request, res: Response) {
    const { refreshToken } = req.body;
    if (refreshToken) {
      await this.refreshTokenRepo.deleteByToken(refreshToken);
    }
    return res.json({ success: true });
  }
}
```

### Security Best Practices

```typescript
// security measures

// 1. Rate limiting on auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts per window
  message: { error: 'Too many login attempts' }
});

// 2. CSRF protection
import csurf from 'csurf';
const csrfProtection = csurf({ cookie: { httpOnly: true } });

// 3. Secure token storage (client-side)
const setTokens = (tokens: TokenPair) => {
  // Access token in memory (not localStorage)
  sessionStorage.setItem('accessToken', tokens.accessToken);
  // Refresh token in httpOnly cookie
  document.cookie = `refreshToken=${tokens.refreshToken}; httpOnly; secure; sameSite=strict`;
};

// 4. Token blacklist for logout
export class TokenBlacklist {
  private set = new Set<string>();
  
  add(token: string) {
    this.set.add(token);
  }
  
  isBlacklisted(token: string) {
    return this.set.has(token);
  }
}
```

## 最佳实践

1. **使用 HTTPS**：生产环境必须使用 HTTPS
2. **Token 短期有效**：Access Token 建议 15 分钟
3. **刷新机制**：实现 Token 轮换
4. **Token 黑名单**：支持登出后 Token 失效
5. **密码哈希**：使用 bcrypt 或 argon2
6. **限制登录尝试**：防止暴力破解
7. **敏感信息脱敏**：用户数据返回前脱敏
8. **审计日志**：记录登录和权限变更
