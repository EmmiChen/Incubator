import { Link } from 'react-router-dom'
import { Zap, Mail, Lock, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuthStore } from '@/stores/authStore'
import { authToasts } from '@/lib/toast'
import { useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * 登录页 - Design System v3.0
 * 
 * 布局:
 * 1. 渐变背景
 * 2. Logo
 * 3. 登录表单
 */
export function LoginPage() {
  const { login } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    setTimeout(() => {
      if (!email || !password) {
        authToasts.login.error('请填写邮箱和密码')
        setIsLoading(false)
        return
      }

      if (!email.includes('@')) {
        authToasts.login.error('请输入有效的邮箱地址')
        setIsLoading(false)
        return
      }

      if (password.length < 6) {
        authToasts.login.error('密码长度至少为 6 位')
        setIsLoading(false)
        return
      }

      login({
        id: '1',
        name: email.split('@')[0],
        email,
        role: 'user',
        favorites: [],
        createdAt: new Date().toISOString(),
      })
      
      authToasts.login.success()
      setIsLoading(false)
      
      setTimeout(() => {
        window.location.href = '/'
      }, 500)
    }, 1000)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 渐变背景 - Design System v3.0 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 dark:from-primary/10 dark:via-purple-500/10 dark:to-pink-500/10" />
      
      {/* 装饰光斑 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative flex items-center justify-center min-h-screen py-12">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* Logo */}
          <Link to="/" className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold">
              Skills<span className="text-primary">Manager</span>
            </span>
          </Link>

          {/* Login Card - Design System v3.0 */}
          <div className={cn(
            'p-8 rounded-2xl',
            'bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl',
            'border border-border/50',
            'shadow-xl'
          )}>
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 text-sm font-medium rounded-full bg-gradient-to-r from-primary/10 to-purple-500/10 text-primary border border-primary/20">
                <Sparkles className="w-4 h-4" />
                <span>欢迎回来</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">登录账户</h1>
              <p className="text-muted-foreground">
                登录后开始探索 AI Skills
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium">邮箱</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 rounded-xl"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>
              
              {/* Password */}
              <div className="space-y-2">
                <label className="text-sm font-medium">密码</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 rounded-xl"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="rounded border-border bg-white dark:bg-gray-800" 
                  />
                  记住我
                </label>
                <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                  忘记密码？
                </Link>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full rounded-xl" 
                disabled={isLoading}
                rightIcon={!isLoading && <ArrowRight className="w-4 h-4" />}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    登录中...
                  </span>
                ) : (
                  '登录'
                )}
              </Button>
            </form>

            {/* Register Link */}
            <div className="mt-6 text-center text-sm">
              还没有账户？{' '}
              <Link to="/register" className="text-primary hover:underline font-medium">
                立即注册
              </Link>
            </div>
          </div>

          {/* Demo Hint */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            💡 演示模式：输入任意邮箱和 6 位密码即可登录
          </p>
        </div>
      </div>
    </div>
  )
}
