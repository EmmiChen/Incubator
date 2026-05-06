import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Home, ArrowLeft, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * 404 页面 - Design System v3.0
 * 
 * 布局:
 * 1. 404 Visual - 大号 404 数字
 * 2. Message - 提示信息
 * 3. Suggestions - 建议操作
 * 4. Actions - 操作按钮
 */
export function NotFoundPage() {
  return (
    <div className="min-h-[80vh] relative overflow-hidden">
      {/* 渐变背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 dark:from-primary/10 dark:via-purple-500/10 dark:to-pink-500/10" />
      
      {/* 装饰光斑 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative flex items-center justify-center min-h-[80vh]">
        <div className="max-w-lg w-full text-center space-y-8 animate-fade-in-up">
          {/* 404 Visual - Design System v3.0 */}
          <div className="relative">
            <div className="text-[120px] md:text-[150px] font-bold leading-none text-muted/10 select-none">
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 backdrop-blur-xl border border-border/50 flex items-center justify-center">
                <Search className="w-12 h-12 text-muted-foreground" />
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="space-y-3">
            <h1 className="text-3xl md:text-4xl font-bold">页面未找到</h1>
            <p className="text-muted-foreground text-lg">
              抱歉，您访问的页面不存在或已被移除
            </p>
          </div>

          {/* Suggestions - Design System v3.0 */}
          <div className={cn(
            'bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-border/50 rounded-2xl p-6 text-left space-y-3',
            'animate-fade-in-up'
          )} style={{ animationDelay: '100ms' }}>
            <p className="font-semibold">您可以尝试：</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
              <li>检查 URL 是否正确</li>
              <li>使用导航菜单找到目标页面</li>
              <li>返回上一页继续浏览</li>
            </ul>
          </div>

          {/* Actions - Design System v3.0 */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <Button 
              variant="outline" 
              onClick={() => window.history.back()}
              className="gap-2 rounded-xl"
            >
              <ArrowLeft className="w-4 h-4" />
              返回上一页
            </Button>
            <Link to="/">
              <Button className="gap-2 rounded-xl">
                <Home className="w-4 h-4" />
                返回首页
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
