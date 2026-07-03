import { useState, useEffect } from 'react'
import { AlertCircle, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { KeyCard } from '@/components/key-card'
import { api } from '@/services/api'
import type { ApiKey } from '@/services/types'

export default function ApiKeys() {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([])

  useEffect(() => {
    api.getApiKeys().then(setApiKeys)
  }, [])

  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8 space-y-8">
      <div>
        <p className="text-sm text-muted-foreground mb-2">
          mentor <span className="text-muted-foreground mx-1">/</span> API Keys
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">API Keys</h1>
      </div>

      <div className="rounded-lg border border-border p-4 flex items-start gap-3 bg-card">
        <AlertCircle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground">Treat your API keys like passwords. Keep them secure and never share them publicly.</p>
      </div>

      <div className="space-y-4">
        {apiKeys.map((k) => (
          <KeyCard key={k.label} label={k.label} apiKey={k.key} created={k.created} status={k.status} />
        ))}
      </div>

      <Separator />

      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Generate new key
        </Button>
        <p className="text-xs text-muted-foreground">Each key has specific permissions. Generate separate keys for different use cases.</p>
      </div>
    </div>
  )
}
