import * as React from 'react'
import { cn } from '@/lib/utils'

// Input 组件 - Design System v2.0
const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        'flex h-11 w-full rounded-lg border bg-background px-4 py-2 text-sm',
        'ring-offset-background',
        'file:border-0 file:bg-transparent file:text-sm file:font-medium',
        'placeholder:text-muted-foreground',
        // 基础样式
        'border-input transition-all duration-200',
        // 焦点样式
        'focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary',
        // 禁用样式
        'disabled:cursor-not-allowed disabled:opacity-50',
        // 暗色模式
        'dark:bg-gray-900/50 dark:border-gray-700',
        'dark:focus:ring-primary/50',
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = 'Input'

// Textarea 组件
const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        'flex min-h-[80px] w-full rounded-lg border bg-background px-4 py-3 text-sm',
        'ring-offset-background',
        'placeholder:text-muted-foreground',
        // 基础样式
        'border-input transition-all duration-200',
        // 焦点样式
        'focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary',
        // 禁用样式
        'disabled:cursor-not-allowed disabled:opacity-50',
        // 暗色模式
        'dark:bg-gray-900/50 dark:border-gray-700',
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = 'Textarea'

// Label 组件
const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement> & {
    required?: boolean
  }
>(({ className, required, children, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
      className
    )}
    {...props}
  >
    {children}
    {required && <span className="text-destructive ml-1">*</span>}
  </label>
))
Label.displayName = 'Label'

// Form Field Wrapper
interface FormFieldProps {
  label?: string
  error?: string
  hint?: string
  required?: boolean
  children: React.ReactNode
  className?: string
}

const FormField = ({ label, error, hint, required, children, className }: FormFieldProps) => {
  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <Label required={required}>{label}</Label>
      )}
      {children}
      {hint && !error && (
        <p className="text-sm text-muted-foreground">{hint}</p>
      )}
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </div>
  )
}

// Input with Icon
interface InputWithIconProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  iconClassName?: string
}

const InputWithIcon = React.forwardRef<HTMLInputElement, InputWithIconProps>(
  ({ className, type, icon, iconPosition = 'left', iconClassName, ...props }, ref) => {
    const iconStyles = iconPosition === 'left' 
      ? 'pl-10 pr-4' 
      : 'pl-4 pr-10'
    
    return (
      <div className="relative">
        {icon && (
          <div className={cn(
            'absolute top-1/2 -translate-y-1/2 text-muted-foreground',
            iconPosition === 'left' ? 'left-3' : 'right-3',
            iconClassName
          )}>
            {icon}
          </div>
        )}
        <Input
          type={type}
          className={cn(iconStyles, className)}
          ref={ref}
          {...props}
        />
      </div>
    )
  }
)
InputWithIcon.displayName = 'InputWithIcon'

export { Input, Textarea, Label, FormField, InputWithIcon }
