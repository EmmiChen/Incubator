import { useState } from 'react'
import { Check, Copy, Terminal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface CodeBlockProps {
  code: string
  language?: string
  title?: string
  showLineNumbers?: boolean
}

export function CodeBlock({ code, language = 'bash', title, showLineNumbers = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const lines = code.split('\n')

  return (
    <div className="relative group rounded-lg overflow-hidden border bg-card">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b bg-muted/50">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-muted-foreground" />
          {title && (
            <span className="text-sm text-muted-foreground">{title}</span>
          )}
          {!title && (
            <span className="text-xs font-mono text-muted-foreground uppercase">
              {language}
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className={cn(
            'h-8 gap-2 transition-all',
            copied ? 'text-green-500' : 'opacity-0 group-hover:opacity-100'
          )}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span className="text-xs">已复制</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span className="text-xs">复制</span>
            </>
          )}
        </Button>
      </div>

      {/* Code */}
      <pre className="p-4 overflow-x-auto">
        <code className={cn(
          'font-mono text-sm leading-relaxed',
          'text-foreground'
        )}>
          {lines.map((line, index) => (
            <div key={index} className="flex">
              {showLineNumbers && (
                <span className="select-none text-muted-foreground/50 w-8 text-right pr-4">
                  {index + 1}
                </span>
              )}
              <span>{line || ' '}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  )
}
