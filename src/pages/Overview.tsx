import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent } from '@/components/ui/card'
import { Clock, Hourglass, Calendar, RefreshCw, DollarSign, UserPlus, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import { api } from '@/services/api'
import type { MetricCard, Transaction } from '@/services/types'

const iconMap: Record<string, React.ReactNode> = {
  Hourglass: <Hourglass className="h-4 w-4" />,
  Calendar: <Calendar className="h-4 w-4" />,
  RefreshCw: <RefreshCw className="h-4 w-4" />,
  DollarSign: <DollarSign className="h-4 w-4" />,
  UserPlus: <UserPlus className="h-4 w-4" />,
  Users: <Users className="h-4 w-4" />,
}

export default function Overview() {
  const navigate = useNavigate()
  const [metrics, setMetrics] = useState<MetricCard[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])

  useEffect(() => {
    api.getOverviewMetrics().then(setMetrics)
    api.getRecentTransactions().then(setTransactions)
  }, [])

  const CardWrapper = ({ card, children }: { card: MetricCard; children: React.ReactNode }) => {
    if (card.route) {
      return (
        <a
          onClick={() => navigate(card.route!)}
          className="block bg-card border border-border rounded-lg p-5 space-y-3 transition-all hover:border-muted-foreground/30 cursor-pointer group"
        >
          {children}
        </a>
    )
    }
    return (
      <div className="bg-card border border-border rounded-lg p-5 space-y-3">
        {children}
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-6xl mx-auto px-8 lg:px-12 py-10 lg:py-14 space-y-10">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Overview</h1>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2">
          {metrics.map((card) => (
            <CardWrapper key={card.label} card={card}>
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground tracking-wide uppercase font-medium">{card.label}</p>
                <div className="text-muted-foreground">{iconMap[card.icon]}</div>
              </div>
              <div>
                <p className="text-3xl font-semibold tracking-tight text-foreground tabular-nums">{card.value}</p>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-xs text-muted-foreground">{card.subtitle}</p>
                  <Clock className="h-3 w-3 text-muted-foreground/50" />
                </div>
              </div>
              {card.hasSparkline && (
                <div className="h-12" style={{ background: `linear-gradient(to top, ${card.color}10, transparent)` }}>
                  <svg width="100%" height="100%" viewBox="0 0 200 48" preserveAspectRatio="none">
                    <path
                      d="M0,44 Q10,40 20,42 Q30,36 40,38 Q50,30 60,28 Q70,32 80,26 Q90,20 100,24 Q110,18 120,22 Q130,16 140,20 Q150,14 160,18 Q170,12 180,16 Q190,10 200,14"
                      fill="none"
                      stroke={card.color}
                      strokeWidth="2"
                    />
                    <path
                      d="M0,44 Q10,40 20,42 Q30,36 40,38 Q50,30 60,28 Q70,32 80,26 Q90,20 100,24 Q110,18 120,22 Q130,16 140,20 Q150,14 160,18 Q170,12 180,16 Q190,10 200,14 L200,48 L0,48 Z"
                      fill={`${card.color}15`}
                    />
                  </svg>
                </div>
              )}
            </CardWrapper>
          ))}
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="px-6 pt-6 pb-4 border-b border-border">
              <h3 className="text-sm font-medium text-foreground tracking-tight">Recent transactions</h3>
            </div>
            <div className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="py-3.5 px-6 text-xs font-medium text-muted-foreground">App User ID</TableHead>
                    <TableHead className="py-3.5 px-6 text-xs font-medium text-muted-foreground">Store</TableHead>
                    <TableHead className="py-3.5 px-6 text-xs font-medium text-muted-foreground">Product</TableHead>
                    <TableHead className="py-3.5 px-6 text-xs font-medium text-muted-foreground">Purchased</TableHead>
                    <TableHead className="py-3.5 px-6 text-xs font-medium text-muted-foreground">Expires</TableHead>
                    <TableHead className="py-3.5 px-6 text-xs font-medium text-muted-foreground text-right">Revenue</TableHead>
                    <TableHead className="py-3.5 px-6 text-xs font-medium text-muted-foreground">Type</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((tx) => (
                    <TableRow key={tx.userId} className="hover:bg-accent">
                      <TableCell className="py-3.5 px-6 text-sm text-foreground font-mono">{tx.userId}</TableCell>
                      <TableCell className="py-3.5 px-6 text-sm text-foreground">{tx.store}</TableCell>
                      <TableCell className="py-3.5 px-6 text-sm text-foreground">{tx.product}</TableCell>
                      <TableCell className="py-3.5 px-6 text-sm tabular-nums text-foreground">{tx.purchased}</TableCell>
                      <TableCell className="py-3.5 px-6 text-sm tabular-nums text-foreground">{tx.expires}</TableCell>
                      <TableCell className={cn(
                        'py-3.5 px-6 text-sm tabular-nums text-right',
                        tx.revenue === '$0.00' ? 'text-muted-foreground' : 'text-foreground'
                      )}>
                        {tx.revenue}
                      </TableCell>
                      <TableCell className="py-3.5 px-6 text-sm text-foreground">{tx.type}</TableCell>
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
