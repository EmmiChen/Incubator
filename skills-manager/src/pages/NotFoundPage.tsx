import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Home, ArrowLeft, Search } from 'lucide-react'

export function NotFoundPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center space-y-8">
        {/* 404 Visual */}
        <div className="relative">
          <div className="text-[150px] font-bold leading-none text-muted/20 select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
              <Search className="w-12 h-12 text-muted-foreground" />
            </div>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-3">
          <h1 className="text-3xl font-bold">页面未找到</h1>
          <p className="text-muted-foreground text-lg">
            抱歉，您访问的页面不存在或已被移除。
          </p>
        </div>

        {/* Suggestions */}
        <div className="bg-muted/50 rounded-xl p-6 text-left space-y-3">
          <p className="font-medium">您可以尝试：</p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
            <li>检查 URL 是否正确</li>
            <li>使用导航菜单找到目标页面</li>
            <li>返回上一页继续浏览</li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-center pt-4">
          <Button 
            variant="outline" 
            onClick={() => window.history.back()}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            返回上一页
          </Button>
          <Link to="/">
            <Button className="gap-2">
              <Home className="w-4 h-4" />
              返回首页
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
