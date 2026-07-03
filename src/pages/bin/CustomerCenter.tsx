import { useState, useEffect } from 'react'
import { ExternalLink, Info, GripVertical, Plus, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { api } from '@/services/api'

function PhonePreview({ options }: { options: string[] }) {
  return (
    <div className="w-[220px] shrink-0 rounded-lg border border-border bg-background overflow-hidden">
      <div className="bg-card px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2 mb-2">
          <ArrowLeft className="h-3.5 w-3.5 text-muted-foreground" />
          <div className="h-2 w-2 rounded-full bg-muted" />
          <span className="text-xs text-muted-foreground font-medium">9:41</span>
        </div>
        <h4 className="text-sm font-semibold text-foreground">How can we help?</h4>
      </div>
      <div className="p-3 space-y-2">
        {options.map((opt) => (
          <div key={opt} className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-card border border-border">
            <div className="h-6 w-6 rounded-md bg-muted flex items-center justify-center">
              <span className="text-[10px] text-muted-foreground font-mono">i</span>
            </div>
            <span className="text-xs text-foreground">{opt}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function CustomerCenter() {
  const [activeOptions, setActiveOptions] = useState<string[]>([])
  const [inactiveOptions, setInactiveOptions] = useState<string[]>([])

  useEffect(() => {
    api.getCustomerCenterOptions().then((opts) => {
      setActiveOptions(opts.active)
      setInactiveOptions(opts.inactive)
    })
  }, [])

  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8 space-y-8">
      <div className="flex items-start justify-between">
        <div className="max-w-2xl">
          <p className="text-sm text-muted-foreground mb-2">
            mentor <span className="text-muted-foreground mx-1">/</span> Lifecycle <span className="text-muted-foreground mx-1">/</span> Customer Center
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground mb-2">Customer Center</h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Customer Center is a self-service customer support section that can be embedded in your app. Configure screens for promotional offers related to cancellation or refund requests and customize the most common support flows.{' '}
            <a href="#" className="text-foreground underline underline-offset-2 hover:text-foreground transition-colors">Learn more in our docs.</a>
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" className="border-border text-foreground hover:text-foreground hover:bg-accent">
            <ExternalLink className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button>Save changes</Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-5">
          <h3 className="text-sm font-medium text-foreground mb-4">Configuration</h3>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" size="sm" className="border-border text-foreground hover:text-foreground hover:bg-accent h-9">
              <span className="h-3.5 w-3.5 rounded-full bg-muted mr-2" />
              Appearance
            </Button>
            <Button variant="outline" size="sm" className="border-border text-foreground hover:text-foreground hover:bg-accent h-9">
              <span className="h-3.5 w-3.5 rounded-full bg-muted mr-2" />
              Localization
            </Button>
            <Button variant="outline" size="sm" className="border-border text-muted-foreground hover:text-foreground hover:bg-accent h-9">
              Reset configuration
            </Button>
            <div className="h-6 w-px bg-muted mx-1" />
            <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
              <Switch className="h-4 w-7 [&>span]:h-3 [&>span]:w-3 [&>span]:data-[state=checked]:translate-x-3" />
              Show a warning to users not on the latest version of your app
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-3 w-3 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent side="top" className="bg-muted border-border text-xs text-foreground">
                  Warn users when their app version is outdated
                </TooltipContent>
              </Tooltip>
            </label>
            <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
              <Switch className="h-4 w-7 [&>span]:h-3 [&>span]:w-3 [&>span]:data-[state=checked]:translate-x-3" />
              Display purchase history
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-3 w-3 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent side="top" className="bg-muted border-border text-xs text-foreground">
                  Show past transactions to customers
                </TooltipContent>
              </Tooltip>
            </label>
            <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
              <Switch className="h-4 w-7 [&>span]:h-3 [&>span]:w-3 [&>span]:data-[state=checked]:translate-x-3" />
              Display user details section (iOS only)
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-3 w-3 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent side="top" className="bg-muted border-border text-xs text-foreground">
                  Show user details like email and ID
                </TooltipContent>
              </Tooltip>
            </label>
          </div>
        </CardContent>
      </Card>

      <div>
        <h3 className="text-sm font-medium text-foreground mb-4">Screen configuration</h3>
        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <CardContent className="p-5">
              <h4 className="text-sm font-semibold text-foreground mb-4">Customers with active subscriptions</h4>
              <p className="text-xs text-muted-foreground mb-3">Management Options</p>
              <div className="space-y-1">
                {activeOptions.map((opt) => (
                  <div key={opt} className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5">
                    <GripVertical className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    <span className="text-sm text-foreground flex-1">{opt}</span>
                    <Plus className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground cursor-pointer shrink-0" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <h4 className="text-sm font-semibold text-foreground mb-4">Customers without active subscriptions</h4>
              <p className="text-xs text-muted-foreground mb-3">Management Options</p>
              <div className="space-y-1">
                {inactiveOptions.map((opt) => (
                  <div key={opt} className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5">
                    <GripVertical className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    <span className="text-sm text-foreground flex-1">{opt}</span>
                    <Plus className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground cursor-pointer shrink-0" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardContent className="p-5">
          <div className="flex items-start gap-8">
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-foreground mb-1">Management screen</h4>
              <p className="text-xs text-muted-foreground mb-5">
                Customers with active subscriptions will see a screen with the different management options configured on the side menu.
              </p>
              <label className="text-xs text-muted-foreground mb-1.5 block">Screen title</label>
              <div className="flex items-center gap-2">
                <Input defaultValue="How can we help?" className="h-10 max-w-xs border-border bg-card text-foreground" />
                <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-foreground">
                  Edit translations
                </Button>
              </div>
            </div>
            <PhonePreview options={activeOptions} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
