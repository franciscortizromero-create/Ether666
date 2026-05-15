// ============================================================
//  ETHER666 ENTERPRISE — SHARED TYPE DEFINITIONS
// ============================================================

// ── Common ──────────────────────────────────────────────────
export type Status = 'active' | 'inactive' | 'pending' | 'suspended' | 'prospect';
export type Priority = 'low' | 'medium' | 'high' | 'critical';
export type TrendDirection = 'up' | 'down' | 'neutral';
export type Currency = 'MXN' | 'USD' | 'EUR';

// ── Company ─────────────────────────────────────────────────
export interface Company {
  id: string;
  name: string;
  legalName: string;
  rfc?: string;               // Mexican Tax ID
  industry: string;
  sector: string;
  country: string;
  city: string;
  state?: string;
  postalCode?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  employeeCount: number;
  annualRevenue: number;
  currency: Currency;
  founded?: number;
  description?: string;
  logo?: string;
  linkedIn?: string;
  ticker?: string;
  status: Status;
  tier: 'enterprise' | 'mid-market' | 'smb' | 'startup';
  createdAt: string;
  updatedAt: string;
  owner: string;
  tags: string[];
}

// ── User ────────────────────────────────────────────────────
export type UserRole =
  | 'admin'
  | 'sales_manager'
  | 'sales_rep'
  | 'marketing_manager'
  | 'finance_manager'
  | 'operations'
  | 'hr_manager'
  | 'viewer';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone?: string;
  mobile?: string;
  role: UserRole;
  department: string;
  title: string;
  managerId?: string;
  avatarInitials: string;
  avatarColor: string;
  status: 'active' | 'inactive' | 'on_leave';
  lastLogin?: string;
  createdAt: string;
  timezone?: string;
  language?: string;
  quota?: number;
  quotaCurrency?: Currency;
}

// ── Account ─────────────────────────────────────────────────
export interface Account {
  id: string;
  name: string;
  industry: string;
  country: string;
  city?: string;
  revenue: number;
  currency: Currency;
  employees: number;
  status: Status;
  contacts: number;
  opportunities: number;
  website?: string;
  phone?: string;
  email?: string;
  address?: string;
  owner: string;
  ownerId: string;
  createdAt: string;
  lastActivity: string;
  logo?: string;
  tags: string[];
  healthScore: number;
  tier: 'enterprise' | 'mid-market' | 'smb' | 'startup';
  rfc?: string;
  description?: string;
  annualContractValue?: number;
  lifetimeValue?: number;
  segment?: string;
}

// ── Contact ─────────────────────────────────────────────────
export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  title: string;
  accountId: string;
  accountName: string;
  email: string;
  phone: string;
  mobile?: string;
  department?: string;
  status: Status;
  lastActivity: string;
  createdAt: string;
  owner: string;
  ownerId: string;
  avatarInitials: string;
  avatarColor: string;
  linkedIn?: string;
  notes?: string;
  birthday?: string;
  preferredLanguage?: 'es' | 'en' | 'fr' | 'pt';
  doNotContact?: boolean;
  leadSource?: string;
}

// ── Opportunity ─────────────────────────────────────────────
export type OpportunityStage =
  | 'Prospecting'
  | 'Qualification'
  | 'Proposal'
  | 'Negotiation'
  | 'Closed Won'
  | 'Closed Lost';

export interface Opportunity {
  id: string;
  name: string;
  accountId: string;
  accountName: string;
  contactId?: string;
  contactName?: string;
  stage: OpportunityStage;
  amount: number;
  currency: Currency;
  closeDate: string;
  probability: number;
  owner: string;
  ownerId: string;
  ownerInitials: string;
  ownerColor: string;
  createdAt: string;
  lastActivity: string;
  priority: Priority;
  description?: string;
  competitors?: string[];
  nextStep?: string;
  forecastCategory: 'Pipeline' | 'Best Case' | 'Commit' | 'Closed';
  campaignId?: string;
  leadSource?: string;
  type?: 'New Business' | 'Renewal' | 'Expansion' | 'Upsell';
  expectedRevenue?: number;
}

// ── Sales Order ──────────────────────────────────────────────
export type OrderStatus =
  | 'draft'
  | 'pending'
  | 'confirmed'
  | 'in_production'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'returned';

export interface SalesOrderLine {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  totalPrice: number;
  currency: Currency;
  notes?: string;
}

export interface SalesOrder {
  id: string;
  orderNumber: string;
  customer: string;
  customerId: string;
  contactName?: string;
  date: string;
  deliveryDate: string;
  amount: number;
  subtotal: number;
  taxAmount: number;
  currency: Currency;
  status: OrderStatus;
  items: number;
  lines?: SalesOrderLine[];
  paymentStatus: 'paid' | 'partial' | 'unpaid' | 'overdue';
  paymentTerms?: string;
  owner: string;
  ownerId: string;
  channel: 'Direct' | 'Partner' | 'Online' | 'Distributor';
  shippingAddress?: string;
  notes?: string;
  opportunityId?: string;
  quoteId?: string;
}

// ── Quote ────────────────────────────────────────────────────
export type QuoteStatus =
  | 'draft'
  | 'pending_approval'
  | 'approved'
  | 'sent'
  | 'accepted'
  | 'rejected'
  | 'expired';

export interface QuoteLineItem {
  id: string;
  quoteId: string;
  productId: string;
  productName: string;
  sku: string;
  description?: string;
  quantity: number;
  listPrice: number;
  unitPrice: number;
  discount: number;
  discountAmount: number;
  totalPrice: number;
  currency: Currency;
  configOptions?: Record<string, string>;
  notes?: string;
}

export interface Quote {
  id: string;
  quoteNumber: string;
  name: string;
  opportunityId?: string;
  opportunityName?: string;
  accountId: string;
  accountName: string;
  contactId?: string;
  contactName?: string;
  status: QuoteStatus;
  validUntil: string;
  createdAt: string;
  updatedAt: string;
  subtotal: number;
  discountTotal: number;
  taxAmount: number;
  totalAmount: number;
  currency: Currency;
  lineItems: QuoteLineItem[];
  owner: string;
  ownerId: string;
  approvedBy?: string;
  approvedAt?: string;
  sentAt?: string;
  acceptedAt?: string;
  notes?: string;
  terms?: string;
  deliveryDays?: number;
  paymentTerms?: string;
  version: number;
}

// ── Product ──────────────────────────────────────────────────
export type ProductCategory =
  | 'Software'
  | 'Hardware'
  | 'Services'
  | 'Support'
  | 'Consulting'
  | 'Training'
  | 'License'
  | 'Subscription'
  | 'Integration'
  | 'Infrastructure';

export interface PriceTier {
  minQty: number;
  maxQty: number | null;
  unitPrice: number;
  currency: Currency;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  description: string;
  category: ProductCategory;
  subcategory?: string;
  listPrice: number;
  cost?: number;
  currency: Currency;
  unit: 'unit' | 'license' | 'month' | 'year' | 'hour' | 'GB' | 'user';
  status: 'active' | 'inactive' | 'discontinued' | 'coming_soon';
  isConfigurable: boolean;
  isBundled: boolean;
  taxable: boolean;
  taxCode?: string;
  priceTiers?: PriceTier[];
  stockQuantity?: number;
  leadTimeDays?: number;
  weight?: number;
  dimensions?: { length: number; width: number; height: number };
  imageUrl?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  vendorId?: string;
  vendorName?: string;
  margin?: number;
}

// ── Product Rule ─────────────────────────────────────────────
export type RuleType =
  | 'requires'
  | 'excludes'
  | 'recommends'
  | 'min_qty'
  | 'max_qty'
  | 'bundle';

export interface ProductRule {
  id: string;
  name: string;
  type: RuleType;
  sourceProductId: string;
  sourceProductName: string;
  targetProductId?: string;
  targetProductName?: string;
  condition?: string;
  minQuantity?: number;
  maxQuantity?: number;
  isActive: boolean;
  message?: string;
  errorLevel: 'info' | 'warning' | 'error';
  createdAt: string;
}

// ── Pricing Rule ─────────────────────────────────────────────
export type PricingRuleType =
  | 'volume_discount'
  | 'customer_discount'
  | 'promotional'
  | 'contract'
  | 'bundle_discount';

export interface PricingRule {
  id: string;
  name: string;
  type: PricingRuleType;
  description: string;
  discountType: 'percentage' | 'fixed_amount';
  discountValue: number;
  currency?: Currency;
  minAmount?: number;
  maxDiscount?: number;
  applicableProducts?: string[];
  applicableCategories?: string[];
  applicableAccounts?: string[];
  startDate: string;
  endDate?: string;
  isActive: boolean;
  priority: number;
  usageCount: number;
  createdAt: string;
  createdBy: string;
}

// ── Campaign ─────────────────────────────────────────────────
export type CampaignType =
  | 'email'
  | 'social'
  | 'webinar'
  | 'event'
  | 'content'
  | 'paid_search'
  | 'display'
  | 'outbound'
  | 'referral';

export type CampaignStatus = 'draft' | 'scheduled' | 'active' | 'paused' | 'completed' | 'cancelled';

export interface Campaign {
  id: string;
  name: string;
  type: CampaignType;
  status: CampaignStatus;
  description?: string;
  startDate: string;
  endDate?: string;
  budget: number;
  budgetSpent: number;
  currency: Currency;
  targetAudience?: string;
  targetLeads: number;
  actualLeads: number;
  openRate?: number;
  clickRate?: number;
  conversionRate?: number;
  revenueInfluenced?: number;
  impressions?: number;
  clicks?: number;
  owner: string;
  ownerId: string;
  channel?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// ── Lead ─────────────────────────────────────────────────────
export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'nurturing'
  | 'converted'
  | 'disqualified'
  | 'lost';

export type LeadSource =
  | 'Website'
  | 'Referral'
  | 'LinkedIn'
  | 'Event'
  | 'Cold Call'
  | 'Email Campaign'
  | 'Webinar'
  | 'Partner'
  | 'Inbound'
  | 'Trade Show'
  | 'Organic Search'
  | 'Paid Search';

export interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone?: string;
  company: string;
  title?: string;
  industry?: string;
  country?: string;
  city?: string;
  status: LeadStatus;
  source: LeadSource;
  score: number;
  rating: 'Hot' | 'Warm' | 'Cold';
  campaignId?: string;
  campaignName?: string;
  owner: string;
  ownerId: string;
  convertedAt?: string;
  convertedAccountId?: string;
  convertedOpportunityId?: string;
  estimatedRevenue?: number;
  currency?: Currency;
  notes?: string;
  lastActivity: string;
  createdAt: string;
  avatarInitials: string;
  avatarColor: string;
  interests?: string[];
}

// ── Invoice ──────────────────────────────────────────────────
export type InvoiceStatus =
  | 'draft'
  | 'sent'
  | 'partially_paid'
  | 'paid'
  | 'overdue'
  | 'cancelled'
  | 'credited';

export interface InvoiceLine {
  id: string;
  invoiceId: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  subtotal: number;
  taxAmount: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  accountId: string;
  accountName: string;
  contactName?: string;
  orderId?: string;
  orderNumber?: string;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  paidDate?: string;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  paidAmount: number;
  currency: Currency;
  lines?: InvoiceLine[];
  paymentTerms: string;
  notes?: string;
  bankAccount?: string;
  cfdiUse?: string;    // Mexican CFDI usage code
  paymentMethod?: string;
  cfdiStamp?: string;
  owner: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  daysPastDue?: number;
}

// ── Employee ─────────────────────────────────────────────────
export type EmploymentType = 'full_time' | 'part_time' | 'contractor' | 'intern' | 'temporary';
export type EmployeeStatus = 'active' | 'on_leave' | 'terminated' | 'pending_start';

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone?: string;
  title: string;
  department: string;
  managerId?: string;
  managerName?: string;
  employmentType: EmploymentType;
  status: EmployeeStatus;
  startDate: string;
  endDate?: string;
  salary: number;
  salaryType: 'annual' | 'monthly' | 'hourly';
  currency: Currency;
  location: string;
  city: string;
  country: string;
  skills: string[];
  certifications?: string[];
  avatarInitials: string;
  avatarColor: string;
  vacationDays?: number;
  sickDays?: number;
  performanceScore?: number;
  lastReviewDate?: string;
  nextReviewDate?: string;
  costCenter?: string;
  employeeNumber?: string;
  rfc?: string;
  imss?: string;
}

// ── Project ──────────────────────────────────────────────────
export type ProjectStatus = 'planning' | 'active' | 'on_hold' | 'completed' | 'cancelled';
export type ProjectType = 'implementation' | 'consulting' | 'development' | 'migration' | 'support' | 'training';

export interface Project {
  id: string;
  name: string;
  code: string;
  description?: string;
  type: ProjectType;
  status: ProjectStatus;
  priority: Priority;
  accountId?: string;
  accountName?: string;
  managerId: string;
  managerName: string;
  teamMemberIds: string[];
  startDate: string;
  endDate: string;
  actualEndDate?: string;
  budget: number;
  budgetSpent: number;
  currency: Currency;
  progressPct: number;
  tasksTotal: number;
  tasksCompleted: number;
  milestones?: Milestone[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
  health: 'green' | 'yellow' | 'red';
  clientBillable: boolean;
}

export interface Milestone {
  id: string;
  projectId: string;
  name: string;
  dueDate: string;
  completedDate?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'at_risk';
}

// ── Task ─────────────────────────────────────────────────────
export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'completed' | 'blocked' | 'cancelled';
export type TaskType = 'task' | 'bug' | 'feature' | 'meeting' | 'call' | 'email' | 'follow_up';

export interface Task {
  id: string;
  title: string;
  description?: string;
  type: TaskType;
  status: TaskStatus;
  priority: Priority;
  assigneeId: string;
  assigneeName: string;
  assigneeInitials: string;
  assigneeColor: string;
  reporterId?: string;
  reporterName?: string;
  projectId?: string;
  projectName?: string;
  accountId?: string;
  accountName?: string;
  opportunityId?: string;
  dueDate?: string;
  completedAt?: string;
  estimatedHours?: number;
  actualHours?: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  relatedTo?: string;
  module?: string;
}

// ── Inventory ─────────────────────────────────────────────────
export type InventoryStatus = 'in_stock' | 'low_stock' | 'out_of_stock' | 'discontinued' | 'on_order';

export interface InventoryItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  warehouseId: string;
  warehouseName: string;
  location?: string;
  quantityOnHand: number;
  quantityReserved: number;
  quantityAvailable: number;
  quantityOnOrder: number;
  reorderPoint: number;
  reorderQuantity: number;
  unitCost: number;
  totalValue: number;
  currency: Currency;
  status: InventoryStatus;
  lastCountDate?: string;
  lastReceived?: string;
  expiryDate?: string;
  batchNumber?: string;
  serialNumbers?: string[];
  category: ProductCategory;
  updatedAt: string;
}

// ── Warehouse ─────────────────────────────────────────────────
export interface Warehouse {
  id: string;
  name: string;
  code: string;
  type: 'main' | 'distribution' | 'returns' | 'virtual';
  address: string;
  city: string;
  state?: string;
  country: string;
  postalCode?: string;
  phone?: string;
  managerId?: string;
  managerName?: string;
  capacity?: number;
  usedCapacity?: number;
  isActive: boolean;
  createdAt: string;
}

// ── AI Insight ───────────────────────────────────────────────
export type AIInsightCategory =
  | 'revenue'
  | 'risk'
  | 'opportunity'
  | 'efficiency'
  | 'forecast'
  | 'churn'
  | 'pricing'
  | 'pipeline';

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  category: AIInsightCategory;
  type: 'recommendation' | 'alert' | 'prediction' | 'automation';
  priority: Priority;
  impact?: string;
  impactAmount?: number;
  impactCurrency?: Currency;
  action?: string;
  actionUrl?: string;
  confidence?: number;
  relatedModule?: string;
  relatedEntityId?: string;
  relatedEntityName?: string;
  isRead: boolean;
  isDismissed: boolean;
  createdAt: string;
  expiresAt?: string;
}

// ── Notification ──────────────────────────────────────────────
export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
  actionLabel?: string;
  module?: string;
  relatedEntityId?: string;
  relatedEntityName?: string;
}

// ── Sales Pipeline (Spanish naming for Sales module) ──────────
export type SalesPipelineStage =
  | 'Prospección'
  | 'Calificación'
  | 'Propuesta'
  | 'Negociación'
  | 'Cerrado Ganado'
  | 'Cerrado Perdido';

export interface SalesDeal {
  id: string;
  company: string;
  contactName: string;
  amount: number;
  currency: Currency;
  closeDate: string;
  probability: number;
  stage: SalesPipelineStage;
  owner: string;
  ownerInitials: string;
  ownerColor: string;
  priority: Priority;
  daysInStage: number;
  tags?: string[];
}

// ── KPI & Charts ─────────────────────────────────────────────
export interface KPIData {
  label: string;
  value: string | number;
  change: number;
  trend: TrendDirection;
  icon?: string;
  color?: string;
  prefix?: string;
  suffix?: string;
  sparkline?: number[];
  subtitle?: string;
}

export interface RevenueDataPoint {
  month: string;
  actual: number;
  target: number;
  lastYear: number;
}

export interface PipelineStageMetric {
  stage: string;
  count: number;
  value: number;
  avgDays: number;
  conversionRate: number;
}

export interface ForecastEntry {
  month: string;
  quota: number;
  pipeline: number;
  commit: number;
  actual: number;
  achievementPct: number;
}

// ── Module Health ─────────────────────────────────────────────
export type ModuleHealthStatus = 'healthy' | 'warning' | 'critical' | 'offline';

export interface ModuleHealth {
  id: string;
  name: string;
  status: ModuleHealthStatus;
  metric: string;
  metricLabel: string;
  lastUpdated: string;
  icon: string;
  color: string;
}

// ── Activity Feed ─────────────────────────────────────────────
export type ActivityType =
  | 'deal_won'
  | 'deal_lost'
  | 'new_account'
  | 'meeting'
  | 'call'
  | 'email'
  | 'quote'
  | 'order'
  | 'invoice'
  | 'task'
  | 'note'
  | 'lead_created'
  | 'campaign_launched'
  | 'employee_hired';

export interface ActivityEvent {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  user: string;
  userInitials: string;
  userColor: string;
  timestamp: string;
  relatedTo?: string;
  module: string;
  amount?: number;
  currency?: Currency;
}

// ── Dashboard Metric ─────────────────────────────────────────
export interface DashboardMetric {
  id: string;
  label: string;
  value: number;
  previousValue?: number;
  change?: number;
  changePct?: number;
  trend: TrendDirection;
  format: 'currency' | 'number' | 'percentage' | 'days';
  currency?: Currency;
  prefix?: string;
  suffix?: string;
  color?: string;
}
