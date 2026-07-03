import { useState } from 'react'
import { Check, Copy, Eye, EyeOff, Key } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface KeyCardProps {
  label: string
  apiKey: string
  created: string
  status: 'Active'
}

export function KeyCard({ label, apiKey, created, status }: KeyCardProps) {
  const [revealed, setRevealed] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(apiKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const masked = apiKey.slice(0, 8) + '••••••••••••••••'

  return (
    <div className="rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Key className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">{label}</span>
        </div>
        <Badge variant="secondary" className="bg-muted text-foreground text-xs">{status}</Badge>
      </div>
      <div className="flex items-center gap-2">
        <code className="flex-1 rounded-md bg-card px-3 py-2 text-sm font-mono text-muted-foreground">
          {revealed ? apiKey : masked}
        </code>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={() => setRevealed(!revealed)}>
          {revealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={handleCopy}>
          {copied ? <Check className="h-4 w-4 text-muted-foreground" /> : <Copy className="h-4 w-4" />}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground mt-2">Created: {created}</p>
    </div>
  )
}
