import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { api } from '@/services/api'
import type { Product } from '@/services/types'

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    api.getProducts().then(setProducts)
  }, [])

  return (
    <div className="h-full overflow-y-auto p-5 lg:p-8 space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-2">
            mentor <span className="text-muted-foreground mx-1">/</span> Products
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Products</h1>
        </div>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Create product
        </Button>
      </div>

      <div className="rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Product ID</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Subscribers</TableHead>
              <TableHead className="text-right">MRR</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-medium text-foreground">{p.name}</TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">{p.id}</TableCell>
                <TableCell className="text-foreground">{p.price}</TableCell>
                <TableCell>
                  <span className={p.status === 'Active' ? 'text-foreground' : 'text-muted-foreground'}>{p.status}</span>
                </TableCell>
                <TableCell className="text-muted-foreground">{p.type}</TableCell>
                <TableCell className="text-foreground">{p.subscribers.toLocaleString()}</TableCell>
                <TableCell className="text-right text-foreground">{p.mrr}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
