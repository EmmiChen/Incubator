import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

// Button 变体 - Design System v2.0
const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 btn-press',
  {
    variants: {
      variant: {
        // 主按钮 - 渐变效果
        default: [
          'bg-gradient-to-r from-primary to-purple-600',
          'text-primary-foreground',
          'hover:shadow-primary-lg hover:shadow-primary/40',
          'hover:from-primary/90 hover:to-purple-600/90',
        ].join(' '),
        
        // 渐变按钮 - 品牌渐变
        gradient: [
          'bg-gradient-to-r from-primary via-purple-500 to-pink-500',
          'text-white',
          'hover:shadow-lg hover:shadow-purple-500/30',
          'hover:from-primary/90 hover:via-purple-500/90 hover:to-pink-500/90',
        ].join(' '),
        
        // 次要按钮
        secondary: [
          'bg-secondary/10 text-secondary-foreground',
          'border border-secondary/20',
          'hover:bg-secondary/20 hover:border-secondary/30',
        ].join(' '),
        
        // 轮廓按钮
        outline: [
          'border-2 border-primary/30 text-primary',
          'hover:bg-primary/10 hover:border-primary/50',
          'dark:border-primary/50 dark:text-primary',
          'dark:hover:bg-primary/20',
        ].join(' '),
        
        // 幽灵按钮
        ghost: [
          'hover:bg-accent/10 hover:text-accent-foreground',
        ].join(' '),
        
        // 破坏性操作
        destructive: [
          'bg-destructive text-destructive-foreground',
          'hover:bg-destructive/90',
        ].join(' '),
        
        // 链接按钮
        link: 'text-primary underline-offset-4 hover:underline',
        
        // 成功按钮
        success: [
          'bg-emerald-500 text-white',
          'hover:bg-emerald-600',
          'shadow-sm hover:shadow-md',
        ].join(' '),
        
        // 警告按钮
        warning: [
          'bg-amber-500 text-white',
          'hover:bg-amber-600',
          'shadow-sm hover:shadow-md',
        ].join(' '),
        
        // 玻璃态按钮
        glass: [
          'bg-white/10 dark:bg-gray-800/40',
          'backdrop-blur-md border border-white/20',
          'hover:bg-white/20 dark:hover:bg-gray-700/50',
        ].join(' '),
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 px-4 text-sm',
        lg: 'h-12 px-8 text-base',
        xl: 'h-14 px-10 text-lg',
        icon: 'h-10 w-10',
        'icon-sm': 'h-8 w-8',
        'icon-lg': 'h-12 w-12',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, leftIcon, rightIcon, children, disabled, ...props }, ref) => {
    const isDisabled = disabled || loading
    
    return (
      <button
        className={cn(
          buttonVariants({ variant, size, className }),
          isDisabled && 'cursor-not-allowed'
        )}
        ref={ref}
        disabled={isDisabled}
        {...props}
      >
        {/* Loading 状态 */}
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            <span>加载中...</span>
          </>
        ) : (
          <>
            {/* 左侧图标 */}
            {leftIcon && <span className="mr-2">{leftIcon}</span>}
            
            {children}
            
            {/* 右侧图标 */}
            {rightIcon && <span className="ml-2">{rightIcon}</span>}
          </>
        )}
      </button>
    )
  }
)
Button.displayName = 'Button'

// Icon Button 变体
const iconButtonVariants = cva(
  'inline-flex items-center justify-center rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary/10 text-primary hover:bg-primary/20',
        ghost: 'hover:bg-accent/10 text-muted-foreground hover:text-foreground',
        outline: 'border border-border hover:bg-accent/10',
        filled: 'bg-primary text-primary-foreground hover:bg-primary/90',
      },
      size: {
        sm: 'h-8 w-8',
        default: 'h-10 w-10',
        lg: 'h-12 w-12',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {
  icon: React.ReactNode
}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, size, icon, ...props }, ref) => {
    return (
      <button
        className={cn(iconButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {icon}
      </button>
    )
  }
)
IconButton.displayName = 'IconButton'

export { Button, buttonVariants, IconButton, iconButtonVariants }
