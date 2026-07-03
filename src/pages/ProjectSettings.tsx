import { useState, useEffect } from 'react'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { api } from '@/services/api'
import type { ProjectSettings as ProjectSettingsType } from '@/services/types'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-border pb-6">
      <h2 className="text-sm font-medium text-foreground mb-4">{title}</h2>
      {children}
    </div>
  )
}

export default function ProjectSettings() {
  const [settings, setSettings] = useState<ProjectSettingsType | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    api.getProjectSettings().then(setSettings)
  }, [])

  if (!settings) return null

  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8 space-y-8">
      <div>
        <p className="text-sm text-muted-foreground mb-2">
          mentor <span className="text-muted-foreground mx-1">/</span> Project Settings
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Project Settings</h1>
      </div>

      <div className="rounded-lg border border-border p-4 space-y-6">
        <Section title="General">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Project name</label>
              <Input defaultValue={settings.name} className="max-w-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Project ID</label>
              <p className="text-sm text-muted-foreground font-mono">{settings.id}</p>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Timezone</label>
              <p className="text-sm text-muted-foreground">{settings.timezone}</p>
            </div>
          </div>
        </Section>

        <Section title="Branding">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">App icon</label>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center text-foreground font-bold text-lg">
                  {settings.appIcon}
                </div>
                <span className="text-sm text-muted-foreground">48x48 px</span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">App name</label>
              <p className="text-sm text-foreground">{settings.appName}</p>
            </div>
          </div>
        </Section>

        <Section title="Notifications">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground">Email notifications</p>
                <p className="text-xs text-muted-foreground">Receive email alerts for important events</p>
              </div>
              <span className="text-xs text-foreground">{settings.emailNotifications ? 'Enabled' : 'Disabled'}</span>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Webhook URL</label>
              <Input defaultValue={settings.webhookUrl} className="max-w-sm font-mono text-sm" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground">Slack integration</p>
                <p className="text-xs text-muted-foreground">Send notifications to your Slack workspace</p>
              </div>
              <span className="text-xs text-foreground">{settings.slackConnected ? 'Connected' : 'Disconnected'}</span>
            </div>
          </div>
        </Section>

        <div className="rounded-lg border border-red-800/50 p-4">
          <h2 className="text-sm font-medium text-red-400 mb-2">Danger Zone</h2>
          <p className="text-sm text-red-200 mb-3">
            Once you delete your project, there is no going back. Please be certain.
          </p>
          <Button variant="destructive" size="sm" onClick={() => setConfirmDelete(true)}>
            <Trash2 className="h-4 w-4 mr-2" />
            Delete project
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title="Delete project?"
        description="This will permanently delete your project and all associated data. This action cannot be undone."
        confirmLabel="Delete project"
        variant="destructive"
        onConfirm={() => alert('Project deleted')}
      />
    </div>
  )
}
