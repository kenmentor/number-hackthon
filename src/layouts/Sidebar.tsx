import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Package,
  CreditCard,
  Globe,
  Key,
  Settings,
  ChevronDown,
  Box,
  ShieldCheck,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { AppSwitcher } from '@/components/app-switcher'

interface NavItem {
  label: string
  icon?: React.ReactNode
  to?: string
  children?: NavItem[]
}

const navItems: NavItem[] = [
  { label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" />, to: '/' },
  {
    label: 'Analytics',
    icon: <BarChart3 className="h-4 w-4" />,
    children: [
      { label: 'Charts', to: '/charts' },
      { label: 'Benchmarks', to: '/benchmarks' },
    ],
  },
  { label: 'Customers', icon: <Users className="h-4 w-4" />, to: '/customers' },
  {
    label: 'Collects',
    icon: <Package className="h-4 w-4" />,
    children: [
      { label: 'Plans', to: '/collects/plans', icon: <Box className="h-4 w-4" /> },
      { label: 'Privileges', to: '/collects/privileges', icon: <ShieldCheck className="h-4 w-4" /> },
    ],
  },
  { label: 'Paywalls', icon: <CreditCard className="h-4 w-4" />, to: '/paywalls' },
  { label: 'Apps', icon: <Globe className="h-4 w-4" />, to: '/apps' },
  { label: 'Web', icon: <Globe className="h-4 w-4" />, to: '/web' },
  { label: 'API keys', icon: <Key className="h-4 w-4" />, to: '/api-keys' },
  { label: 'Project settings', icon: <Settings className="h-4 w-4" />, to: '/project-settings' },
]

function SidebarNavItem({ item, depth = 0 }: { item: NavItem; depth?: number }) {
  const [open, setOpen] = useState(false)
  const hasChildren = item.children && item.children.length > 0

  if (hasChildren) {
    return (
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger className={cn(
          'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors',
          depth > 0 && 'pl-8',
        )}>
          {item.icon}
          <span className="flex-1 text-left">{item.label}</span>
          <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')} />
        </CollapsibleTrigger>
        <CollapsibleContent>
          {item.children!.map((child) => (
            <SidebarNavItem key={child.label} item={child} depth={depth + 1} />
          ))}
        </CollapsibleContent>
      </Collapsible>
    )
  }

  return (
    <NavLink
      to={item.to || '#'}
      className={({ isActive }) => cn(
        'flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors relative',
        isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
        depth > 0 && 'pl-8',
      )}
    >
      <>{item.icon}<span>{item.label}</span></>
    </NavLink>
  )
}

function SidebarContent() {
  return (
    <>
      <AppSwitcher />
      <ScrollArea className="flex-1 px-2 py-3">
        <nav className="space-y-0.5">
          {navItems.map((item) => (
            <SidebarNavItem key={item.label} item={item} />
          ))}
        </nav>
      </ScrollArea>
      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Avatar className="h-7 w-7">
            <AvatarFallback className="text-xs bg-muted text-muted-foreground">M</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-muted-foreground truncate">Mentor</p>
            <p className="text-[10px] text-muted-foreground truncate">West Africa Time</p>
          </div>
          <Settings className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground cursor-pointer" />
        </div>
      </div>
    </>
  )
}

export function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:flex-col w-52 border-r border-border bg-background h-screen">
      <SidebarContent />
    </aside>
  )
}

export function MobileSidebar() {
  return (
    <div className="flex flex-col h-full bg-background">
      <SidebarContent />
    </div>
  )
}
