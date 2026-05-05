import { Link } from 'react-router-dom'
import { Zap, Mail, Lock, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useAuthStore } from '@/stores/authStore'
import { authToasts } from '@/lib/toast'
import { useState } from 'react'

export function LoginPage() {
  const { login } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate login with validation
    setTimeout(() => {
      // Basic validation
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

      // Success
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
      
      // Redirect after a short delay to show toast
      setTimeout(() => {
        window.location.href = '/'
      }, 500)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-muted/30">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <Zap className="w-7 h-7 text-white" />
          </div>
          <span className="text-2xl font-bold">
            Skills<span className="text-primary">Manager</span>
          </span>
        </Link>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">欢迎回来</CardTitle>
            <CardDescription>登录你的账户继续探索</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">邮箱</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">密码</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="rounded border-input" />
                  记住我
                </label>
                <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                  忘记密码？
                </Link>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? '登录中...' : '登录'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              还没有账户？{' '}
              <Link to="/register" className="text-primary hover:underline">
                注册
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
