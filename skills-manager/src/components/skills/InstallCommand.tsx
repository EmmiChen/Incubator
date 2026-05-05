import { useState } from 'react'
import { Check, Copy, Terminal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { skillToasts } from '@/lib/toast'
import { cn } from '@/lib/utils'

interface InstallCommandProps {
  skillName: string
  version?: string
  className?: string
}

export function InstallCommand({ skillName, version, className }: InstallCommandProps) {
  const [copied, setCopied] = useState(false)
  
  const installCommand = `npx skill-cli install ${skillName}`
  const npmCommand = `npm install -g @skills/${skillName}${version ? `@${version}` : ''}`

  const handleCopy = async (command: string) => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      skillToasts.copy.command()
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  return (
    <div className={cn('space-y-3', className)}>
      {/* Method 1: skill-cli */}
      <div className="flex items-center gap-2">
        <code className="flex-1 px-4 py-3 bg-muted rounded-lg font-mono text-sm border">
          <span className="text-muted-foreground">$</span> {installCommand}
        </code>
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleCopy(installCommand)}
          className={cn(
            'shrink-0 gap-2',
            copied && 'border-green-500 text-green-500'
          )}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              已复制
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              复制
            </>
          )}
        </Button>
      </div>

      {/* Method 2: npm */}
      <div className="flex items-center gap-2">
        <code className="flex-1 px-4 py-3 bg-muted rounded-lg font-mono text-sm border border-dashed">
          <span className="text-muted-foreground">#</span> {npmCommand}
        </code>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleCopy(npmCommand)}
          className="shrink-0"
        >
          <Copy className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
