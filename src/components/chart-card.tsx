import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface ChartCardProps {
  title: string
  data: { name: string; value: number }[]
  gradientId?: string
  color?: string
}

export function ChartCard({ title, data, gradientId = 'chartGradient', color = '#a3814d' }: ChartCardProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <p className="mb-3 text-sm font-medium text-foreground">{title}</p>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.25} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#666666' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#666666' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background: '#141414', border: '1px solid #242424', borderRadius: '6px', fontSize: '13px' }}
            labelStyle={{ color: '#999999' }}
          />
          <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fill={`url(#${gradientId})`} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
