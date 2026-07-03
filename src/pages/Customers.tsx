import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Search, Download, UserPlus, Users, Info } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent } from '@/components/ui/card'
import { api } from '@/services/api'
import type { CustomerListType, Subscriber } from '@/services/types'

const labels: Record<string, string> = {
  active: 'Active subscription',
  sandbox: 'Sandbox',
  'non-subscription': 'Non-subscription',
  expired: 'Expired',
}

function getInitials(email: string) {
  const name = email.split('@')[0]
  return name.slice(0, 2).toUpperCase()
}

export default function Customers() {
  const { listType = 'active' } = useParams<{ listType: string }>()
  const navigate = useNavigate()
  const [listTypes, setListTypes] = useState<CustomerListType[]>([])
  const [subscribers, setSubscribers] = useState<Subscriber[]>([])

  useEffect(() => {
    api.getCustomerLists().then(setListTypes)
    api.getSubscribers().then(setSubscribers)
  }, [])

  const active = listTypes.find((t) => t.id === listType) ?? listTypes[0]

  const statusStyles: Record<string, string> = {
    Active: 'text-foreground',
    Trial: 'text-muted-foreground',
    Expired: 'text-muted-foreground',
  }

  if (listTypes.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-sm text-muted-foreground">
        Loading customers...
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8">
      <div className="space-y-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-2">
              Customers <span className="text-muted-foreground mx-1">/</span>{' '}
              <span className="text-foreground">{active ? labels[active.id] : ''}</span>
            </p>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">{active?.label}</h1>
              <Info className="h-4 w-4 text-muted-foreground mt-0.5" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="default">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="default">
              <UserPlus className="h-4 w-4 mr-2" />
              Invite
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {listTypes.map((t) => (
            <button
              key={t.id}
              onClick={() => navigate(`/customers/${t.id}`)}
              className={cn(
                'flex items-center gap-2 rounded-md px-4 py-2 text-sm transition-colors',
                active?.id === t.id
                  ? 'bg-muted text-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              )}
            >
              <Users className="h-4 w-4" />
              <span>{t.label}</span>
              <span className="text-xs text-muted-foreground ml-1">{t.count.toLocaleString()}</span>
            </button>
          ))}
        </div>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search subscribers…" className="pl-9 h-10" />
              </div>
              <Select defaultValue="all-apps">
                <SelectTrigger className="w-[140px] h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-apps">All apps</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all-countries">
                <SelectTrigger className="w-[140px] h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-countries">All countries</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all-platforms">
                <SelectTrigger className="w-[140px] h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-platforms">All platforms</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all-states">
                <SelectTrigger className="w-[140px] h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-states">All states</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="mt-6 rounded-lg border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="py-3.5">Subscriber</TableHead>
                    <TableHead className="py-3.5">Status</TableHead>
                    <TableHead className="py-3.5">Product</TableHead>
                    <TableHead className="py-3.5">Revenue</TableHead>
                    <TableHead className="py-3.5">Last Seen</TableHead>
                    <TableHead className="py-3.5">Since</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subscribers.map((s) => (
                    <TableRow key={s.email} className="hover:bg-accent">
                      <TableCell className="py-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarFallback className="text-xs bg-muted text-muted-foreground">
                              {getInitials(s.email)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-foreground">{s.email}</span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <span className={`text-sm font-medium ${statusStyles[s.status] || ''}`}>
                          {s.status}
                        </span>
                      </TableCell>
                      <TableCell className="py-4 text-muted-foreground">{s.product}</TableCell>
                      <TableCell className="py-4 text-foreground font-medium">{s.revenue}</TableCell>
                      <TableCell className="py-4 text-muted-foreground">{s.lastSeen}</TableCell>
                      <TableCell className="py-4 text-muted-foreground">{s.since}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
