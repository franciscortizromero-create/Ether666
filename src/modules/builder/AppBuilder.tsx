// ============================================================
//  ETHER666 — App Composer / Visual Builder
//  For implementers to configure the system per client
//  without touching source code.
//  Tabs: Form Builder | View Designer | Workflow Builder |
//        Dashboard Builder | Module Config | Permissions
// ============================================================
import { useState, useCallback } from 'react'
import {
  Wrench, Plus, Trash2, ChevronUp, ChevronDown, ToggleLeft, ToggleRight,
  GripVertical, Eye, EyeOff, Save, RefreshCw, Copy, AlertTriangle,
  CheckCircle2, Play, Pause, Settings2, LayoutDashboard, Table2,
  Workflow, Shield, Package, Sliders, Type, Hash, Calendar,
  ToggleLeft as Bool, List, Link, ChevronRight, X, Check, Info,
  BarChart3, TrendingUp, PieChart, Activity, Users, DollarSign,
  FileText, Zap, Bell, Mail, UserCheck, ArrowRight, Star, Database,
} from 'lucide-react'
import { Badge, Button, Tabs, FormField, Select } from '@/components/ui'

// ─────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────
type FieldType = 'text' | 'number' | 'date' | 'boolean' | 'select' | 'relation' | 'email' | 'phone' | 'currency' | 'textarea'
type Permission = 'create' | 'read' | 'update' | 'delete'

interface CustomField {
  id: string
  label: string
  apiName: string
  type: FieldType
  required: boolean
  options?: string[]   // for select type
  relatedEntity?: string
  description?: string
  defaultValue?: string
  system?: boolean
}

interface EntityConfig {
  id: string
  label: string
  icon: string
  fields: CustomField[]
}

interface ColumnConfig {
  key: string
  label: string
  visible: boolean
  sortable: boolean
  width?: string
}

interface ViewConfig {
  moduleId: string
  moduleLabel: string
  columns: ColumnConfig[]
  defaultSort: string
  defaultSortDir: 'asc' | 'desc'
  pageSize: number
}

type TriggerEvent = 'created' | 'updated' | 'deleted' | 'field_changed' | 'date_reached' | 'stage_changed'
type ActionType = 'notify' | 'assign' | 'change_field' | 'send_email' | 'create_task' | 'webhook'
type Operator = 'equals' | 'not_equals' | 'contains' | 'greater_than' | 'less_than' | 'is_empty' | 'is_not_empty'

interface WorkflowCondition {
  id: string
  field: string
  operator: Operator
  value: string
}

interface WorkflowAction {
  id: string
  type: ActionType
  config: Record<string, string>
}

interface WorkflowRule {
  id: string
  name: string
  entity: string
  trigger: TriggerEvent
  conditions: WorkflowCondition[]
  actions: WorkflowAction[]
  active: boolean
  runCount: number
  lastRun?: string
}

type WidgetType = 'kpi' | 'area_chart' | 'bar_chart' | 'pie_chart' | 'table' | 'activity_feed' | 'pipeline'

interface DashboardWidget {
  id: string
  type: WidgetType
  title: string
  module: string
  metric?: string
  size: 'sm' | 'md' | 'lg' | 'xl'
  active: boolean
}

interface ModuleConfig {
  id: string
  label: string
  customLabel: string
  path: string
  active: boolean
  order: number
  badge?: string
}

type Role = 'admin' | 'manager' | 'sales_rep' | 'finance' | 'hr' | 'readonly'
type ModuleId = 'crm' | 'sales' | 'cpq' | 'marketing' | 'finance' | 'inventory' | 'hr' | 'projects' | 'ai' | 'settings' | 'builder'

interface RolePermissions {
  role: Role
  label: string
  permissions: Record<ModuleId, Record<Permission, boolean>>
}

// ─────────────────────────────────────────────────────────────
// Initial State
// ─────────────────────────────────────────────────────────────
const FIELD_TYPE_LABELS: Record<FieldType, string> = {
  text: 'Texto', number: 'Número', date: 'Fecha', boolean: 'Sí/No',
  select: 'Lista desplegable', relation: 'Relación', email: 'Email',
  phone: 'Teléfono', currency: 'Moneda', textarea: 'Área de texto',
}

const FIELD_TYPE_ICONS: Record<FieldType, typeof Type> = {
  text: Type, number: Hash, date: Calendar, boolean: Bool,
  select: List, relation: Link, email: Mail, phone: Bell,
  currency: DollarSign, textarea: FileText,
}

const INITIAL_ENTITIES: EntityConfig[] = [
  {
    id: 'account', label: 'Cuentas', icon: '🏢', fields: [
      { id: 'f1', label: 'Nombre', apiName: 'name', type: 'text', required: true, system: true },
      { id: 'f2', label: 'Industria', apiName: 'industry', type: 'select', required: true, system: true, options: ['Tecnología', 'Manufactura', 'Retail', 'Salud', 'Finanzas'] },
      { id: 'f3', label: 'País', apiName: 'country', type: 'text', required: true, system: true },
      { id: 'f4', label: 'Ingresos', apiName: 'revenue', type: 'currency', required: false, system: true },
      { id: 'f5', label: 'Empleados', apiName: 'employees', type: 'number', required: false, system: true },
      { id: 'f6', label: 'Sitio web', apiName: 'website', type: 'text', required: false, system: true },
      { id: 'f7', label: 'RFC', apiName: 'rfc', type: 'text', required: false, system: true, description: 'RFC para facturación CFDI' },
    ],
  },
  {
    id: 'contact', label: 'Contactos', icon: '👤', fields: [
      { id: 'f1', label: 'Nombre', apiName: 'firstName', type: 'text', required: true, system: true },
      { id: 'f2', label: 'Apellido', apiName: 'lastName', type: 'text', required: true, system: true },
      { id: 'f3', label: 'Título', apiName: 'title', type: 'text', required: false, system: true },
      { id: 'f4', label: 'Email', apiName: 'email', type: 'email', required: true, system: true },
      { id: 'f5', label: 'Teléfono', apiName: 'phone', type: 'phone', required: false, system: true },
      { id: 'f6', label: 'Departamento', apiName: 'department', type: 'text', required: false, system: true },
    ],
  },
  {
    id: 'opportunity', label: 'Oportunidades', icon: '🎯', fields: [
      { id: 'f1', label: 'Nombre', apiName: 'name', type: 'text', required: true, system: true },
      { id: 'f2', label: 'Cuenta', apiName: 'accountId', type: 'relation', required: true, system: true, relatedEntity: 'account' },
      { id: 'f3', label: 'Monto', apiName: 'amount', type: 'currency', required: true, system: true },
      { id: 'f4', label: 'Etapa', apiName: 'stage', type: 'select', required: true, system: true, options: ['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'] },
      { id: 'f5', label: 'Fecha cierre', apiName: 'closeDate', type: 'date', required: true, system: true },
      { id: 'f6', label: 'Probabilidad %', apiName: 'probability', type: 'number', required: false, system: true },
    ],
  },
  {
    id: 'lead', label: 'Leads', icon: '📋', fields: [
      { id: 'f1', label: 'Nombre', apiName: 'firstName', type: 'text', required: true, system: true },
      { id: 'f2', label: 'Email', apiName: 'email', type: 'email', required: true, system: true },
      { id: 'f3', label: 'Empresa', apiName: 'company', type: 'text', required: false, system: true },
      { id: 'f4', label: 'Score', apiName: 'score', type: 'number', required: false, system: true },
      { id: 'f5', label: 'Fuente', apiName: 'source', type: 'select', required: false, system: true, options: ['Web', 'Referido', 'Evento', 'Campaña', 'Cold Outreach'] },
    ],
  },
  {
    id: 'invoice', label: 'Facturas', icon: '🧾', fields: [
      { id: 'f1', label: 'Número', apiName: 'invoiceNumber', type: 'text', required: true, system: true },
      { id: 'f2', label: 'Cliente', apiName: 'accountId', type: 'relation', required: true, system: true, relatedEntity: 'account' },
      { id: 'f3', label: 'Monto', apiName: 'amount', type: 'currency', required: true, system: true },
      { id: 'f4', label: 'Fecha vencimiento', apiName: 'dueDate', type: 'date', required: true, system: true },
      { id: 'f5', label: 'UUID CFDI', apiName: 'cfdiUuid', type: 'text', required: false, system: true },
    ],
  },
]

const INITIAL_VIEWS: ViewConfig[] = [
  {
    moduleId: 'crm_accounts', moduleLabel: 'CRM › Cuentas',
    defaultSort: 'name', defaultSortDir: 'asc', pageSize: 25,
    columns: [
      { key: 'name', label: 'Nombre', visible: true, sortable: true },
      { key: 'industry', label: 'Industria', visible: true, sortable: true },
      { key: 'country', label: 'País', visible: true, sortable: false },
      { key: 'revenue', label: 'Ingresos', visible: true, sortable: true },
      { key: 'employees', label: 'Empleados', visible: false, sortable: true },
      { key: 'healthScore', label: 'Health Score', visible: true, sortable: true },
      { key: 'owner', label: 'Propietario', visible: true, sortable: false },
      { key: 'lastActivity', label: 'Última actividad', visible: true, sortable: true },
      { key: 'tags', label: 'Etiquetas', visible: false, sortable: false },
      { key: 'tier', label: 'Segmento', visible: false, sortable: true },
    ],
  },
  {
    moduleId: 'crm_opportunities', moduleLabel: 'CRM › Oportunidades',
    defaultSort: 'closeDate', defaultSortDir: 'asc', pageSize: 25,
    columns: [
      { key: 'name', label: 'Nombre', visible: true, sortable: true },
      { key: 'accountName', label: 'Cuenta', visible: true, sortable: true },
      { key: 'stage', label: 'Etapa', visible: true, sortable: true },
      { key: 'amount', label: 'Monto', visible: true, sortable: true },
      { key: 'probability', label: 'Probabilidad', visible: true, sortable: true },
      { key: 'closeDate', label: 'Fecha cierre', visible: true, sortable: true },
      { key: 'owner', label: 'Propietario', visible: true, sortable: false },
      { key: 'forecastCategory', label: 'Categoría Forecast', visible: false, sortable: false },
      { key: 'nextStep', label: 'Próximo paso', visible: false, sortable: false },
    ],
  },
  {
    moduleId: 'sales_pipeline', moduleLabel: 'Ventas › Pipeline',
    defaultSort: 'amount', defaultSortDir: 'desc', pageSize: 50,
    columns: [
      { key: 'name', label: 'Oportunidad', visible: true, sortable: true },
      { key: 'stage', label: 'Etapa', visible: true, sortable: true },
      { key: 'amount', label: 'Valor', visible: true, sortable: true },
      { key: 'closeDate', label: 'Cierre', visible: true, sortable: true },
      { key: 'probability', label: '%', visible: true, sortable: true },
      { key: 'owner', label: 'Vendedor', visible: true, sortable: false },
    ],
  },
  {
    moduleId: 'finance_invoices', moduleLabel: 'Finanzas › Facturas',
    defaultSort: 'dueDate', defaultSortDir: 'asc', pageSize: 25,
    columns: [
      { key: 'invoiceNumber', label: 'Número', visible: true, sortable: true },
      { key: 'accountName', label: 'Cliente', visible: true, sortable: true },
      { key: 'amount', label: 'Monto', visible: true, sortable: true },
      { key: 'status', label: 'Estado', visible: true, sortable: true },
      { key: 'dueDate', label: 'Vencimiento', visible: true, sortable: true },
      { key: 'cfdiUuid', label: 'UUID CFDI', visible: false, sortable: false },
    ],
  },
]

const INITIAL_WORKFLOWS: WorkflowRule[] = [
  {
    id: 'wf1', name: 'Alerta oportunidad sin actividad', entity: 'opportunity',
    trigger: 'date_reached', active: true, runCount: 47, lastRun: 'Hace 2h',
    conditions: [{ id: 'c1', field: 'lastActivity', operator: 'greater_than', value: '7' }],
    actions: [{ id: 'a1', type: 'notify', config: { message: 'Oportunidad sin actividad por más de 7 días', recipient: 'owner' } }],
  },
  {
    id: 'wf2', name: 'Asignación automática por país', entity: 'account',
    trigger: 'created', active: true, runCount: 23, lastRun: 'Hace 1 día',
    conditions: [{ id: 'c1', field: 'country', operator: 'equals', value: 'México' }],
    actions: [{ id: 'a1', type: 'assign', config: { user: 'María López', team: 'Equipo MX' } }],
  },
  {
    id: 'wf3', name: 'Notificar ganancia grande', entity: 'opportunity',
    trigger: 'stage_changed', active: true, runCount: 8, lastRun: 'Hace 3 días',
    conditions: [
      { id: 'c1', field: 'stage', operator: 'equals', value: 'Closed Won' },
      { id: 'c2', field: 'amount', operator: 'greater_than', value: '100000' },
    ],
    actions: [
      { id: 'a1', type: 'notify', config: { message: '🎉 Oportunidad ganada > $100K', recipient: 'all_managers' } },
      { id: 'a2', type: 'send_email', config: { template: 'win_celebration', recipient: 'owner' } },
    ],
  },
  {
    id: 'wf4', name: 'Tarea de seguimiento en propuesta', entity: 'opportunity',
    trigger: 'stage_changed', active: false, runCount: 0,
    conditions: [{ id: 'c1', field: 'stage', operator: 'equals', value: 'Proposal' }],
    actions: [{ id: 'a1', type: 'create_task', config: { title: 'Dar seguimiento a propuesta', dueIn: '3', assignTo: 'owner' } }],
  },
]

const INITIAL_WIDGETS: DashboardWidget[] = [
  { id: 'w1', type: 'kpi', title: 'Ingresos del mes', module: 'finance', metric: 'monthly_revenue', size: 'sm', active: true },
  { id: 'w2', type: 'kpi', title: 'Oportunidades abiertas', module: 'crm', metric: 'open_opportunities', size: 'sm', active: true },
  { id: 'w3', type: 'kpi', title: 'Clientes activos', module: 'crm', metric: 'active_accounts', size: 'sm', active: true },
  { id: 'w4', type: 'kpi', title: 'Facturas vencidas', module: 'finance', metric: 'overdue_invoices', size: 'sm', active: true },
  { id: 'w5', type: 'area_chart', title: 'Tendencia de ingresos', module: 'finance', size: 'lg', active: true },
  { id: 'w6', type: 'pipeline', title: 'Pipeline por etapa', module: 'sales', size: 'md', active: true },
  { id: 'w7', type: 'pie_chart', title: 'Ingresos por industria', module: 'crm', size: 'md', active: true },
  { id: 'w8', type: 'activity_feed', title: 'Actividad reciente', module: 'crm', size: 'md', active: true },
  { id: 'w9', type: 'bar_chart', title: 'Ventas por vendedor', module: 'sales', size: 'lg', active: false },
  { id: 'w10', type: 'table', title: 'Top clientes', module: 'crm', size: 'lg', active: false },
  { id: 'w11', type: 'kpi', title: 'Score promedio leads', module: 'marketing', metric: 'avg_lead_score', size: 'sm', active: false },
  { id: 'w12', type: 'bar_chart', title: 'Inventario crítico', module: 'inventory', size: 'md', active: false },
]

const INITIAL_MODULE_CONFIG: ModuleConfig[] = [
  { id: 'dashboard', label: 'Dashboard', customLabel: '', path: '/', active: true, order: 1 },
  { id: 'vista360', label: 'Vista 360', customLabel: '', path: '/360', active: true, order: 2 },
  { id: 'crm', label: 'CRM', customLabel: '', path: '/crm', active: true, order: 3, badge: '3' },
  { id: 'ventas', label: 'Ventas', customLabel: '', path: '/sales', active: true, order: 4 },
  { id: 'cpq', label: 'CPQ', customLabel: '', path: '/cpq', active: true, order: 5 },
  { id: 'marketing', label: 'Marketing', customLabel: '', path: '/marketing', active: true, order: 6 },
  { id: 'finanzas', label: 'Finanzas', customLabel: '', path: '/finance', active: true, order: 7 },
  { id: 'inventario', label: 'Inventario', customLabel: '', path: '/inventory', active: true, order: 8 },
  { id: 'proyectos', label: 'Proyectos', customLabel: '', path: '/projects', active: true, order: 9 },
  { id: 'rrhh', label: 'Recursos Humanos', customLabel: '', path: '/hr', active: true, order: 10 },
  { id: 'ai', label: 'IA & Analytics', customLabel: '', path: '/ai', active: true, order: 11 },
  { id: 'configuracion', label: 'Configuración', customLabel: '', path: '/settings', active: true, order: 12 },
  { id: 'builder', label: 'App Composer', customLabel: '', path: '/builder', active: true, order: 13 },
]

const MODULES_LIST: ModuleId[] = ['crm', 'sales', 'cpq', 'marketing', 'finance', 'inventory', 'hr', 'projects', 'ai', 'settings', 'builder']
const MODULE_LABELS: Record<ModuleId, string> = {
  crm: 'CRM', sales: 'Ventas', cpq: 'CPQ', marketing: 'Marketing',
  finance: 'Finanzas', inventory: 'Inventario', hr: 'RRHH',
  projects: 'Proyectos', ai: 'IA & Analytics', settings: 'Configuración', builder: 'App Composer',
}
const PERMISSIONS: Permission[] = ['create', 'read', 'update', 'delete']
const PERM_LABELS: Record<Permission, string> = { create: 'C', read: 'R', update: 'U', delete: 'D' }

function makeDefaultPerms(overrides: Partial<Record<ModuleId, Partial<Record<Permission, boolean>>>>): Record<ModuleId, Record<Permission, boolean>> {
  const result: Record<string, Record<Permission, boolean>> = {}
  for (const mod of MODULES_LIST) {
    const o = overrides[mod] || {}
    result[mod] = {
      create: o.create ?? false,
      read: o.read ?? true,
      update: o.update ?? false,
      delete: o.delete ?? false,
    }
  }
  return result as Record<ModuleId, Record<Permission, boolean>>
}

const INITIAL_ROLES: RolePermissions[] = [
  {
    role: 'admin', label: 'Administrador',
    permissions: makeDefaultPerms(Object.fromEntries(MODULES_LIST.map(m => [m, { create: true, read: true, update: true, delete: true }]))),
  },
  {
    role: 'manager', label: 'Gerente',
    permissions: makeDefaultPerms({ crm: { create: true, read: true, update: true, delete: false }, sales: { create: true, read: true, update: true, delete: false }, cpq: { create: true, read: true, update: true, delete: false }, marketing: { create: false, read: true, update: false, delete: false }, finance: { create: false, read: true, update: false, delete: false }, hr: { create: false, read: true, update: false, delete: false }, projects: { create: true, read: true, update: true, delete: false }, ai: { create: false, read: true, update: false, delete: false }, settings: { create: false, read: true, update: false, delete: false }, builder: { create: false, read: false, update: false, delete: false }, inventory: { create: false, read: true, update: false, delete: false } }),
  },
  {
    role: 'sales_rep', label: 'Representante de Ventas',
    permissions: makeDefaultPerms({ crm: { create: true, read: true, update: true, delete: false }, sales: { create: true, read: true, update: true, delete: false }, cpq: { create: true, read: true, update: true, delete: false }, marketing: { create: false, read: true, update: false, delete: false } }),
  },
  {
    role: 'finance', label: 'Finanzas',
    permissions: makeDefaultPerms({ finance: { create: true, read: true, update: true, delete: false }, crm: { create: false, read: true, update: false, delete: false }, sales: { create: false, read: true, update: false, delete: false } }),
  },
  {
    role: 'hr', label: 'Recursos Humanos',
    permissions: makeDefaultPerms({ hr: { create: true, read: true, update: true, delete: false } }),
  },
  {
    role: 'readonly', label: 'Solo lectura',
    permissions: makeDefaultPerms({}),
  },
]

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────
function uid() {
  return `f${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

function SaveBar({ onSave, onReset, saved }: { onSave: () => void; onReset: () => void; saved: boolean }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
      padding: 'var(--space-3) var(--space-4)',
      background: saved ? 'rgba(0,212,170,0.08)' : 'var(--color-bg-elevated)',
      border: `1px solid ${saved ? 'var(--color-success)' : 'var(--color-border-default)'}`,
      borderRadius: 'var(--radius-lg)', marginBottom: 'var(--space-4)',
      transition: 'all 0.2s',
    }}>
      {saved
        ? <><CheckCircle2 size={16} color="var(--color-success)" /><span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-success)', fontWeight: 600 }}>Cambios guardados</span></>
        : <><AlertTriangle size={16} color="var(--color-warning)" /><span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-warning)', fontWeight: 600 }}>Cambios sin guardar</span></>
      }
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 'var(--space-2)' }}>
        <Button variant="ghost" size="sm" onClick={onReset}><RefreshCw size={13} /> Descartar</Button>
        <Button variant="primary" size="sm" onClick={onSave}><Save size={13} /> Guardar cambios</Button>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Section: Form Builder
// ─────────────────────────────────────────────────────────────
function FormBuilder() {
  const [entities, setEntities] = useState<EntityConfig[]>(INITIAL_ENTITIES)
  const [selectedEntity, setSelectedEntity] = useState<string>('account')
  const [editingField, setEditingField] = useState<CustomField | null>(null)
  const [saved, setSaved] = useState(true)
  const [newType, setNewType] = useState<FieldType>('text')

  const entity = entities.find(e => e.id === selectedEntity)!
  const customFields = entity.fields.filter(f => !f.system)
  const systemFields = entity.fields.filter(f => f.system)

  function markDirty() { setSaved(false) }

  function addField() {
    const field: CustomField = {
      id: uid(), label: 'Nuevo campo', apiName: `custom_${uid().slice(0, 6)}`,
      type: newType, required: false,
      options: newType === 'select' ? ['Opción 1', 'Opción 2'] : undefined,
    }
    setEntities(prev => prev.map(e => e.id === selectedEntity
      ? { ...e, fields: [...e.fields, field] } : e))
    setEditingField(field)
    markDirty()
  }

  function updateField(id: string, patch: Partial<CustomField>) {
    setEntities(prev => prev.map(e => e.id === selectedEntity
      ? { ...e, fields: e.fields.map(f => f.id === id ? { ...f, ...patch } : f) } : e))
    if (editingField?.id === id) setEditingField(prev => prev ? { ...prev, ...patch } : null)
    markDirty()
  }

  function removeField(id: string) {
    setEntities(prev => prev.map(e => e.id === selectedEntity
      ? { ...e, fields: e.fields.filter(f => f.id !== id) } : e))
    if (editingField?.id === id) setEditingField(null)
    markDirty()
  }

  function moveField(id: string, dir: 'up' | 'down') {
    setEntities(prev => prev.map(e => {
      if (e.id !== selectedEntity) return e
      const idx = e.fields.findIndex(f => f.id === id)
      if (idx < 0) return e
      const next = [...e.fields]
      const swap = dir === 'up' ? idx - 1 : idx + 1
      if (swap < 0 || swap >= next.length) return e;
      [next[idx], next[swap]] = [next[swap], next[idx]]
      return { ...e, fields: next }
    }))
    markDirty()
  }

  const TypeIcon = editingField ? FIELD_TYPE_ICONS[editingField.type] : Type

  return (
    <div>
      <SaveBar saved={saved} onSave={() => setSaved(true)} onReset={() => { setEntities(INITIAL_ENTITIES); setSaved(true) }} />
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 'var(--space-4)' }}>
        {/* Entity list */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)', fontWeight: 600, fontSize: 'var(--text-sm)' }}>
            Entidades
          </div>
          {entities.map(e => (
            <button key={e.id} onClick={() => { setSelectedEntity(e.id); setEditingField(null) }}
              style={{
                width: '100%', textAlign: 'left', padding: 'var(--space-3) var(--space-4)',
                background: selectedEntity === e.id ? 'rgba(108,99,255,0.1)' : 'transparent',
                border: 'none', borderLeft: selectedEntity === e.id ? '3px solid var(--color-primary)' : '3px solid transparent',
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                color: selectedEntity === e.id ? 'var(--color-primary-light)' : 'var(--color-text-primary)',
                fontSize: 'var(--text-sm)',
              }}>
              <span>{e.icon}</span>
              <span style={{ fontWeight: selectedEntity === e.id ? 600 : 400 }}>{e.label}</span>
              <span style={{ marginLeft: 'auto', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                {e.fields.length} campos
              </span>
            </button>
          ))}
        </div>

        {/* Fields panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {/* System fields */}
          <div className="card" style={{ padding: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
              <Database size={15} color="var(--color-text-muted)" />
              <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>Campos del sistema</span>
              <Badge variant="muted">Solo lectura</Badge>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              {systemFields.map(f => {
                const FIcon = FIELD_TYPE_ICONS[f.type]
                return (
                  <div key={f.id} style={{
                    display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px',
                    background: 'var(--color-bg-base)', borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border-subtle)', fontSize: 'var(--text-xs)',
                    color: 'var(--color-text-secondary)',
                  }}>
                    <FIcon size={11} />
                    <span>{f.label}</span>
                    {f.required && <span style={{ color: 'var(--color-error)' }}>*</span>}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Custom fields */}
          <div className="card" style={{ padding: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
              <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)', flex: 1 }}>Campos personalizados ({customFields.length})</span>
              <select value={newType} onChange={e => setNewType(e.target.value as FieldType)}
                className="input" style={{ width: 'auto', fontSize: 'var(--text-xs)', padding: '4px 8px', height: 32 }}>
                {(Object.keys(FIELD_TYPE_LABELS) as FieldType[]).map(t => (
                  <option key={t} value={t}>{FIELD_TYPE_LABELS[t]}</option>
                ))}
              </select>
              <Button variant="primary" size="sm" onClick={addField}><Plus size={13} /> Agregar campo</Button>
            </div>

            {customFields.length === 0 && (
              <div style={{ textAlign: 'center', padding: 'var(--space-8)', color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                No hay campos personalizados. Agrega el primero con el botón de arriba.
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {customFields.map((f, idx) => {
                const FIcon = FIELD_TYPE_ICONS[f.type]
                const isEditing = editingField?.id === f.id
                return (
                  <div key={f.id} style={{
                    border: `1px solid ${isEditing ? 'var(--color-primary)' : 'var(--color-border-default)'}`,
                    borderRadius: 'var(--radius-lg)', overflow: 'hidden',
                    background: isEditing ? 'rgba(108,99,255,0.04)' : 'var(--color-bg-elevated)',
                  }}>
                    {/* Field row */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)' }}>
                      <GripVertical size={14} color="var(--color-text-muted)" style={{ flexShrink: 0 }} />
                      <div style={{ width: 28, height: 28, borderRadius: 'var(--radius-md)', background: 'rgba(108,99,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <FIcon size={13} color="var(--color-primary-light)" />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{f.label}</div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{f.apiName} · {FIELD_TYPE_LABELS[f.type]}{f.required ? ' · Requerido' : ''}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 'var(--space-1)', flexShrink: 0 }}>
                        <button onClick={() => moveField(f.id, 'up')} disabled={idx === 0}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'var(--color-text-muted)', opacity: idx === 0 ? 0.3 : 1 }}>
                          <ChevronUp size={14} />
                        </button>
                        <button onClick={() => moveField(f.id, 'down')} disabled={idx === customFields.length - 1}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'var(--color-text-muted)', opacity: idx === customFields.length - 1 ? 0.3 : 1 }}>
                          <ChevronDown size={14} />
                        </button>
                        <button onClick={() => setEditingField(isEditing ? null : f)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: isEditing ? 'var(--color-primary-light)' : 'var(--color-text-muted)' }}>
                          <Settings2 size={14} />
                        </button>
                        <button onClick={() => removeField(f.id)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'var(--color-error)' }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Edit panel */}
                    {isEditing && (
                      <div style={{ padding: 'var(--space-4)', borderTop: '1px solid var(--color-border-subtle)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                        <FormField label="Etiqueta visible">
                          <input className="input" value={f.label} onChange={e => updateField(f.id, { label: e.target.value })} />
                        </FormField>
                        <FormField label="Nombre API">
                          <input className="input" value={f.apiName} onChange={e => updateField(f.id, { apiName: e.target.value.replace(/\s/g, '_').toLowerCase() })} />
                        </FormField>
                        <FormField label="Tipo">
                          <select className="input" value={f.type} onChange={e => updateField(f.id, { type: e.target.value as FieldType })}>
                            {(Object.keys(FIELD_TYPE_LABELS) as FieldType[]).map(t => (
                              <option key={t} value={t}>{FIELD_TYPE_LABELS[t]}</option>
                            ))}
                          </select>
                        </FormField>
                        <FormField label="Valor por defecto">
                          <input className="input" value={f.defaultValue ?? ''} onChange={e => updateField(f.id, { defaultValue: e.target.value })} placeholder="Opcional" />
                        </FormField>
                        {f.type === 'select' && (
                          <div style={{ gridColumn: '1 / -1' }}>
                            <FormField label="Opciones (una por línea)">
                              <textarea className="input" rows={3}
                                value={(f.options ?? []).join('\n')}
                                onChange={e => updateField(f.id, { options: e.target.value.split('\n').filter(Boolean) })}
                                style={{ resize: 'vertical', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }} />
                            </FormField>
                          </div>
                        )}
                        <FormField label="Descripción / ayuda">
                          <input className="input" value={f.description ?? ''} onChange={e => updateField(f.id, { description: e.target.value })} placeholder="Tooltip de ayuda para el usuario" />
                        </FormField>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', paddingTop: 'var(--space-5)' }}>
                          <button onClick={() => updateField(f.id, { required: !f.required })} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                            {f.required ? <ToggleRight size={24} color="var(--color-primary)" /> : <ToggleLeft size={24} color="var(--color-text-muted)" />}
                          </button>
                          <span style={{ fontSize: 'var(--text-sm)' }}>Campo requerido</span>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Section: View Designer
// ─────────────────────────────────────────────────────────────
function ViewDesigner() {
  const [views, setViews] = useState<ViewConfig[]>(INITIAL_VIEWS)
  const [selectedView, setSelectedView] = useState<string>('crm_accounts')
  const [saved, setSaved] = useState(true)

  const view = views.find(v => v.moduleId === selectedView)!

  function updateView(patch: Partial<ViewConfig>) {
    setViews(prev => prev.map(v => v.moduleId === selectedView ? { ...v, ...patch } : v))
    setSaved(false)
  }

  function toggleColumn(key: string) {
    updateView({ columns: view.columns.map(c => c.key === key ? { ...c, visible: !c.visible } : c) })
  }

  function moveColumn(key: string, dir: 'up' | 'down') {
    const idx = view.columns.findIndex(c => c.key === key)
    if (idx < 0) return
    const next = [...view.columns]
    const swap = dir === 'up' ? idx - 1 : idx + 1
    if (swap < 0 || swap >= next.length) return;
    [next[idx], next[swap]] = [next[swap], next[idx]]
    updateView({ columns: next })
  }

  const visibleCount = view.columns.filter(c => c.visible).length

  return (
    <div>
      <SaveBar saved={saved} onSave={() => setSaved(true)} onReset={() => { setViews(INITIAL_VIEWS); setSaved(true) }} />
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 'var(--space-4)' }}>
        {/* View list */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)', fontWeight: 600, fontSize: 'var(--text-sm)' }}>Vistas</div>
          {views.map(v => (
            <button key={v.moduleId} onClick={() => setSelectedView(v.moduleId)}
              style={{
                width: '100%', textAlign: 'left', padding: 'var(--space-3) var(--space-4)',
                background: selectedView === v.moduleId ? 'rgba(108,99,255,0.1)' : 'transparent',
                border: 'none', borderLeft: selectedView === v.moduleId ? '3px solid var(--color-primary)' : '3px solid transparent',
                cursor: 'pointer', fontSize: 'var(--text-sm)',
                color: selectedView === v.moduleId ? 'var(--color-primary-light)' : 'var(--color-text-primary)',
                fontWeight: selectedView === v.moduleId ? 600 : 400,
              }}>
              {v.moduleLabel}
            </button>
          ))}
        </div>

        {/* Column config */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {/* View settings */}
          <div className="card" style={{ padding: 'var(--space-4)', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-4)' }}>
            <FormField label="Ordenar por defecto">
              <select className="input" value={view.defaultSort} onChange={e => updateView({ defaultSort: e.target.value })}>
                {view.columns.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
              </select>
            </FormField>
            <FormField label="Dirección">
              <select className="input" value={view.defaultSortDir} onChange={e => updateView({ defaultSortDir: e.target.value as 'asc' | 'desc' })}>
                <option value="asc">Ascendente ↑</option>
                <option value="desc">Descendente ↓</option>
              </select>
            </FormField>
            <FormField label="Registros por página">
              <select className="input" value={view.pageSize} onChange={e => updateView({ pageSize: Number(e.target.value) })}>
                {[10, 25, 50, 100].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </FormField>
          </div>

          {/* Columns */}
          <div className="card" style={{ padding: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-4)', gap: 'var(--space-2)' }}>
              <Table2 size={15} color="var(--color-text-muted)" />
              <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)', flex: 1 }}>Columnas</span>
              <Badge variant="info">{visibleCount} visibles</Badge>
              <Badge variant="muted">{view.columns.length - visibleCount} ocultas</Badge>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {view.columns.map((col, idx) => (
                <div key={col.key} style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                  padding: 'var(--space-3)', borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border-subtle)',
                  background: col.visible ? 'var(--color-bg-elevated)' : 'var(--color-bg-base)',
                  opacity: col.visible ? 1 : 0.5,
                }}>
                  <GripVertical size={14} color="var(--color-text-muted)" />
                  <button onClick={() => toggleColumn(col.key)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                    {col.visible
                      ? <Eye size={16} color="var(--color-primary-light)" />
                      : <EyeOff size={16} color="var(--color-text-muted)" />
                    }
                  </button>
                  <span style={{ flex: 1, fontSize: 'var(--text-sm)', fontWeight: col.visible ? 500 : 400 }}>{col.label}</span>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>{col.key}</span>
                  <div style={{ display: 'flex', gap: 2 }}>
                    <button onClick={() => moveColumn(col.key, 'up')} disabled={idx === 0} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'var(--color-text-muted)', opacity: idx === 0 ? 0.3 : 1 }}><ChevronUp size={13} /></button>
                    <button onClick={() => moveColumn(col.key, 'down')} disabled={idx === view.columns.length - 1} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'var(--color-text-muted)', opacity: idx === view.columns.length - 1 ? 0.3 : 1 }}><ChevronDown size={13} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Section: Workflow Builder
// ─────────────────────────────────────────────────────────────
const TRIGGER_LABELS: Record<TriggerEvent, string> = {
  created: 'Registro creado', updated: 'Registro actualizado', deleted: 'Registro eliminado',
  field_changed: 'Campo cambia de valor', date_reached: 'Fecha alcanzada', stage_changed: 'Etapa cambia',
}
const ACTION_LABELS: Record<ActionType, string> = {
  notify: 'Enviar notificación', assign: 'Asignar registro', change_field: 'Cambiar campo',
  send_email: 'Enviar correo', create_task: 'Crear tarea', webhook: 'Llamar webhook',
}
const ACTION_COLORS: Record<ActionType, string> = {
  notify: '#6C63FF', assign: '#00D4AA', change_field: '#F59E0B',
  send_email: '#3B82F6', create_task: '#EC4899', webhook: '#8B5CF6',
}
const ENTITY_LABELS: Record<string, string> = {
  account: 'Cuentas', contact: 'Contactos', opportunity: 'Oportunidades',
  lead: 'Leads', invoice: 'Facturas', employee: 'Empleados',
}

function WorkflowBuilder() {
  const [rules, setRules] = useState<WorkflowRule[]>(INITIAL_WORKFLOWS)
  const [selectedRule, setSelectedRule] = useState<string | null>(null)
  const [saved, setSaved] = useState(true)

  const rule = rules.find(r => r.id === selectedRule)

  function toggleRule(id: string) {
    setRules(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r))
    setSaved(false)
  }

  function addRule() {
    const newRule: WorkflowRule = {
      id: uid(), name: 'Nueva automatización', entity: 'opportunity',
      trigger: 'created', active: false, runCount: 0,
      conditions: [], actions: [],
    }
    setRules(prev => [newRule, ...prev])
    setSelectedRule(newRule.id)
    setSaved(false)
  }

  function updateRule(id: string, patch: Partial<WorkflowRule>) {
    setRules(prev => prev.map(r => r.id === id ? { ...r, ...patch } : r))
    setSaved(false)
  }

  function deleteRule(id: string) {
    setRules(prev => prev.filter(r => r.id !== id))
    if (selectedRule === id) setSelectedRule(null)
    setSaved(false)
  }

  function addCondition(ruleId: string) {
    const cond: WorkflowCondition = { id: uid(), field: 'stage', operator: 'equals', value: '' }
    setRules(prev => prev.map(r => r.id === ruleId ? { ...r, conditions: [...r.conditions, cond] } : r))
    setSaved(false)
  }

  function removeCondition(ruleId: string, condId: string) {
    setRules(prev => prev.map(r => r.id === ruleId ? { ...r, conditions: r.conditions.filter(c => c.id !== condId) } : r))
    setSaved(false)
  }

  function addAction(ruleId: string) {
    const action: WorkflowAction = { id: uid(), type: 'notify', config: { message: '', recipient: 'owner' } }
    setRules(prev => prev.map(r => r.id === ruleId ? { ...r, actions: [...r.actions, action] } : r))
    setSaved(false)
  }

  function removeAction(ruleId: string, actionId: string) {
    setRules(prev => prev.map(r => r.id === ruleId ? { ...r, actions: r.actions.filter(a => a.id !== actionId) } : r))
    setSaved(false)
  }

  return (
    <div>
      <SaveBar saved={saved} onSave={() => setSaved(true)} onReset={() => { setRules(INITIAL_WORKFLOWS); setSaved(true) }} />
      <div style={{ display: 'grid', gridTemplateColumns: rule ? '280px 1fr' : '1fr', gap: 'var(--space-4)' }}>
        {/* Rules list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <Button variant="primary" size="sm" onClick={addRule}><Plus size={13} /> Nueva automatización</Button>
          {rules.map(r => (
            <div key={r.id} onClick={() => setSelectedRule(r.id === selectedRule ? null : r.id)}
              style={{
                padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', cursor: 'pointer',
                border: `1px solid ${selectedRule === r.id ? 'var(--color-primary)' : 'var(--color-border-default)'}`,
                background: selectedRule === r.id ? 'rgba(108,99,255,0.06)' : 'var(--color-surface)',
              }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                <button onClick={e => { e.stopPropagation(); toggleRule(r.id) }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginTop: 2 }}>
                  {r.active
                    ? <ToggleRight size={22} color="var(--color-success)" />
                    : <ToggleLeft size={22} color="var(--color-text-muted)" />}
                </button>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{r.name}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>
                    {ENTITY_LABELS[r.entity] ?? r.entity} · {TRIGGER_LABELS[r.trigger]}
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-2)', flexWrap: 'wrap' }}>
                    {r.actions.map(a => (
                      <span key={a.id} style={{
                        fontSize: 10, padding: '1px 6px', borderRadius: 99,
                        background: `${ACTION_COLORS[a.type]}22`, color: ACTION_COLORS[a.type], fontWeight: 600,
                      }}>{ACTION_LABELS[a.type]}</span>
                    ))}
                  </div>
                  {r.runCount > 0 && (
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 4 }}>
                      {r.runCount} ejecuciones · {r.lastRun}
                    </div>
                  )}
                </div>
                <button onClick={e => { e.stopPropagation(); deleteRule(r.id) }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'var(--color-error)' }}>
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Rule editor */}
        {rule && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {/* Header */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-3)' }}>
                <FormField label="Nombre">
                  <input className="input" value={rule.name} onChange={e => updateRule(rule.id, { name: e.target.value })} />
                </FormField>
                <FormField label="Entidad">
                  <select className="input" value={rule.entity} onChange={e => updateRule(rule.id, { entity: e.target.value })}>
                    {Object.entries(ENTITY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </FormField>
                <FormField label="Disparador (Trigger)">
                  <select className="input" value={rule.trigger} onChange={e => updateRule(rule.id, { trigger: e.target.value as TriggerEvent })}>
                    {(Object.entries(TRIGGER_LABELS) as [TriggerEvent, string][]).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </FormField>
              </div>
            </div>

            {/* Visual flow */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
              {/* Conditions */}
              <div className="card" style={{ padding: 'var(--space-4)', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
                  <div style={{ width: 28, height: 28, borderRadius: 'var(--radius-md)', background: 'rgba(108,99,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Sliders size={13} color="var(--color-primary-light)" />
                  </div>
                  <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>Condiciones</span>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>(todas deben cumplirse)</span>
                  <Button variant="ghost" size="sm" onClick={() => addCondition(rule.id)} style={{ marginLeft: 'auto' }}><Plus size={12} /></Button>
                </div>
                {rule.conditions.length === 0 && (
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', padding: 'var(--space-3)', textAlign: 'center' }}>
                    Sin condiciones — se ejecuta siempre
                  </div>
                )}
                {rule.conditions.map(cond => (
                  <div key={cond.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                    <input className="input" placeholder="Campo" value={cond.field} style={{ fontSize: 'var(--text-xs)' }}
                      onChange={e => updateRule(rule.id, { conditions: rule.conditions.map(c => c.id === cond.id ? { ...c, field: e.target.value } : c) })} />
                    <select className="input" value={cond.operator} style={{ fontSize: 'var(--text-xs)' }}
                      onChange={e => updateRule(rule.id, { conditions: rule.conditions.map(c => c.id === cond.id ? { ...c, operator: e.target.value as Operator } : c) })}>
                      <option value="equals">igual a</option>
                      <option value="not_equals">distinto de</option>
                      <option value="contains">contiene</option>
                      <option value="greater_than">mayor que</option>
                      <option value="less_than">menor que</option>
                      <option value="is_empty">está vacío</option>
                      <option value="is_not_empty">no está vacío</option>
                    </select>
                    <input className="input" placeholder="Valor" value={cond.value} style={{ fontSize: 'var(--text-xs)' }}
                      onChange={e => updateRule(rule.id, { conditions: rule.conditions.map(c => c.id === cond.id ? { ...c, value: e.target.value } : c) })} />
                    <button onClick={() => removeCondition(rule.id, cond.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-error)' }}><X size={14} /></button>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', paddingTop: 40 }}>
                <ArrowRight size={20} color="var(--color-text-muted)" />
              </div>

              {/* Actions */}
              <div className="card" style={{ padding: 'var(--space-4)', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
                  <div style={{ width: 28, height: 28, borderRadius: 'var(--radius-md)', background: 'rgba(0,212,170,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Zap size={13} color="var(--color-accent)" />
                  </div>
                  <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>Acciones</span>
                  <Button variant="ghost" size="sm" onClick={() => addAction(rule.id)} style={{ marginLeft: 'auto' }}><Plus size={12} /></Button>
                </div>
                {rule.actions.length === 0 && (
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', padding: 'var(--space-3)', textAlign: 'center' }}>Agrega al menos una acción</div>
                )}
                {rule.actions.map(act => (
                  <div key={act.id} style={{ marginBottom: 'var(--space-3)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: `1px solid ${ACTION_COLORS[act.type]}44`, background: `${ACTION_COLORS[act.type]}08` }}>
                    <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                      <select className="input" value={act.type} style={{ fontSize: 'var(--text-xs)', flex: 1 }}
                        onChange={e => updateRule(rule.id, { actions: rule.actions.map(a => a.id === act.id ? { ...a, type: e.target.value as ActionType } : a) })}>
                        {(Object.entries(ACTION_LABELS) as [ActionType, string][]).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                      </select>
                      <button onClick={() => removeAction(rule.id, act.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-error)' }}><X size={14} /></button>
                    </div>
                    {act.type === 'notify' && (
                      <input className="input" placeholder="Mensaje" value={act.config.message ?? ''} style={{ fontSize: 'var(--text-xs)' }}
                        onChange={e => updateRule(rule.id, { actions: rule.actions.map(a => a.id === act.id ? { ...a, config: { ...a.config, message: e.target.value } } : a) })} />
                    )}
                    {act.type === 'send_email' && (
                      <input className="input" placeholder="Plantilla de email" value={act.config.template ?? ''} style={{ fontSize: 'var(--text-xs)' }}
                        onChange={e => updateRule(rule.id, { actions: rule.actions.map(a => a.id === act.id ? { ...a, config: { ...a.config, template: e.target.value } } : a) })} />
                    )}
                    {act.type === 'create_task' && (
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 'var(--space-2)' }}>
                        <input className="input" placeholder="Título de la tarea" value={act.config.title ?? ''} style={{ fontSize: 'var(--text-xs)' }}
                          onChange={e => updateRule(rule.id, { actions: rule.actions.map(a => a.id === act.id ? { ...a, config: { ...a.config, title: e.target.value } } : a) })} />
                        <input className="input" placeholder="Días" value={act.config.dueIn ?? ''} style={{ fontSize: 'var(--text-xs)', width: 60 }}
                          onChange={e => updateRule(rule.id, { actions: rule.actions.map(a => a.id === act.id ? { ...a, config: { ...a.config, dueIn: e.target.value } } : a) })} />
                      </div>
                    )}
                    {act.type === 'webhook' && (
                      <input className="input" placeholder="https://..." value={act.config.url ?? ''} style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)' }}
                        onChange={e => updateRule(rule.id, { actions: rule.actions.map(a => a.id === act.id ? { ...a, config: { ...a.config, url: e.target.value } } : a) })} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Section: Dashboard Builder
// ─────────────────────────────────────────────────────────────
const WIDGET_ICONS: Record<WidgetType, typeof BarChart3> = {
  kpi: Activity, area_chart: TrendingUp, bar_chart: BarChart3,
  pie_chart: PieChart, table: Table2, activity_feed: Bell, pipeline: Workflow,
}
const WIDGET_LABELS: Record<WidgetType, string> = {
  kpi: 'Tarjeta KPI', area_chart: 'Gráfica de área', bar_chart: 'Gráfica de barras',
  pie_chart: 'Gráfica de pastel', table: 'Tabla de datos', activity_feed: 'Feed de actividad', pipeline: 'Pipeline',
}
const SIZE_LABELS: Record<string, string> = { sm: 'Pequeño', md: 'Mediano', lg: 'Grande', xl: 'Extra grande' }

function DashboardBuilderSection() {
  const [widgets, setWidgets] = useState<DashboardWidget[]>(INITIAL_WIDGETS)
  const [saved, setSaved] = useState(true)

  const active = widgets.filter(w => w.active)
  const inactive = widgets.filter(w => !w.active)

  function toggle(id: string) {
    setWidgets(prev => prev.map(w => w.id === id ? { ...w, active: !w.active } : w))
    setSaved(false)
  }

  function updateWidget(id: string, patch: Partial<DashboardWidget>) {
    setWidgets(prev => prev.map(w => w.id === id ? { ...w, ...patch } : w))
    setSaved(false)
  }

  function moveWidget(id: string, dir: 'up' | 'down') {
    setWidgets(prev => {
      const idx = prev.findIndex(w => w.id === id)
      if (idx < 0) return prev
      const next = [...prev]
      const swap = dir === 'up' ? idx - 1 : idx + 1
      if (swap < 0 || swap >= next.length) return prev;
      [next[idx], next[swap]] = [next[swap], next[idx]]
      return next
    })
    setSaved(false)
  }

  function WidgetCard({ w, inActive }: { w: DashboardWidget; inActive: boolean }) {
    const WIcon = WIDGET_ICONS[w.type]
    return (
      <div style={{
        padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)',
        border: `1px solid ${inActive ? 'var(--color-primary)' : 'var(--color-border-subtle)'}`,
        background: inActive ? 'var(--color-bg-elevated)' : 'var(--color-bg-base)',
        display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
      }}>
        {inActive && <GripVertical size={14} color="var(--color-text-muted)" />}
        <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: inActive ? 'rgba(108,99,255,0.15)' : 'var(--color-bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <WIcon size={15} color={inActive ? 'var(--color-primary-light)' : 'var(--color-text-muted)'} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          {inActive ? (
            <input className="input" value={w.title} onChange={e => updateWidget(w.id, { title: e.target.value })}
              style={{ fontSize: 'var(--text-sm)', padding: '2px 6px', height: 28, marginBottom: 2 }} />
          ) : (
            <div style={{ fontWeight: 500, fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>{w.title}</div>
          )}
          <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 2 }}>
            <span style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>{WIDGET_LABELS[w.type]}</span>
            {inActive && (
              <select value={w.size} onChange={e => updateWidget(w.id, { size: e.target.value as DashboardWidget['size'] })}
                style={{ fontSize: 10, background: 'transparent', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer' }}>
                {(['sm', 'md', 'lg', 'xl'] as const).map(s => <option key={s} value={s}>{SIZE_LABELS[s]}</option>)}
              </select>
            )}
          </div>
        </div>
        {inActive && (
          <>
            <button onClick={() => moveWidget(w.id, 'up')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'var(--color-text-muted)' }}><ChevronUp size={13} /></button>
            <button onClick={() => moveWidget(w.id, 'down')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'var(--color-text-muted)' }}><ChevronDown size={13} /></button>
          </>
        )}
        <button onClick={() => toggle(w.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
          {inActive ? <EyeOff size={15} color="var(--color-error)" /> : <Eye size={15} color="var(--color-success)" />}
        </button>
      </div>
    )
  }

  return (
    <div>
      <SaveBar saved={saved} onSave={() => setSaved(true)} onReset={() => { setWidgets(INITIAL_WIDGETS); setSaved(true) }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Eye size={14} color="var(--color-success)" /><span>Widgets activos ({active.length})</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {active.length === 0 && <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', padding: 'var(--space-4)', textAlign: 'center' }}>No hay widgets activos</div>}
            {active.map(w => <WidgetCard key={w.id} w={w} inActive={true} />)}
          </div>
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <EyeOff size={14} color="var(--color-text-muted)" /><span>Widgets disponibles ({inactive.length})</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {inactive.length === 0 && <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', padding: 'var(--space-4)', textAlign: 'center' }}>Todos los widgets están activos</div>}
            {inactive.map(w => <WidgetCard key={w.id} w={w} inActive={false} />)}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Section: Module Configurator
// ─────────────────────────────────────────────────────────────
function ModuleConfigurator() {
  const [modules, setModules] = useState<ModuleConfig[]>(INITIAL_MODULE_CONFIG)
  const [saved, setSaved] = useState(true)

  function toggleModule(id: string) {
    setModules(prev => prev.map(m => m.id === id ? { ...m, active: !m.active } : m))
    setSaved(false)
  }

  function updateLabel(id: string, val: string) {
    setModules(prev => prev.map(m => m.id === id ? { ...m, customLabel: val } : m))
    setSaved(false)
  }

  function move(id: string, dir: 'up' | 'down') {
    setModules(prev => {
      const sorted = [...prev].sort((a, b) => a.order - b.order)
      const idx = sorted.findIndex(m => m.id === id)
      const swap = dir === 'up' ? idx - 1 : idx + 1
      if (swap < 0 || swap >= sorted.length) return prev;
      [sorted[idx].order, sorted[swap].order] = [sorted[swap].order, sorted[idx].order]
      return sorted
    })
    setSaved(false)
  }

  const sorted = [...modules].sort((a, b) => a.order - b.order)

  return (
    <div>
      <SaveBar saved={saved} onSave={() => setSaved(true)} onReset={() => { setModules(INITIAL_MODULE_CONFIG); setSaved(true) }} />
      <div className="card" style={{ padding: 'var(--space-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
          <Package size={15} color="var(--color-text-muted)" />
          <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>Módulos del sistema</span>
          <Badge variant="success">{modules.filter(m => m.active).length} activos</Badge>
          <Badge variant="muted">{modules.filter(m => !m.active).length} inactivos</Badge>
          <div style={{ marginLeft: 'auto', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
            <Info size={12} style={{ display: 'inline', marginRight: 4 }} />
            La etiqueta personalizada reemplaza el nombre en el menú
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          {sorted.map((m, idx) => (
            <div key={m.id} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-3)', borderRadius: 'var(--radius-md)',
              border: `1px solid ${m.active ? 'var(--color-border-default)' : 'var(--color-border-subtle)'}`,
              background: m.active ? 'var(--color-bg-elevated)' : 'var(--color-bg-base)',
              opacity: m.active ? 1 : 0.55,
            }}>
              <GripVertical size={14} color="var(--color-text-muted)" />
              <span style={{ width: 24, textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                {idx + 1}
              </span>
              <button onClick={() => toggleModule(m.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                {m.active
                  ? <ToggleRight size={22} color="var(--color-success)" />
                  : <ToggleLeft size={22} color="var(--color-text-muted)" />
                }
              </button>
              <span style={{ fontWeight: 500, fontSize: 'var(--text-sm)', width: 160 }}>{m.label}</span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', width: 120 }}>{m.path}</span>
              <div style={{ flex: 1 }}>
                <input className="input" placeholder={`Etiqueta personalizada (por defecto: "${m.label}")`}
                  value={m.customLabel} onChange={e => updateLabel(m.id, e.target.value)}
                  style={{ fontSize: 'var(--text-xs)', padding: '4px 8px', height: 30 }} />
              </div>
              {m.badge && <Badge variant="error">{m.badge}</Badge>}
              <div style={{ display: 'flex', gap: 2, flexShrink: 0 }}>
                <button onClick={() => move(m.id, 'up')} disabled={idx === 0} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'var(--color-text-muted)', opacity: idx === 0 ? 0.3 : 1 }}><ChevronUp size={13} /></button>
                <button onClick={() => move(m.id, 'down')} disabled={idx === sorted.length - 1} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'var(--color-text-muted)', opacity: idx === sorted.length - 1 ? 0.3 : 1 }}><ChevronDown size={13} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Section: Permission Matrix
// ─────────────────────────────────────────────────────────────
const ROLE_COLORS: Record<Role, string> = {
  admin: '#6C63FF', manager: '#00D4AA', sales_rep: '#F59E0B',
  finance: '#3B82F6', hr: '#EC4899', readonly: '#6B7280',
}

function PermissionMatrix() {
  const [roles, setRoles] = useState<RolePermissions[]>(INITIAL_ROLES)
  const [selectedRole, setSelectedRole] = useState<Role>('manager')
  const [saved, setSaved] = useState(true)

  const role = roles.find(r => r.role === selectedRole)!

  function togglePerm(mod: ModuleId, perm: Permission) {
    if (selectedRole === 'admin') return // admin always has all
    setRoles(prev => prev.map(r => {
      if (r.role !== selectedRole) return r
      return {
        ...r,
        permissions: {
          ...r.permissions,
          [mod]: { ...r.permissions[mod], [perm]: !r.permissions[mod][perm] },
        },
      }
    }))
    setSaved(false)
  }

  function setAllForModule(mod: ModuleId, value: boolean) {
    if (selectedRole === 'admin') return
    setRoles(prev => prev.map(r => {
      if (r.role !== selectedRole) return r
      return {
        ...r,
        permissions: {
          ...r.permissions,
          [mod]: { create: value, read: value, update: value, delete: value },
        },
      }
    }))
    setSaved(false)
  }

  const isAdmin = selectedRole === 'admin'

  return (
    <div>
      <SaveBar saved={saved} onSave={() => setSaved(true)} onReset={() => { setRoles(INITIAL_ROLES); setSaved(true) }} />
      {/* Role selector */}
      <div className="card" style={{ padding: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
        <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginBottom: 'var(--space-3)' }}>Seleccionar rol</div>
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          {roles.map(r => (
            <button key={r.role} onClick={() => setSelectedRole(r.role)}
              style={{
                padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-full)',
                border: `2px solid ${selectedRole === r.role ? ROLE_COLORS[r.role] : 'var(--color-border-default)'}`,
                background: selectedRole === r.role ? `${ROLE_COLORS[r.role]}18` : 'transparent',
                color: selectedRole === r.role ? ROLE_COLORS[r.role] : 'var(--color-text-secondary)',
                fontWeight: selectedRole === r.role ? 700 : 400,
                fontSize: 'var(--text-sm)', cursor: 'pointer',
              }}>
              <Shield size={12} style={{ display: 'inline', marginRight: 6 }} />
              {r.label}
            </button>
          ))}
        </div>
        {isAdmin && (
          <div style={{ marginTop: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--color-warning)' }}>
            <AlertTriangle size={13} /><span>El rol Administrador siempre tiene acceso completo y no es editable.</span>
          </div>
        )}
      </div>

      {/* Matrix */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--color-bg-elevated)' }}>
              <th style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--text-sm)', fontWeight: 600, borderBottom: '1px solid var(--color-border-subtle)' }}>
                Módulo
              </th>
              {PERMISSIONS.map(p => (
                <th key={p} style={{ padding: 'var(--space-3)', textAlign: 'center', fontSize: 'var(--text-sm)', fontWeight: 600, borderBottom: '1px solid var(--color-border-subtle)', width: 80 }}>
                  <div>{PERM_LABELS[p]}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontWeight: 400 }}>
                    {p === 'create' ? 'Crear' : p === 'read' ? 'Leer' : p === 'update' ? 'Editar' : 'Eliminar'}
                  </div>
                </th>
              ))}
              <th style={{ padding: 'var(--space-3)', textAlign: 'center', fontSize: 'var(--text-sm)', fontWeight: 600, borderBottom: '1px solid var(--color-border-subtle)', width: 100 }}>
                Acceso total
              </th>
            </tr>
          </thead>
          <tbody>
            {MODULES_LIST.map((mod, idx) => {
              const perms = role.permissions[mod]
              const allGranted = PERMISSIONS.every(p => perms[p])
              const noneGranted = PERMISSIONS.every(p => !perms[p])
              return (
                <tr key={mod} style={{ borderBottom: '1px solid var(--color-border-subtle)', background: idx % 2 === 0 ? 'var(--color-surface)' : 'var(--color-bg-base)' }}>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--text-sm)', fontWeight: 500 }}>
                    {MODULE_LABELS[mod]}
                  </td>
                  {PERMISSIONS.map(p => (
                    <td key={p} style={{ textAlign: 'center', padding: 'var(--space-2)' }}>
                      <button
                        onClick={() => togglePerm(mod, p)}
                        disabled={isAdmin}
                        style={{
                          width: 28, height: 28, borderRadius: 'var(--radius-md)',
                          border: `2px solid ${perms[p] ? ROLE_COLORS[role.role] : 'var(--color-border-default)'}`,
                          background: perms[p] ? `${ROLE_COLORS[role.role]}20` : 'transparent',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: isAdmin ? 'default' : 'pointer', margin: '0 auto',
                        }}>
                        {perms[p] && <Check size={14} color={ROLE_COLORS[role.role]} />}
                      </button>
                    </td>
                  ))}
                  <td style={{ textAlign: 'center', padding: 'var(--space-2)' }}>
                    {!isAdmin && (
                      <button
                        onClick={() => setAllForModule(mod, !allGranted)}
                        style={{
                          fontSize: 'var(--text-xs)', padding: '3px 10px',
                          borderRadius: 'var(--radius-full)',
                          border: `1px solid ${allGranted ? ROLE_COLORS[role.role] : 'var(--color-border-default)'}`,
                          background: allGranted ? `${ROLE_COLORS[role.role]}18` : 'transparent',
                          color: allGranted ? ROLE_COLORS[role.role] : 'var(--color-text-muted)',
                          cursor: 'pointer', fontWeight: 600,
                        }}>
                        {allGranted ? 'Quitar todo' : noneGranted ? 'Dar todo' : 'Dar todo'}
                      </button>
                    )}
                    {isAdmin && <Check size={16} color={ROLE_COLORS['admin']} style={{ margin: '0 auto' }} />}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────
export default function AppBuilder() {
  const tabs = [
    { id: 'forms',      label: 'Form Builder',        icon: <Type size={14} /> },
    { id: 'views',      label: 'View Designer',        icon: <Table2 size={14} /> },
    { id: 'workflows',  label: 'Workflow Builder',     icon: <Workflow size={14} /> },
    { id: 'dashboard',  label: 'Dashboard Builder',    icon: <LayoutDashboard size={14} /> },
    { id: 'modules',    label: 'Module Configurator',  icon: <Package size={14} /> },
    { id: 'permissions',label: 'Permisos',             icon: <Shield size={14} /> },
  ]

  const [activeTab, setActiveTab] = useState('forms')

  return (
    <div>
      {/* Page header */}
      <div className="page-header">
        <div className="page-title-block">
          <div className="flex items-center gap-3">
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'rgba(108,99,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Wrench size={20} color="var(--color-primary-light)" />
            </div>
            <div>
              <h1 className="page-title">App Composer</h1>
              <p className="page-subtitle">Configura el sistema para cada cliente sin tocar código fuente</p>
            </div>
          </div>
        </div>
        <div className="page-actions">
          <div style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)',
            background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.2)',
          }}>
            <UserCheck size={13} color="var(--color-accent)" />
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-accent)', fontWeight: 600 }}>
              Solo implementadores
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: 'var(--space-5)' }}>
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      </div>

      {activeTab === 'forms'       && <FormBuilder />}
      {activeTab === 'views'       && <ViewDesigner />}
      {activeTab === 'workflows'   && <WorkflowBuilder />}
      {activeTab === 'dashboard'   && <DashboardBuilderSection />}
      {activeTab === 'modules'     && <ModuleConfigurator />}
      {activeTab === 'permissions' && <PermissionMatrix />}
    </div>
  )
}
