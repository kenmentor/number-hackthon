import { Card, CardContent } from '@/components/ui/card'
import { Construction } from 'lucide-react'

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8 space-y-8">
      <div>
        <p className="text-sm text-muted-foreground mb-2">
          mentor <span className="text-muted-foreground mx-1">/</span> {title}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your {title.toLowerCase()}</p>
      </div>
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <Construction className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-muted-foreground">Coming Soon</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm">
            This section is under development. Check back later.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
