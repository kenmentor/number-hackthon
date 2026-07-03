import { useState, useEffect } from 'react'
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table'
import { api } from '@/services/api'
import type { BenchmarkChartPoint, BenchmarkRow } from '@/services/types'

function ComparisonIcon({ direction }: { direction: 'up' | 'down' | 'flat' }) {
  if (direction === 'up') return <ArrowUpRight className="h-4 w-4 text-foreground" />
  if (direction === 'down') return <ArrowDownRight className="h-4 w-4 text-muted-foreground" />
  return <Minus className="h-4 w-4 text-muted-foreground" />
}

export default function Benchmarks() {
  const [chartData, setChartData] = useState<BenchmarkChartPoint[]>([])
  const [benchmarkRows, setBenchmarkRows] = useState<BenchmarkRow[]>([])

  useEffect(() => {
    api.getBenchmarkChart().then(setChartData)
    api.getBenchmarkRows().then(setBenchmarkRows)
  }, [])

  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8 space-y-8">
      <div>
        <p className="text-sm text-muted-foreground mb-2">
          mentor <span className="text-muted-foreground mx-1">/</span> Benchmarks
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Benchmarks</h1>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <Select defaultValue="all">
          <SelectTrigger className="w-[170px] h-9">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="health">Health & Fitness</SelectItem>
            <SelectItem value="education">Education</SelectItem>
            <SelectItem value="entertainment">Entertainment</SelectItem>
            <SelectItem value="productivity">Productivity</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="global">
          <SelectTrigger className="w-[150px] h-9">
            <SelectValue placeholder="Region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="global">Global</SelectItem>
            <SelectItem value="north-america">North America</SelectItem>
            <SelectItem value="europe">Europe</SelectItem>
            <SelectItem value="asia">Asia</SelectItem>
            <SelectItem value="africa">Africa</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="30d">
          <SelectTrigger className="w-[150px] h-9">
            <SelectValue placeholder="Period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-lg border border-border p-4">
        <p className="text-sm font-medium text-foreground mb-4">Your App vs Industry</p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#666666' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#666666' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: '#141414',
                border: '1px solid #242424',
                borderRadius: '8px',
                fontSize: '13px',
              }}
              labelStyle={{ color: '#999999' }}
            />
            <Bar dataKey="yourApp" name="Your App" fill="#a3814d" radius={[4, 4, 0, 0]} maxBarSize={40} />
            <Bar dataKey="industry" name="Industry Average" fill="#404040" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex items-center justify-center gap-6 mt-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-[#a3814d]" />
            Your App
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-muted-foreground" />
            Industry Average
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Metric</TableHead>
              <TableHead>Your App</TableHead>
              <TableHead>Industry Avg</TableHead>
              <TableHead>Percentile</TableHead>
              <TableHead className="text-right">Comparison</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {benchmarkRows.map((row) => (
              <TableRow key={row.metric}>
                <TableCell className="font-medium text-foreground">{row.metric}</TableCell>
                <TableCell className="text-foreground">{row.yourApp}</TableCell>
                <TableCell className="text-muted-foreground">{row.industry}</TableCell>
                <TableCell className="text-foreground">{row.percentile}</TableCell>
                <TableCell className="text-right">
                  <span className="inline-flex items-center gap-1 text-sm">
                    <ComparisonIcon direction={row.comparison} />
                    <span className={row.comparison === 'up' ? 'text-foreground' : 'text-muted-foreground'}>
                      {row.comparisonValue}
                    </span>
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
