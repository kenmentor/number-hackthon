export interface MetricCard {
  label: string
  value: string
  subtitle: string
  route?: string
  icon: string
  color: string
  hasSparkline: boolean
}

export interface Transaction {
  userId: string
  store: string
  product: string
  purchased: string
  expires: string
  revenue: string
  type: string
}

export interface MonthRow {
  month: string
  revenue: number
  mrr: number
  arr: number
  nonSub: number
  trials: number
  conv: number
}

export interface ChartType {
  id: string
  label: string
  icon: string
}

export interface BenchmarkChartPoint {
  name: string
  yourApp: number
  industry: number
}

export interface BenchmarkRow {
  metric: string
  yourApp: string
  industry: string
  percentile: string
  comparison: 'up' | 'down' | 'flat'
  comparisonValue: string
}

export interface ApiKey {
  label: string
  key: string
  created: string
  status: 'Active' | 'Inactive'
}

export interface Subscriber {
  email: string
  status: string
  product: string
  revenue: string
  lastSeen: string
  since: string
}

export interface CustomerListType {
  id: string
  label: string
  count: number
}

export interface Privilege {
  id: string
  name: string
  description: string
}

export interface Plan {
  name: string
  id: string
  price: string
  duration: string
  status: string
  privilegeIds: string[]
}

export interface Collect {
  name: string
  id: string
  status: string
  plans: Plan[]
}

export interface App {
  id: string
  name: string
  icon: string
  platform: string
  status: 'active' | 'inactive'
  collects: Collect[]
}

export interface Product {
  name: string
  id: string
  price: string
  status: string
  type: string
  subscribers: number
  mrr: string
}

export interface OfferingPackage {
  offering: string
  id: string
  status: string
  packageName: string
  price: string
}

export interface WebhookEvent {
  name: string
}

export interface Feature {
  label: string
  enabled: boolean
}

export interface ProjectSettings {
  name: string
  id: string
  timezone: string
  appIcon: string
  appName: string
  emailNotifications: boolean
  webhookUrl: string
  slackConnected: boolean
}

export interface WebConfig {
  appUrl: string
  redirectUrls: string
  allowedOrigins: string
  features: Feature[]
  webhookUrl: string
  webhookEvents: WebhookEvent[]
}
