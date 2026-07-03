import type {
  MetricCard,
  Transaction,
  MonthRow,
  ApiKey,
  Subscriber,
  CustomerListType,
  Product,
  OfferingPackage,
  BenchmarkChartPoint,
  BenchmarkRow,
  WebConfig,
  ProjectSettings,
  Feature,
  WebhookEvent,
  App,
  Collect,
  Plan,
  Privilege,
} from './types'

const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms))

let appsData: App[] = [
  {
    id: 'numba-app', name: 'Numba', icon: 'N', platform: 'iOS / Android', status: 'active',
    collects: [
      {
        name: 'Basic', id: 'basic', status: 'Active',
        plans: [
          { name: 'Basic Daily', id: 'basic_daily', price: '$0.49', duration: 'Daily', status: 'Active', privilegeIds: ['core_features'] },
          { name: 'Basic Monthly', id: 'basic_monthly', price: '$4.99', duration: 'Monthly', status: 'Active', privilegeIds: ['core_features', 'offline_mode'] },
        ],
      },
      {
        name: 'Premium', id: 'premium', status: 'Active',
        plans: [
          { name: 'Premium Daily', id: 'premium_daily', price: '$0.99', duration: 'Daily', status: 'Active', privilegeIds: ['no_ads'] },
          { name: 'Premium Monthly', id: 'premium_monthly', price: '$9.99', duration: 'Monthly', status: 'Active', privilegeIds: ['no_ads', 'unlimited_access'] },
          { name: 'Premium Yearly', id: 'premium_yearly', price: '$99.99', duration: 'Yearly', status: 'Active', privilegeIds: ['no_ads', 'unlimited_access', 'priority_support'] },
        ],
      },
      {
        name: 'Pro', id: 'pro', status: 'Active',
        plans: [
          { name: 'Pro Monthly', id: 'pro_monthly', price: '$19.99', duration: 'Monthly', status: 'Active', privilegeIds: ['unlock_bunny', 'advanced_analytics'] },
          { name: 'Pro Yearly', id: 'pro_yearly', price: '$149.99', duration: 'Yearly', status: 'Active', privilegeIds: ['unlock_bunny', 'advanced_analytics', 'team_collab', 'api_access'] },
        ],
      },
    ],
  },
  {
    id: 'numba-web', name: 'Numba Web', icon: 'W', platform: 'Web', status: 'active',
    collects: [
      {
        name: 'Standard', id: 'standard', status: 'Active',
        plans: [
          { name: 'Standard Monthly', id: 'standard_monthly', price: '$14.99', duration: 'Monthly', status: 'Active', privilegeIds: ['core_features', 'api_access'] },
          { name: 'Standard Yearly', id: 'standard_yearly', price: '$129.99', duration: 'Yearly', status: 'Active', privilegeIds: ['core_features', 'api_access', 'custom_branding'] },
        ],
      },
    ],
  },
  {
    id: 'numba-kiosk', name: 'Numba Kiosk', icon: 'K', platform: 'Embedded', status: 'active',
    collects: [
      {
        name: 'Enterprise', id: 'enterprise', status: 'Active',
        plans: [
          { name: 'Enterprise Monthly', id: 'enterprise_monthly', price: '$49.99', duration: 'Monthly', status: 'Active', privilegeIds: ['core_features', 'unlimited_access', 'priority_support', 'custom_branding'] },
          { name: 'Enterprise Yearly', id: 'enterprise_yearly', price: '$499.99', duration: 'Yearly', status: 'Active', privilegeIds: ['core_features', 'unlimited_access', 'priority_support', 'custom_branding', 'team_collab', 'api_access'] },
        ],
      },
    ],
  },
  {
    id: 'sasa-finance', name: 'Sasa Finance', icon: 'S', platform: 'iOS / Android', status: 'inactive',
    collects: [],
  },
]

export const api = {
  async getOverviewMetrics(): Promise<MetricCard[]> {
    await delay()
    return [
      { label: 'Active Trials', value: '1,234', subtitle: 'In total', route: '/charts/revenue', icon: 'Hourglass', color: '#f59e0b', hasSparkline: true },
      { label: 'Active Subscriptions', value: '2,847', subtitle: 'In total', route: '/charts/revenue', icon: 'Calendar', color: '#10b981', hasSparkline: true },
      { label: 'MRR', value: '$4,293', subtitle: 'Monthly Recurring Revenue', route: '/charts/mrr', icon: 'RefreshCw', color: '#10b981', hasSparkline: true },
      { label: 'Revenue', value: '$12,847', subtitle: 'Last 28 days', route: '/charts/revenue', icon: 'DollarSign', color: '#10b981', hasSparkline: true },
      { label: 'New Customers', value: '892', subtitle: 'Last 28 days', route: '/charts/revenue', icon: 'UserPlus', color: '#3b82f6', hasSparkline: true },
      { label: 'Active Customers', value: '6,451', subtitle: 'Last 28 days', icon: 'Users', color: '#6b7280', hasSparkline: false },
    ]
  },

  async getRecentTransactions(): Promise<Transaction[]> {
    await delay()
    return [
      { userId: 'user_8f2a1', store: 'App Store', product: 'Premium Monthly', purchased: '2026-06-28', expires: '2026-07-28', revenue: '$14.99', type: 'Renewal' },
      { userId: 'user_3b7c9', store: 'Play Store', product: 'Pro Annual', purchased: '2026-06-28', expires: '2027-06-28', revenue: '$119.99', type: 'Purchase' },
      { userId: 'user_6d4e2', store: 'App Store', product: 'Premium Monthly', purchased: '2026-06-27', expires: '2026-07-27', revenue: '$0.00', type: 'Trial Started' },
      { userId: 'user_1a9f8', store: 'App Store', product: 'Basic Monthly', purchased: '2026-06-27', expires: '2026-07-27', revenue: '$9.99', type: 'Trial Converted' },
      { userId: 'user_5c3e7', store: 'Play Store', product: 'Enterprise', purchased: '2026-06-26', expires: '2027-06-26', revenue: '$0.00', type: 'Trial Started' },
      { userId: 'user_0b2d4', store: 'App Store', product: 'Starter', purchased: '2026-06-26', expires: '2026-07-26', revenue: '$4.99', type: 'Purchase' },
      { userId: 'user_7e1f3', store: 'Play Store', product: 'Pro Annual', purchased: '2026-06-25', expires: '2027-06-25', revenue: '$119.99', type: 'Renewal' },
      { userId: 'user_4a8c6', store: 'App Store', product: 'Premium Monthly', purchased: '2026-06-25', expires: '2026-07-25', revenue: '$14.99', type: 'Trial Converted' },
      { userId: 'user_9d0b5', store: 'Play Store', product: 'Basic Monthly', purchased: '2026-06-24', expires: '2026-07-24', revenue: '$0.00', type: 'Trial Started' },
      { userId: 'user_2c5e8', store: 'App Store', product: 'Starter', purchased: '2026-06-24', expires: '2026-07-24', revenue: '$4.99', type: 'Renewal' },
    ]
  },

  async getChartData(): Promise<MonthRow[]> {
    await delay()
    return [
      { month: 'Apr 2025', revenue: 8900, mrr: 2900, arr: 34800, nonSub: 420, trials: 980, conv: 28.4 },
      { month: 'May 2025', revenue: 9350, mrr: 3050, arr: 36600, nonSub: 445, trials: 1020, conv: 29.1 },
      { month: 'Jun 2025', revenue: 10200, mrr: 3400, arr: 40800, nonSub: 480, trials: 1100, conv: 30.5 },
      { month: 'Jul 2025', revenue: 9720, mrr: 3250, arr: 39000, nonSub: 465, trials: 1080, conv: 29.8 },
      { month: 'Aug 2025', revenue: 10500, mrr: 3550, arr: 42600, nonSub: 500, trials: 1150, conv: 31.0 },
      { month: 'Sep 2025', revenue: 11800, mrr: 3900, arr: 46800, nonSub: 550, trials: 1220, conv: 32.8 },
      { month: 'Oct 2025', revenue: 11450, mrr: 3820, arr: 45840, nonSub: 535, trials: 1190, conv: 32.4 },
      { month: 'Nov 2025', revenue: 12100, mrr: 4050, arr: 48600, nonSub: 580, trials: 1240, conv: 33.1 },
      { month: 'Dec 2025', revenue: 12500, mrr: 4150, arr: 49800, nonSub: 600, trials: 1260, conv: 34.1 },
      { month: 'Jan 2026', revenue: 11950, mrr: 3980, arr: 47760, nonSub: 575, trials: 1210, conv: 33.5 },
      { month: 'Feb 2026', revenue: 11380, mrr: 3850, arr: 46200, nonSub: 555, trials: 1170, conv: 32.9 },
      { month: 'Mar 2026', revenue: 12750, mrr: 4250, arr: 51000, nonSub: 620, trials: 1230, conv: 34.5 },
      { month: 'Apr 2026', revenue: 12847, mrr: 4293, arr: 51516, nonSub: 635, trials: 1234, conv: 34.2 },
      { month: 'May 2026', revenue: 13480, mrr: 4450, arr: 53400, nonSub: 660, trials: 1250, conv: 35.2 },
      { month: 'Jun 2026', revenue: 13120, mrr: 4380, arr: 52560, nonSub: 645, trials: 1210, conv: 34.8 },
    ]
  },

  async getApiKeys(): Promise<ApiKey[]> {
    await delay()
    return [
      { label: 'Standard API Key', key: 'sk_live_xxxxxxxxxxxxxxxxxxxx', created: 'Jun 15, 2026', status: 'Active' },
      { label: 'Secret API Key', key: 'sk_secret_xxxxxxxxxxxxxxxxxxx', created: 'Jun 15, 2026', status: 'Active' },
      { label: 'Webhook Signing Secret', key: 'whsec_xxxxxxxxxxxxxxxxxxxxx', created: 'Jun 20, 2026', status: 'Active' },
    ]
  },

  async getBenchmarkChart(): Promise<BenchmarkChartPoint[]> {
    await delay()
    return [
      { name: 'Trial Conv.', yourApp: 34.2, industry: 28.5 },
      { name: 'D1 Retention', yourApp: 42.1, industry: 38.0 },
      { name: 'D7 Retention', yourApp: 22.5, industry: 18.0 },
      { name: 'D30 Retention', yourApp: 12.3, industry: 9.5 },
      { name: 'Pch. to Sub', yourApp: 68.4, industry: 61.2 },
    ]
  },

  async getBenchmarkRows(): Promise<BenchmarkRow[]> {
    await delay()
    return [
      { metric: 'Trial Conversion', yourApp: '34.2%', industry: '28.5%', percentile: 'Top 25%', comparison: 'up', comparisonValue: '+5.7%' },
      { metric: 'Day 1 Retention', yourApp: '42.1%', industry: '38.0%', percentile: 'Top 30%', comparison: 'up', comparisonValue: '+4.1%' },
      { metric: 'Day 7 Retention', yourApp: '22.5%', industry: '18.0%', percentile: 'Top 20%', comparison: 'up', comparisonValue: '+4.5%' },
      { metric: 'Day 30 Retention', yourApp: '12.3%', industry: '9.5%', percentile: 'Top 15%', comparison: 'up', comparisonValue: '+2.8%' },
      { metric: 'Purchase to Subscription', yourApp: '68.4%', industry: '61.2%', percentile: 'Top 30%', comparison: 'up', comparisonValue: '+7.2%' },
      { metric: 'Monthly Churn Rate', yourApp: '5.8%', industry: '7.2%', percentile: 'Top 20%', comparison: 'down', comparisonValue: '-1.4%' },
    ]
  },

  async getCustomerLists(): Promise<CustomerListType[]> {
    await delay()
    return [
      { id: 'active', label: 'Active subscription', count: 2847 },
      { id: 'sandbox', label: 'Sandbox', count: 156 },
      { id: 'non-subscription', label: 'Non-subscription', count: 892 },
      { id: 'expired', label: 'Expired', count: 4231 },
    ]
  },

  async getSubscribers(): Promise<Subscriber[]> {
    await delay()
    return [
      { email: 'user@example.com', status: 'Active', product: 'Premium Monthly', revenue: '$9.99', lastSeen: '2 min ago', since: 'Mar 2026' },
      { email: 'john@example.com', status: 'Active', product: 'Pro Annual', revenue: '$89.99', lastSeen: '15 min ago', since: 'Jan 2026' },
      { email: 'sarah@example.com', status: 'Active', product: 'Basic Monthly', revenue: '$4.99', lastSeen: '1 hour ago', since: 'Apr 2026' },
      { email: 'mike@example.com', status: 'Trial', product: 'Pro Annual', revenue: '$0.00', lastSeen: '3 hours ago', since: 'Jun 2026' },
      { email: 'emma@example.com', status: 'Active', product: 'Premium Monthly', revenue: '$9.99', lastSeen: '5 hours ago', since: 'Feb 2026' },
      { email: 'alex@example.com', status: 'Expired', product: 'Basic Monthly', revenue: '$4.99', lastSeen: '1 day ago', since: 'May 2025' },
      { email: 'lisa@example.com', status: 'Active', product: 'Premium Monthly', revenue: '$9.99', lastSeen: '2 days ago', since: 'Mar 2026' },
      { email: 'tunde@example.com', status: 'Active', product: 'Pro Annual', revenue: '$89.99', lastSeen: '3 days ago', since: 'Dec 2025' },
    ]
  },

  async getProducts(): Promise<Product[]> {
    await delay()
    return [
      { name: 'Premium Monthly', id: 'premium_monthly', price: '$9.99/mo', status: 'Active', type: 'Auto-renewable', subscribers: 847, mrr: '$8,461' },
      { name: 'Pro Annual', id: 'pro_annual', price: '$89.99/yr', status: 'Active', type: 'Auto-renewable', subscribers: 1234, mrr: '$12,340' },
      { name: 'Basic Monthly', id: 'basic_monthly', price: '$4.99/mo', status: 'Active', type: 'Auto-renewable', subscribers: 592, mrr: '$2,954' },
      { name: 'Premium Weekly', id: 'premium_weekly', price: '$2.99/wk', status: 'Inactive', type: 'Auto-renewable', subscribers: 0, mrr: '$0' },
      { name: 'Lifetime Access', id: 'lifetime_access', price: '$149.99', status: 'Active', type: 'Non-consumable', subscribers: 174, mrr: '-' },
      { name: 'Consumable Coins', id: 'consumable_coins', price: '$0.99', status: 'Active', type: 'Consumable', subscribers: 2401, mrr: '-' },
    ]
  },

  async getOfferings(): Promise<OfferingPackage[]> {
    await delay()
    return [
      { offering: 'Standard Offering', id: 'standard_offering', status: 'Active', packageName: 'Premium Monthly', price: '$9.99/mo' },
      { offering: 'Standard Offering', id: 'standard_offering', status: 'Active', packageName: 'Pro Annual', price: '$89.99/yr' },
      { offering: 'Standard Offering', id: 'standard_offering', status: 'Active', packageName: 'Basic Monthly', price: '$4.99/mo' },
      { offering: 'Promotional Offering', id: 'promotional_offering', status: 'Active', packageName: 'Premium Monthly Trial', price: '$0.00/mo' },
      { offering: 'Promotional Offering', id: 'promotional_offering', status: 'Active', packageName: 'Pro Annual Trial', price: '$0.00/yr' },
      { offering: 'Legacy Offering', id: 'legacy_offering', status: 'Inactive', packageName: 'Basic Monthly', price: '$4.99/mo' },
      { offering: 'Enterprise Offering', id: 'enterprise_offering', status: 'Active', packageName: 'Premium', price: '$19.99/mo' },
      { offering: 'Enterprise Offering', id: 'enterprise_offering', status: 'Active', packageName: 'Pro', price: '$149.99/yr' },
      { offering: 'Enterprise Offering', id: 'enterprise_offering', status: 'Active', packageName: 'Basic', price: '$9.99/mo' },
      { offering: 'Enterprise Offering', id: 'enterprise_offering', status: 'Active', packageName: 'Enterprise', price: '$499.99/yr' },
    ]
  },

  async getWebConfig(): Promise<WebConfig> {
    await delay()
    return {
      appUrl: 'https://app.numba.africa',
      redirectUrls: 'https://app.numba.africa/callback',
      allowedOrigins: 'https://app.numba.africa',
      features: [
        { label: 'Customer Center Web', enabled: true },
        { label: 'In-App Purchase Web', enabled: true },
        { label: 'Subscription Management', enabled: true },
        { label: 'Receipt Validation', enabled: false },
      ],
      webhookUrl: 'https://api.numba.africa/webhooks',
      webhookEvents: [
        { name: 'subscription.created' },
        { name: 'subscription.updated' },
        { name: 'subscription.expired' },
        { name: 'purchase.made' },
        { name: 'trial.converted' },
      ],
    }
  },

  async getProjectSettings(): Promise<ProjectSettings> {
    await delay()
    return {
      name: 'Numba Dashboard',
      id: '7c8b299d',
      timezone: 'West Africa Time (UTC+1)',
      appIcon: 'N',
      appName: 'Numba',
      emailNotifications: true,
      webhookUrl: 'https://api.numba.africa/webhooks',
      slackConnected: true,
    }
  },

  async getCustomerCenterOptions(): Promise<{ active: string[]; inactive: string[] }> {
    await delay()
    return {
      active: ['Missing Purchase', 'Change Plans', 'Cancel', 'Refund Request'],
      inactive: ['Missing Purchase'],
    }
  },

  async getApps(): Promise<App[]> {
    await delay()
    return appsData
  },

  async updatePlan(appId: string, collectId: string, planId: string, updates: Partial<Plan>): Promise<Plan> {
    await delay()
    const app = appsData.find((a) => a.id === appId)
    if (!app) throw new Error('App not found')
    const collect = app.collects.find((c) => c.id === collectId)
    if (!collect) throw new Error('Collect not found')
    const plan = collect.plans.find((p) => p.id === planId)
    if (!plan) throw new Error('Plan not found')
    Object.assign(plan, updates)
    return plan
  },

  async createPlan(appId: string, collectId: string, plan: { name: string; price: string; duration: string; status: string }): Promise<Plan> {
    await delay()
    const app = appsData.find((a) => a.id === appId)
    if (!app) throw new Error('App not found')
    const collect = app.collects.find((c) => c.id === collectId)
    if (!collect) throw new Error('Collect not found')
    const id = plan.name.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '')
    const newPlan: Plan = { ...plan, id, privilegeIds: [] }
    collect.plans.push(newPlan)
    return newPlan
  },

  async getPrivileges(): Promise<Privilege[]> {
    await delay()
    return privilegesData
  },

  async deletePlan(appId: string, collectId: string, planId: string): Promise<void> {
    await delay()
    const app = appsData.find((a) => a.id === appId)
    if (!app) throw new Error('App not found')
    const collect = app.collects.find((c) => c.id === collectId)
    if (!collect) throw new Error('Collect not found')
    collect.plans = collect.plans.filter((p) => p.id !== planId)
  },

  async updatePrivilege(privilegeId: string, updates: Partial<Privilege>): Promise<Privilege> {
    await delay()
    const priv = privilegesData.find((p) => p.id === privilegeId)
    if (!priv) throw new Error('Privilege not found')
    Object.assign(priv, updates)
    return priv
  },

  async deletePrivilege(privilegeId: string): Promise<void> {
    await delay()
    privilegesData = privilegesData.filter((p) => p.id !== privilegeId)
    for (const app of appsData) {
      for (const collect of app.collects) {
        for (const plan of collect.plans) {
          plan.privilegeIds = plan.privilegeIds.filter((id) => id !== privilegeId)
        }
      }
    }
  },
}

let privilegesData: Privilege[] = [
  { id: 'no_ads', name: 'No Ads', description: 'Remove all advertisements from the app experience' },
  { id: 'unlock_bunny', name: 'Unlock Bunny Exterior', description: 'Unlock the exclusive bunny exterior/skin' },
  { id: 'unlimited_access', name: 'Unlimited Access', description: 'Access all premium features and content' },
  { id: 'priority_support', name: 'Priority Support', description: '24/7 priority customer support' },
  { id: 'advanced_analytics', name: 'Advanced Analytics', description: 'Detailed analytics and reports' },
  { id: 'team_collab', name: 'Team Collaboration', description: 'Collaborate with your team members' },
  { id: 'api_access', name: 'API Access', description: 'Full API access for integrations' },
  { id: 'core_features', name: 'Core Features', description: 'Access to all core features' },
  { id: 'offline_mode', name: 'Offline Mode', description: 'Use the app without internet connection' },
  { id: 'custom_branding', name: 'Custom Branding', description: 'White-label with your own branding' },
]
