interface MetricCardProps {
  label: string
  value: string
  trend?: React.ReactNode
  period?: string
}

export function MetricCard({ label, value, trend, period }: MetricCardProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">{value}</p>
      {trend && (
        <div className="mt-1 flex items-center gap-2">
          {trend}
          {period && <span className="text-xs text-muted-foreground">{period}</span>}
        </div>
      )}
    </div>
  )
}
