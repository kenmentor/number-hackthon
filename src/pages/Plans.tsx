import { useState, useEffect } from 'react'
import { Plus, ChevronDown, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { cn } from '@/lib/utils'
import { api } from '@/services/api'
import type { App, Plan } from '@/services/types'

export default function Plans() {
  const [apps, setApps] = useState<App[]>([])
  const [expanded, setExpanded] = useState<string[]>([])

  // edit state
  const [editOpen, setEditOpen] = useState(false)
  const [editAppId, setEditAppId] = useState('')
  const [editCollectId, setEditCollectId] = useState('')
  const [editPlan, setEditPlan] = useState<Plan | null>(null)
  const [editName, setEditName] = useState('')
  const [editPrice, setEditPrice] = useState('')
  const [editDuration, setEditDuration] = useState('')
  const [editStatus, setEditStatus] = useState('')

  // create state
  const [createOpen, setCreateOpen] = useState(false)
  const [createAppId, setCreateAppId] = useState('')
  const [createCollectId, setCreateCollectId] = useState('')
  const [createName, setCreateName] = useState('')
  const [createPrice, setCreatePrice] = useState('')
  const [createDuration, setCreateDuration] = useState('')
  const [createStatus, setCreateStatus] = useState('Active')

  // delete state
  const [deletePlan, setDeletePlan] = useState<{ appId: string; collectId: string; plan: Plan } | null>(null)

  useEffect(() => {
    api.getApps().then(setApps)
  }, [])

  const toggle = (id: string) => {
    setExpanded((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  function openEdit(appId: string, collectId: string, plan: Plan) {
    setEditAppId(appId)
    setEditCollectId(collectId)
    setEditPlan(plan)
    setEditName(plan.name)
    setEditPrice(plan.price)
    setEditDuration(plan.duration)
    setEditStatus(plan.status)
    setEditOpen(true)
  }

  async function handleSaveEdit() {
    if (!editPlan) return
    await api.updatePlan(editAppId, editCollectId, editPlan.id, {
      name: editName,
      price: editPrice,
      duration: editDuration,
      status: editStatus,
    })
    setApps(await api.getApps())
    setEditOpen(false)
    setEditPlan(null)
  }

  const createApp = apps.find((a) => a.id === createAppId)

  async function handleCreatePlan() {
    if (!createAppId || !createCollectId || !createName.trim()) return
    await api.createPlan(createAppId, createCollectId, {
      name: createName.trim(),
      price: createPrice,
      duration: createDuration,
      status: createStatus,
    })
    setApps(await api.getApps())
    setCreateOpen(false)
    setCreateAppId('')
    setCreateCollectId('')
    setCreateName('')
    setCreatePrice('')
    setCreateDuration('')
    setCreateStatus('Active')
  }

  async function handleDeletePlan() {
    if (!deletePlan) return
    await api.deletePlan(deletePlan.appId, deletePlan.collectId, deletePlan.plan.id)
    setApps(await api.getApps())
    setDeletePlan(null)
  }

  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8 space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-2">
            Collects <span className="text-muted-foreground mx-1">/</span> Plans
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Plans</h1>
        </div>
        <Button size="sm" onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create plan
        </Button>
      </div>

      {apps.map((app) => (
        <Card key={app.id}>
          <CardContent className="p-0">
            <button
              onClick={() => toggle(app.id)}
              className="flex items-center gap-3 w-full px-6 py-4 border-b border-border hover:bg-accent/50 transition-colors"
            >
              <div className="h-7 w-7 rounded-lg bg-muted flex items-center justify-center text-sm font-bold text-foreground shrink-0">
                {app.icon}
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">{app.name}</p>
                <p className="text-xs text-muted-foreground">{app.platform} · {app.collects.length} collects</p>
              </div>
              <ChevronDown className={cn('h-4 w-4 text-muted-foreground transition-transform', expanded.includes(app.id) && 'rotate-180')} />
            </button>
            {expanded.includes(app.id) && app.collects.map((collect) => (
              <div key={collect.id} className="border-b border-border last:border-b-0">
                <div className="px-6 py-3 bg-muted/30 flex items-center justify-between">
                  <p className="text-xs font-medium text-foreground">{collect.name}</p>
                  <span className="text-xs text-muted-foreground">{collect.status}</span>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="py-3 px-6">Plan</TableHead>
                      <TableHead className="py-3 px-6">Price</TableHead>
                      <TableHead className="py-3 px-6">Duration</TableHead>
                      <TableHead className="py-3 px-6">Status</TableHead>
                      <TableHead className="py-3 px-6 w-36" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {collect.plans.map((plan) => (
                      <TableRow key={plan.id}>
                        <TableCell className="py-3.5 px-6 font-medium text-foreground">{plan.name}</TableCell>
                        <TableCell className="py-3.5 px-6 text-foreground">{plan.price}</TableCell>
                        <TableCell className="py-3.5 px-6 text-muted-foreground">{plan.duration}</TableCell>
                        <TableCell className="py-3.5 px-6">
                          <span className={plan.status === 'Active' ? 'text-foreground' : 'text-muted-foreground'}>
                            {plan.status}
                          </span>
                        </TableCell>
                        <TableCell className="py-3.5 px-6">
                          <div className="flex items-center gap-1">
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 px-2"
                              onClick={() => openEdit(app.id, collect.id, plan)}
                            >
                              <Pencil className="h-3.5 w-3.5 mr-1.5" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 px-2 text-destructive hover:text-destructive-foreground hover:bg-destructive"
                              onClick={() => setDeletePlan({ appId: app.id, collectId: collect.id, plan })}
                            >
                              <Trash2 className="h-3.5 w-3.5 mr-1.5" />
                              Delete
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      {/* Edit Plan Dialog */}
      <Dialog open={editOpen} onOpenChange={(o) => { if (!o) { setEditOpen(false); setEditPlan(null) } }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit plan</DialogTitle>
            <DialogDescription>Update the plan name, price, duration, or status.</DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">Plan name</label>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full h-9 rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-ring transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">Price</label>
                <input
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                  placeholder="$0.00"
                  className="w-full h-9 rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-ring transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">Duration</label>
                <Select value={editDuration} onValueChange={setEditDuration}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Daily">Daily</SelectItem>
                    <SelectItem value="Weekly">Weekly</SelectItem>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                    <SelectItem value="Yearly">Yearly</SelectItem>
                    <SelectItem value="One-time">One-time</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">Status</label>
                <Select value={editStatus} onValueChange={setEditStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <DialogClose asChild>
                <Button variant="ghost" size="sm">Cancel</Button>
              </DialogClose>
              <Button type="button" size="sm" onClick={handleSaveEdit} disabled={!editName.trim() || !editPrice.trim()}>
                Save
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Create Plan Dialog */}
      <Dialog open={createOpen} onOpenChange={(o) => { if (!o) { setCreateOpen(false); setCreateAppId(''); setCreateCollectId('') } }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create plan</DialogTitle>
            <DialogDescription>Choose an app and collect, then set the plan details.</DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">App</label>
                <Select value={createAppId} onValueChange={(v) => { setCreateAppId(v); setCreateCollectId('') }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select app" />
                  </SelectTrigger>
                  <SelectContent>
                    {apps.filter((a) => a.status === 'active').map((app) => (
                      <SelectItem key={app.id} value={app.id}>{app.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {createApp && (
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Collect</label>
                  <Select value={createCollectId} onValueChange={setCreateCollectId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select collect" />
                    </SelectTrigger>
                    <SelectContent>
                      {createApp.collects.map((c) => (
                        <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {createCollectId && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground">Plan name</label>
                    <input
                      value={createName}
                      onChange={(e) => setCreateName(e.target.value)}
                      placeholder="e.g. Basic Monthly"
                      className="w-full h-9 rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-ring transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground">Price</label>
                    <input
                      value={createPrice}
                      onChange={(e) => setCreatePrice(e.target.value)}
                      placeholder="$0.00"
                      className="w-full h-9 rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-ring transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground">Duration</label>
                    <Select value={createDuration} onValueChange={setCreateDuration}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Daily">Daily</SelectItem>
                        <SelectItem value="Weekly">Weekly</SelectItem>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Yearly">Yearly</SelectItem>
                        <SelectItem value="One-time">One-time</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground">Status</label>
                    <Select value={createStatus} onValueChange={setCreateStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <DialogClose asChild>
                <Button variant="ghost" size="sm">Cancel</Button>
              </DialogClose>
              <Button type="button" size="sm" onClick={handleCreatePlan} disabled={!createName.trim() || !createPrice.trim() || !createDuration || !createCollectId}>
                Create
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deletePlan}
        onOpenChange={(o) => { if (!o) setDeletePlan(null) }}
        title="Delete plan?"
        description={deletePlan ? `Are you sure you want to delete "${deletePlan.plan.name}"? This cannot be undone.` : ''}
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={handleDeletePlan}
      />
    </div>
  )
}
