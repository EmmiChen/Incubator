import { Link } from 'react-router-dom'
import { Zap, Github, Twitter, Mail, Heart, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Footer 组件 - Design System v3.0
 * 
 * 布局:
 * 1. 品牌区域
 * 2. 产品链接
 * 3. 资源链接
 * 4. 法律链接
 * 5. 底部版权
 */

const footerLinks = {
  product: [
    { label: '首页', href: '/' },
    { label: '浏览 Skills', href: '/skills' },
    { label: '分类', href: '/categories' },
    { label: '关于', href: '/about' },
  ],
  resources: [
    { label: '文档', href: '/docs' },
    { label: 'API', href: '/api' },
    { label: 'GitHub', href: 'https://github.com', external: true },
    { label: '更新日志', href: '/changelog' },
  ],
  legal: [
    { label: '隐私政策', href: '/privacy' },
    { label: '服务条款', href: '/terms' },
    { label: 'Cookie 政策', href: '/cookies' },
  ],
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative mt-auto">
      {/* 渐变分隔线 */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      {/* 背景渐变 */}
      <div className="bg-gradient-to-b from-muted/30 to-muted/50 dark:from-gray-900/50 dark:to-gray-900">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {/* 品牌区域 */}
            <div className="col-span-2 md:col-span-1">
              <Link to="/" className="flex items-center gap-2 mb-4 group">
                <div className="w-10 h-10 bg-gradient-to-br from-primary via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">
                  Skills<span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">Manager</span>
                </span>
              </Link>
              <p className="text-sm text-muted-foreground mb-6 max-w-xs">
                发现、分享、提升你的 AI 开发技能。汇聚全球优质 Agent Skills，构建你的智能工具箱。
              </p>
              
              {/* 社交链接 */}
              <div className="flex items-center gap-3">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-muted hover:bg-primary/10 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-muted hover:bg-primary/10 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a 
                  href="mailto:contact@example.com"
                  className="w-9 h-9 rounded-lg bg-muted hover:bg-primary/10 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                  aria-label="邮箱"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* 产品链接 */}
            <div>
              <h4 className="font-semibold mb-4 text-sm">产品</h4>
              <ul className="space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link.href}>
                    <Link 
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 资源链接 */}
            <div>
              <h4 className="font-semibold mb-4 text-sm">资源</h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a 
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                      >
                        {link.label}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <Link 
                        to={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* 法律链接 */}
            <div>
              <h4 className="font-semibold mb-4 text-sm">法律</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link 
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 底部栏 */}
          <div className="mt-12 pt-8 border-t border-border/50">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                © {currentYear} SkillsManager. All rights reserved.
              </p>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by the community
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
