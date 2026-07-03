import { FileText, Plus, Sparkles, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

function PhoneIllustration() {
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" fill="none" className="mx-auto">
      <rect x="10.2817" y="51.917" width="59.1651" height="126" rx="9.99597" transform="rotate(-20 10.2817 51.917)" fill="#18181b" stroke="#27272a" strokeWidth="2" />
      <rect x="31.0963" y="47.5794" width="17.9141" height="4.91409" rx="2.45705" transform="rotate(-20 31.0963 47.5794)" fill="#27272a" stroke="#3f3f46" strokeWidth="0.0859061" />
      <rect x="70.0449" y="30" width="59.1651" height="126" rx="9.99597" fill="#18181b" stroke="#27272a" strokeWidth="2" />
      <rect x="91.0879" y="33.043" width="17.9141" height="4.91409" rx="2.45705" fill="#27272a" stroke="#3f3f46" strokeWidth="0.0859061" />
      <rect x="133.376" y="31.6816" width="59.1651" height="126" rx="9.99597" transform="rotate(20 133.376 31.6816)" fill="#18181b" stroke="#27272a" strokeWidth="2" />
      <rect x="152.11" y="41.7382" width="17.9141" height="4.91409" rx="2.45705" transform="rotate(20 152.11 41.7382)" fill="#27272a" stroke="#3f3f46" strokeWidth="0.0859061" />
    </svg>
  )
}

const actions = [
  {
    icon: FileText,
    iconColor: 'text-white',
    iconBg: 'bg-muted',
    title: 'Use a template',
    description: 'Select from a curated selection of designs and customize them.',
    button: 'Select template',
  },
  {
    icon: Plus,
    iconColor: 'text-white',
    iconBg: 'bg-muted',
    title: 'Create from scratch',
    description: 'Start a new, empty, fresh paywall.',
    button: 'Create paywall',
  },
  {
    icon: Sparkles,
    iconColor: 'text-white',
    iconBg: 'bg-muted',
    title: 'Generate using AI',
    description: 'Chat with our AI to create exactly what you need.',
    button: 'Generate paywall',
  },
]

export default function Paywalls() {
  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8 space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-2">
            mentor <span className="text-muted-foreground mx-1">/</span> Paywalls
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Paywalls</h1>
        </div>
        <a href="#" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ExternalLink className="h-3.5 w-3.5" />
          Share feedback
        </a>
      </div>

      <Card>
        <CardContent className="p-8 lg:p-12">
          <PhoneIllustration />

          <div className="text-center mt-8 space-y-3">
            <h3 className="text-lg font-medium text-foreground">No paywalls yet</h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Paywalls are the screens that you show to your customers to completely or partially restrict access to your app&apos;s features.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3 mt-10 max-w-2xl mx-auto">
            {actions.map((action) => {
              const Icon = action.icon
              return (
                <div key={action.title} className="rounded-md border border-border bg-card p-5 flex flex-col text-center">
                  <div className="flex justify-center mb-3">
                    <div className={`h-10 w-10 rounded-lg ${action.iconBg} flex items-center justify-center`}>
                      <Icon className={`h-5 w-5 ${action.iconColor}`} />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-foreground mb-1">{action.title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">{action.description}</p>
                  <div className="mt-auto">
                    <Button variant="outline" size="sm" className="w-full border-border text-foreground hover:text-foreground hover:bg-accent">
                      {action.button}
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5 flex items-start gap-4">
          <div className="h-16 w-16 rounded-md border border-border bg-card shrink-0 flex items-center justify-center overflow-hidden">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="opacity-40">
              <rect x="4" y="8" width="40" height="32" rx="4" stroke="#52525b" strokeWidth="2" fill="none" />
              <rect x="20" y="18" width="8" height="12" rx="1" fill="#52525b" />
              <path d="M12 24 L18 20 L18 28 Z" fill="#52525b" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <h6 className="text-sm font-medium text-foreground mb-1">Make sure to install the SDK first</h6>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              Before you can start using RevenueCat paywalls you will need to implement our SDK first. This is really easy and will only take a minute.
            </p>
            <div className="flex items-center gap-3">
              <Button size="sm" className="h-8 text-xs">Install SDK</Button>
              <a href="#" className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors">
                Learn more in our docs
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
