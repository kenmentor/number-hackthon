import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { api } from '@/services/api'
import type { OfferingPackage } from '@/services/types'

export default function Offerings() {
  const [offeringPackages, setOfferingPackages] = useState<OfferingPackage[]>([])

  useEffect(() => {
    api.getOfferings().then(setOfferingPackages)
  }, [])

  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8 space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-2">
            mentor <span className="text-muted-foreground mx-1">/</span> Offerings
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Offerings</h1>
        </div>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Create offering
        </Button>
      </div>

      <div className="rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Offering</TableHead>
              <TableHead>Package Name</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {offeringPackages.map((row, i) => (
              <TableRow key={`${row.id}_${row.packageName}`}>
                <TableCell>
                  {i === 0 || row.offering !== offeringPackages[i - 1].offering ? (
                    <span className="font-medium text-foreground">{row.offering}</span>
                  ) : null}
                </TableCell>
                <TableCell className="text-foreground">{row.packageName}</TableCell>
                <TableCell className="text-foreground">{row.price}</TableCell>
                <TableCell>
                  <span className={row.status === 'Active' ? 'text-foreground' : 'text-muted-foreground'}>{row.status}</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
