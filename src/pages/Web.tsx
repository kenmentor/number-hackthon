import { useState, useEffect } from 'react'
import { Globe, Plus, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { api } from '@/services/api'
import type { WebConfig } from '@/services/types'

export default function Web() {
  const [config, setConfig] = useState<WebConfig | null>(null)

  useEffect(() => {
    api.getWebConfig().then(setConfig)
  }, [])

  if (!config) return null

  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8 space-y-8">
      <div>
        <p className="text-sm text-muted-foreground mb-2">
          mentor <span className="text-muted-foreground mx-1">/</span> Web
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Web Configuration</h1>
      </div>

      <div className="rounded-lg border border-border p-4 space-y-4">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-sm font-medium text-foreground">Web App Settings</h2>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">Web App URL</label>
          <Input defaultValue={config.appUrl} className="max-w-lg font-mono text-sm" />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">Redirect URLs</label>
          <Input defaultValue={config.redirectUrls} className="max-w-lg font-mono text-sm" />
          <p className="text-xs text-muted-foreground">One URL per line</p>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">Allowed Origins</label>
          <Input defaultValue={config.allowedOrigins} className="max-w-lg font-mono text-sm" />
        </div>
      </div>

      <div className="rounded-lg border border-border p-4 space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-sm font-medium text-foreground">Feature Toggles</h2>
        </div>
        <p className="text-xs text-muted-foreground">Enable or disable web features</p>
        <div className="space-y-3">
          {config.features.map((feature) => (
            <div key={feature.label} className="flex items-center justify-between">
              <span className="text-sm text-foreground">{feature.label}</span>
              <span className={`text-xs ${feature.enabled ? 'text-foreground' : 'text-muted-foreground'}`}>
                {feature.enabled ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-border p-4 space-y-4">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-sm font-medium text-foreground">Webhook Settings</h2>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">Webhook URL</label>
          <Input defaultValue={config.webhookUrl} className="max-w-lg font-mono text-sm" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-muted-foreground">Events</label>
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-1" />
              Add webhook
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {config.webhookEvents.map((event) => (
              <span key={event.name} className="rounded-md bg-card px-2.5 py-1 text-xs font-mono text-muted-foreground border border-border">
                {event.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button size="sm">Save changes</Button>
        <Button variant="ghost" size="sm">Reset</Button>
      </div>
    </div>
  )
}
