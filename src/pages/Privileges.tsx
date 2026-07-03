import { useState, useEffect } from 'react'
import { Plus, ChevronDown, Pencil, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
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
import type { App, Plan, Privilege, Collect } from '@/services/types'

export default function PrivilegesPage() {
  const [apps, setApps] = useState<App[]>([])
  const [allPrivileges, setAllPrivileges] = useState<Privilege[]>([])
  const [expanded, setExpanded] = useState<string[]>([])

  // assign privilege state
  const [assignOpen, setAssignOpen] = useState(false)
  const [selectedAppId, setSelectedAppId] = useState('')
  const [selectedCollectId, setSelectedCollectId] = useState('')
  const [selectedPlanId, setSelectedPlanId] = useState('')
  const [selectedPrivileges, setSelectedPrivileges] = useState<string[]>([])

  const [confirmRemove, setConfirmRemove] = useState<{ app: App; collect: Collect; plan: Plan; privilegeId: string } | null>(null)

  const [newPrivilegeName, setNewPrivilegeName] = useState('')
  const [newPrivilegeDesc, setNewPrivilegeDesc] = useState('')

  // edit privilege state
  const [editPrivilege, setEditPrivilege] = useState<Privilege | null>(null)
  const [editPrivOpen, setEditPrivOpen] = useState(false)
  const [editPrivName, setEditPrivName] = useState('')
  const [editPrivDesc, setEditPrivDesc] = useState('')

  // delete privilege state
  const [deletePrivilege, setDeletePrivilege] = useState<Privilege | null>(null)

  function handleCreatePrivilege() {
    const name = newPrivilegeName.trim()
    if (!name) return
    const id = name.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '')
    const exists = allPrivileges.some((p) => p.id === id)
    if (exists) return
    const privilege: Privilege = { id, name, description: newPrivilegeDesc.trim() || name }
    setAllPrivileges((prev) => [...prev, privilege])
    setSelectedPrivileges((prev) => [...prev, id])
    setNewPrivilegeName('')
    setNewPrivilegeDesc('')
  }

  useEffect(() => {
    api.getApps().then(setApps)
    api.getPrivileges().then(setAllPrivileges)
  }, [])

  const toggle = (id: string) => {
    setExpanded((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  const selectedApp = apps.find((a) => a.id === selectedAppId)
  const selectedCollect = selectedApp?.collects.find((c) => c.id === selectedCollectId)
  const selectedPlan = selectedCollect?.plans.find((p) => p.id === selectedPlanId)
  const planPrivilegeIds = selectedPlan?.privilegeIds ?? []

  const availablePrivileges = allPrivileges.filter((p) => !planPrivilegeIds.includes(p.id))

  function handleAddPrivileges() {
    if (!selectedPlan) return
    selectedPlan.privilegeIds.push(...selectedPrivileges)
    setSelectedPrivileges([])
    setAssignOpen(false)
    setSelectedAppId('')
    setSelectedCollectId('')
    setSelectedPlanId('')
  }

  function handleRemovePrivilege() {
    if (!confirmRemove) return
    confirmRemove.plan.privilegeIds = confirmRemove.plan.privilegeIds.filter((id) => id !== confirmRemove.privilegeId)
    setApps([...apps])
  }

  function openEditPrivilege(p: Privilege) {
    setEditPrivilege(p)
    setEditPrivName(p.name)
    setEditPrivDesc(p.description)
    setEditPrivOpen(true)
  }

  async function handleSaveEditPrivilege() {
    if (!editPrivilege) return
    await api.updatePrivilege(editPrivilege.id, { name: editPrivName, description: editPrivDesc })
    setAllPrivileges(await api.getPrivileges())
    setEditPrivOpen(false)
    setEditPrivilege(null)
  }

  async function handleDeletePrivilege() {
    if (!deletePrivilege) return
    await api.deletePrivilege(deletePrivilege.id)
    setAllPrivileges(await api.getPrivileges())
    setApps(await api.getApps())
    setDeletePrivilege(null)
  }

  const privilegeMap = new Map(allPrivileges.map((p) => [p.id, p]))

  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8 space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-2">
            Collects <span className="text-muted-foreground mx-1">/</span> Privileges
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Privileges</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage feature privileges and assign them to plans.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => setAssignOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Assign to plan
          </Button>
        </div>
      </div>

      {/* Global Privilege List */}
      <Card>
        <CardContent className="p-5">
          <h2 className="text-sm font-medium text-foreground mb-4">All Privileges</h2>
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="py-3 px-4">Name</TableHead>
                  <TableHead className="py-3 px-4">Description</TableHead>
                  <TableHead className="py-3 px-4 w-28" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {allPrivileges.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="py-3 px-4 font-medium text-foreground">{p.name}</TableCell>
                    <TableCell className="py-3 px-4 text-muted-foreground text-sm">{p.description}</TableCell>
                    <TableCell className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 px-2"
                          onClick={() => openEditPrivilege(p)}
                        >
                          <Pencil className="h-3.5 w-3.5 mr-1.5" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 px-2 text-destructive hover:text-destructive-foreground hover:bg-destructive"
                          onClick={() => setDeletePrivilege(p)}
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
        </CardContent>
      </Card>

      {/* Plan Privilege Assignments */}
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
                <p className="text-xs text-muted-foreground">{app.platform} · {app.collects.reduce((s, c) => s + c.plans.length, 0)} plans</p>
              </div>
              <ChevronDown className={cn('h-4 w-4 text-muted-foreground transition-transform', expanded.includes(app.id) && 'rotate-180')} />
            </button>
            {expanded.includes(app.id) && app.collects.map((collect) => (
              <div key={collect.id} className="border-b border-border last:border-b-0">
                <div className="px-6 py-3 bg-muted/30 flex items-center justify-between">
                  <p className="text-xs font-medium text-foreground">{collect.name}</p>
                  <span className="text-xs text-muted-foreground">{collect.status}</span>
                </div>
                {collect.plans.map((plan) => (
                  <div key={plan.id} className="px-6 py-4 border-b border-border last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-sm font-medium text-foreground">{plan.name}</p>
                        <p className="text-xs text-muted-foreground">{plan.price} · {plan.duration}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {plan.privilegeIds.length === 0 && (
                        <span className="text-xs text-muted-foreground italic">No privileges assigned</span>
                      )}
                      {plan.privilegeIds.map((pid) => {
                        const priv = privilegeMap.get(pid)
                        if (!priv) return null
                        return (
                          <Badge key={pid} variant="secondary" className="gap-1.5 pr-1.5">
                            {priv.name}
                            <button
                              onClick={() => setConfirmRemove({ app, collect, plan, privilegeId: pid })}
                              className="hover:text-foreground transition-colors"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      {/* Edit Privilege Dialog */}
      <Dialog open={editPrivOpen} onOpenChange={(o) => { if (!o) { setEditPrivOpen(false); setEditPrivilege(null) } }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit privilege</DialogTitle>
            <DialogDescription>Update the privilege name and description.</DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">Name</label>
                <input
                  value={editPrivName}
                  onChange={(e) => setEditPrivName(e.target.value)}
                  className="w-full h-9 rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-ring transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">Description</label>
                <input
                  value={editPrivDesc}
                  onChange={(e) => setEditPrivDesc(e.target.value)}
                  className="w-full h-9 rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-ring transition-colors"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <DialogClose asChild>
                <Button variant="ghost" size="sm">Cancel</Button>
              </DialogClose>
              <Button type="button" size="sm" onClick={handleSaveEditPrivilege} disabled={!editPrivName.trim()}>
                Save
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Assign Privilege Dialog */}
      <Dialog open={assignOpen} onOpenChange={setAssignOpen}>
        <DialogContent className="sm:max-w-md max-h-[85vh] flex flex-col">
          <DialogHeader className="shrink-0">
            <DialogTitle>Assign privilege</DialogTitle>
            <DialogDescription>Select an app, a plan, then pick the privileges to assign.</DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col min-h-0 flex-1">
            <div className="space-y-5 overflow-y-auto min-h-0 flex-1 -mx-6 px-6">
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">App</label>
                <Select value={selectedAppId} onValueChange={(v) => { setSelectedAppId(v); setSelectedCollectId(''); setSelectedPlanId('') }}>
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

              {selectedApp && (
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Collect</label>
                  <Select value={selectedCollectId} onValueChange={(v) => { setSelectedCollectId(v); setSelectedPlanId('') }}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select collect" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedApp.collects.map((c) => (
                        <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {selectedCollect && (
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Plan</label>
                  <Select value={selectedPlanId} onValueChange={setSelectedPlanId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select plan" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedCollect.plans.map((p) => (
                        <SelectItem key={p.id} value={p.id}>{p.name} ({p.price})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {selectedPlan && (
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Privileges to assign</label>

                  {planPrivilegeIds.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {planPrivilegeIds.map((pid) => {
                        const priv = privilegeMap.get(pid)
                        if (!priv) return null
                        return <Badge key={pid} variant="secondary" className="text-xs">{priv.name}</Badge>
                      })}
                    </div>
                  )}

                  <div className="rounded-lg border border-border p-3 space-y-2 bg-muted/20">
                    <p className="text-xs font-medium text-muted-foreground">Create new privilege</p>
                    <div className="flex gap-2">
                      <input
                        placeholder="e.g. No Ads, Unlock Skin, Premium Access"
                        value={newPrivilegeName}
                        onChange={(e) => setNewPrivilegeName(e.target.value)}
                        className="flex-1 h-9 rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-ring transition-colors"
                      />
                      <Button type="button" size="sm" variant="outline" onClick={handleCreatePrivilege} disabled={!newPrivilegeName.trim()}>
                        Add
                      </Button>
                    </div>
                    <input
                      placeholder="Description (optional)"
                      value={newPrivilegeDesc}
                      onChange={(e) => setNewPrivilegeDesc(e.target.value)}
                      className="w-full h-8 rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-ring transition-colors"
                    />
                  </div>

                  <div className="max-h-48 overflow-y-auto space-y-1 rounded-lg border border-border p-2">
                    {availablePrivileges.length === 0 && (
                      <p className="text-xs text-muted-foreground text-center py-4">No privileges yet — create one above</p>
                    )}
                    {availablePrivileges.map((p) => (
                      <label
                        key={p.id}
                        className={cn(
                          'flex items-center gap-3 rounded-md px-3 py-2 cursor-pointer transition-colors',
                          selectedPrivileges.includes(p.id) ? 'bg-accent' : 'hover:bg-accent/50'
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={selectedPrivileges.includes(p.id)}
                          onChange={() => {
                            setSelectedPrivileges((prev) =>
                              prev.includes(p.id) ? prev.filter((x) => x !== p.id) : [...prev, p.id]
                            )
                          }}
                          className="rounded border-border"
                        />
                        <div>
                          <p className="text-sm text-foreground">{p.name}</p>
                          <p className="text-xs text-muted-foreground">{p.description}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-4 shrink-0 border-t border-border mt-2">
              <DialogClose asChild>
                <Button variant="ghost" size="sm">Cancel</Button>
              </DialogClose>
              <Button type="button" size="sm" disabled={!selectedPlan || selectedPrivileges.length === 0} onClick={handleAddPrivileges}>
                Assign
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!confirmRemove}
        onOpenChange={(o) => { if (!o) setConfirmRemove(null) }}
        title="Remove privilege?"
        description={confirmRemove ? `Remove "${privilegeMap.get(confirmRemove.privilegeId)?.name}" from ${confirmRemove.plan.name}?` : ''}
        confirmLabel="Remove"
        variant="destructive"
        onConfirm={handleRemovePrivilege}
      />

      <ConfirmDialog
        open={!!deletePrivilege}
        onOpenChange={(o) => { if (!o) setDeletePrivilege(null) }}
        title="Delete privilege?"
        description={deletePrivilege ? `Delete "${deletePrivilege.name}"? It will also be removed from all plans.` : ''}
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={handleDeletePrivilege}
      />
    </div>
  )
}
