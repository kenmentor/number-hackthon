import { useState, useMemo, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { Search, DollarSign, ArrowLeftRight, Users, Calendar } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { api } from '@/services/api'
import type { MonthRow } from '@/services/types'

const PREDEFINED_RANGES = [
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: '1y', label: 'Last year' },
  { value: 'all', label: 'All time' },
] as const

type RangeKey = (typeof PREDEFINED_RANGES)[number]['value']

const chartTypes = [
  { id: 'revenue', label: 'Revenue', icon: DollarSign },
  { id: 'arr', label: 'ARR', icon: ArrowLeftRight },
  { id: 'mrr', label: 'MRR', icon: ArrowLeftRight },
  { id: 'mrr-movement', label: 'MRR Movement', icon: ArrowLeftRight },
  { id: 'non-subscription', label: 'Non-subscription', icon: Users },
] as const

type ChartType = (typeof chartTypes)[number]['id']

function dataKeyFor(chartType: ChartType): keyof MonthRow {
  switch (chartType) {
    case 'revenue': return 'revenue'
    case 'arr': return 'arr'
    case 'mrr': return 'mrr'
    case 'mrr-movement': return 'mrr'
    case 'non-subscription': return 'nonSub'
  }
}

const chartLabels: Record<ChartType, string> = {
  revenue: 'Revenue',
  arr: 'ARR',
  mrr: 'MRR',
  'mrr-movement': 'MRR Movement',
  'non-subscription': 'Non-subscription',
}

const CHART_COLOR = '#a3814d'

function formatCurrency(n: number): string {
  return '$' + n.toLocaleString('en-US')
}

function formatCurrencyAbbr(n: number): string {
  if (n >= 1000000) return '$' + (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000) return '$' + (n / 1000).toFixed(1) + 'K'
  return '$' + n
}

function StatCard({ label, value, change }: { label: string; value: string; change?: string }) {
  const isUp = change?.startsWith('+')
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">{label}</p>
        <p className="text-2xl font-bold tracking-tight text-foreground">{value}</p>
        {change && (
          <p className={`text-xs mt-1 ${isUp ? 'text-emerald-400' : 'text-red-400'}`}>
            {change} vs prev. period
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export default function Charts() {
  const { chartType = 'revenue' } = useParams<{ chartType: string }>()
  const navigate = useNavigate()
  const active = chartTypes.find((t) => t.id === chartType) ?? chartTypes[0]
  const [range, setRange] = useState<RangeKey>('90d')
  const [allData, setAllData] = useState<MonthRow[]>([])

  useEffect(() => {
    api.getChartData().then(setAllData)
  }, [])

  const rangeLimit: Record<string, number> = useMemo(() => ({
    '7d': 3,
    '30d': 6,
    '90d': 12,
    '1y': allData.length,
    'all': allData.length,
  }), [allData])

  const dataKey = dataKeyFor(active.id)

  const filteredData = useMemo(() => {
    if (range === 'all' || allData.length === 0) return allData
    const limit = rangeLimit[range]
    return allData.slice(-limit)
  }, [range, allData, rangeLimit])

  const currentPeriod = useMemo(() => {
    if (filteredData.length === 0) return { total: 0, avg: 0, current: 0 }
    const values = filteredData.map((r) => r[dataKey] as number)
    return {
      total: values.reduce((a, b) => a + b, 0),
      avg: Math.round(values.reduce((a, b) => a + b, 0) / values.length),
      current: values[values.length - 1] ?? 0,
    }
  }, [filteredData, dataKey])

  const previousPeriod = useMemo(() => {
    const offset = filteredData.length || 1
    const prevData = allData.slice(-offset * 2, -offset)
    if (prevData.length === 0) return { total: 0, avg: 0 }
    const values = prevData.map((r) => r[dataKey] as number)
    return {
      total: values.reduce((a, b) => a + b, 0),
      avg: Math.round(values.reduce((a, b) => a + b, 0) / values.length),
    }
  }, [filteredData, allData, dataKey])

  const changePct = previousPeriod.avg > 0
    ? ((currentPeriod.avg - previousPeriod.avg) / previousPeriod.avg * 100).toFixed(1)
    : null

  const lastValue = currentPeriod.current
  const lastPrev = previousPeriod.avg > 0 ? previousPeriod.avg : lastValue
  const kpiChange = ((lastValue - lastPrev) / lastPrev * 100).toFixed(1)
  const kpiChangeStr = Number(kpiChange) >= 0 ? `+${kpiChange}%` : `${kpiChange}%`

  if (allData.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-sm text-muted-foreground">
        Loading charts...
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8">
      <div className="space-y-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-2">
              Charts <span className="text-muted-foreground mx-1">/</span>{' '}
              <span className="text-foreground">{chartLabels[active.id]}</span>
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">{chartLabels[active.id]}</h1>
          </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <Select value={range} onValueChange={(v: RangeKey) => setRange(v)}>
                <SelectTrigger className="w-[150px] h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PREDEFINED_RANGES.map((r) => (
                    <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pb-1">
            {chartTypes.map((t) => (
              <button
                key={t.id}
                onClick={() => navigate(`/charts/${t.id}`)}
                className={cn(
                  'flex items-center gap-2 rounded-md px-4 py-2 text-sm transition-colors',
                  active.id === t.id
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                )}
              >
                <t.icon className="h-4 w-4" />
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <StatCard
              label={`Total ${chartLabels[active.id]}`}
              value={formatCurrency(currentPeriod.total)}
              change={changePct ? `+${changePct}%` : undefined}
            />
            <StatCard
              label="Current Month"
              value={formatCurrency(currentPeriod.current)}
            />
          </div>

          <Card>
            <CardContent className="p-5">
              <p className="text-sm font-medium text-foreground mb-5">{chartLabels[active.id]} Over Time</p>
              <ResponsiveContainer width="100%" height={380}>
                <AreaChart data={filteredData}>
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={CHART_COLOR} stopOpacity={0.2} />
                      <stop offset="100%" stopColor={CHART_COLOR} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: '#666666' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: '#666666' }}
                    axisLine={false}
                    tickLine={false}
                    width={70}
                    tickFormatter={(v: number) => formatCurrencyAbbr(v)}
                  />
                  <Tooltip
                    contentStyle={{
                      background: '#141414',
                      border: '1px solid #242424',
                      borderRadius: '6px',
                      fontSize: '13px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                      padding: '10px 14px',
                    }}
                    labelStyle={{ color: '#999999', marginBottom: '6px', fontWeight: 500 }}
                    formatter={(value: number) => [formatCurrency(value), chartLabels[active.id]]}
                  />
                  <Area
                    type="monotone"
                    dataKey={dataKey}
                    stroke={CHART_COLOR}
                    strokeWidth={2}
                    fill="url(#chartGradient)"
                    activeDot={{ r: 5, fill: CHART_COLOR, stroke: '#141414', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {filteredData.length > 0 && (
            <Card>
              <CardContent className="p-5">
                <p className="text-sm font-medium text-foreground mb-5">Monthly Breakdown</p>
                <div className="rounded-lg border border-border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="py-3.5">Month</TableHead>
                        <TableHead className="py-3.5">{chartLabels[active.id]}</TableHead>
                        {active.id === 'revenue' && (
                          <>
                            <TableHead className="py-3.5">MRR</TableHead>
                            <TableHead className="py-3.5">ARR</TableHead>
                            <TableHead className="py-3.5">Non-sub</TableHead>
                            <TableHead className="py-3.5">Active Trials</TableHead>
                            <TableHead className="py-3.5 text-right">Conv. Rate</TableHead>
                          </>
                        )}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredData.map((row) => (
                        <TableRow key={row.month} className="hover:bg-accent">
                          <TableCell className="py-4 font-medium text-foreground">{row.month}</TableCell>
                          <TableCell className="py-4 text-foreground">{formatCurrency(row[dataKey] as number)}</TableCell>
                          {active.id === 'revenue' && (
                            <>
                              <TableCell className="py-4 text-foreground">{formatCurrency(row.mrr)}</TableCell>
                              <TableCell className="py-4 text-foreground">{formatCurrency(row.arr)}</TableCell>
                              <TableCell className="py-4 text-foreground">{formatCurrency(row.nonSub)}</TableCell>
                              <TableCell className="py-4 text-foreground">{row.trials.toLocaleString()}</TableCell>
                              <TableCell className="py-4 text-right text-foreground">{row.conv}%</TableCell>
                            </>
                          )}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}
      </div>
    </div>
  )
}
