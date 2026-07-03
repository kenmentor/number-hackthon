import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

interface TrendProps {
  value: string
  direction: 'up' | 'down'
}

export function Trend({ value, direction }: TrendProps) {
  const Icon = direction === 'up' ? ArrowUpRight : ArrowDownRight
  const color = direction === 'up' ? 'text-emerald-400' : 'text-red-400'
  return (
    <span className={`inline-flex items-center gap-0.5 text-sm font-medium ${color}`}>
      <Icon className="h-4 w-4" />
      {value}
    </span>
  )
}
