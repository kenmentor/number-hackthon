import { useState, useEffect } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { api } from '@/services/api'
import type { App } from '@/services/types'

export function AppSwitcher() {
  const [open, setOpen] = useState(false)
  const [apps, setApps] = useState<App[]>([])
  const [selected, setSelected] = useState<string>('numba-app')

  useEffect(() => {
    api.getApps().then(setApps)
  }, [])

  const current = apps.find((a) => a.id === selected)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 w-full px-4 py-4 border-b border-border hover:bg-accent/50 transition-colors"
      >
        <div className="h-7 w-7 rounded-lg bg-muted flex items-center justify-center text-sm font-bold text-foreground shrink-0">
          {current?.icon ?? 'N'}
        </div>
        <div className="flex-1 text-left">
          <p className="text-sm font-semibold text-foreground leading-tight">{current?.name ?? 'Select app'}</p>
          <p className="text-[10px] text-muted-foreground leading-tight">{current?.platform ?? ''}</p>
        </div>
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Switch app</DialogTitle>
            <DialogDescription>Select the app you want to view and manage.</DialogDescription>
          </DialogHeader>
          <div className="space-y-1.5">
            {apps.map((app) => (
              <button
                key={app.id}
                onClick={() => {
                  setSelected(app.id)
                  setOpen(false)
                }}
                disabled={app.status === 'inactive'}
                className={cn(
                  'flex items-center gap-3 w-full rounded-lg px-3 py-3 text-sm transition-colors',
                  selected === app.id
                    ? 'bg-accent text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/50',
                  app.status === 'inactive' && 'opacity-50 cursor-not-allowed'
                )}
              >
                <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center text-sm font-bold text-foreground shrink-0">
                  {app.icon}
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-foreground">{app.name}</p>
                  <p className="text-xs text-muted-foreground">{app.platform}</p>
                </div>
                {selected === app.id && (
                  <Check className="h-4 w-4 text-foreground" />
                )}
                {app.status === 'inactive' && (
                  <span className="text-xs text-muted-foreground">No access</span>
                )}
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
