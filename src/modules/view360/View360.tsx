import { useState } from 'react'
import {
  Globe, Users, TrendingUp, Calculator, Megaphone,
  DollarSign, Package, FolderOpen, UserCheck, Sparkles,
  ChevronRight, Star, Phone, Mail, Calendar, Clock,
  AlertCircle, CheckCircle2, Target, BarChart3, Activity,
  FileText, ShoppingCart, ArrowUpRight, ArrowDownRight
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, RadarChart,
  Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts'
import { mockAccounts, mockOpportunities, mockInvoices, mockCampaigns, mockEmployees, mockProjects, kpiMetrics } from '@/data/mockData'

const revenueByMonth = [
  { mes: 'Ene', crm: 420, ventas: 680, marketing: 120, finanzas: 890 },
  { mes: 'Feb', crm: 380, ventas: 720, marketing: 145, finanzas: 920 },
  { mes: 'Mar', crm: 510, ventas: 810, marketing: 180, finanzas: 1050 },
  { mes: 'Abr', crm: 490, ventas: 760, marketing: 160, finanzas: 980 },
  { mes: 'May', crm: 620, ventas: 920, marketing: 210, finanzas: 1180 },
  { mes: 'Jun', crm: 580, ventas: 870, marketing: 195, finanzas: 1100 },
]

const healthRadar = [
  { module: 'CRM', score: 87 },
  { module: 'Ventas', score: 74 },
  { module: 'CPQ', score: 91 },
  { module: 'Marketing', score: 68 },
  { module: 'Finanzas', score: 95 },
  { module: 'Inventario', score: 82 },
  { module: 'RH', score: 79 },
  { module: 'Proyectos', score: 71 },
]

interface Entity {
  id: string
  name: string
  type: 'account' | 'contact' | 'opportunity' | 'invoice' | 'campaign' | 'project'
}

const searchableEntities: Entity[] = [
  ...mockAccounts.slice(0, 5).map(a => ({ id: a.id, name: a.name, type: 'account' as const })),
  ...mockOpportunities.slice(0, 5).map(o => ({ id: o.id, name: o.name, type: 'opportunity' as const })),
]

const moduleCards = [
  {
    id: 'crm', label: 'CRM', icon: Users, color: '#6C63FF', bgColor: 'rgba(108,99,255,0.1)',
    metrics: [
      { label: 'Cuentas activas', value: '48' },
      { label: 'Contactos', value: '124' },
      { label: 'Oportunidades abiertas', value: '23' },
    ],
    status: 'healthy', statusText: 'Operativo',
    alerts: ['2 oportunidades sin actividad >7 días'],
    trend: +12.4,
  },
  {
    id: 'sales', label: 'Ventas', icon: TrendingUp, color: '#00D4AA', bgColor: 'rgba(0,212,170,0.1)',
    metrics: [
      { label: 'Pipeline total', value: '$4.2M MXN' },
      { label: 'Cuota del mes', value: '76%' },
      { label: 'Deals cerrados', value: '9' },
    ],
    status: 'warning', statusText: 'Atención',
    alerts: ['Cuota mensual en riesgo — 24% restante, 8 días'],
    trend: +8.1,
  },
  {
    id: 'cpq', label: 'CPQ', icon: Calculator, color: '#F59E0B', bgColor: 'rgba(245,158,11,0.1)',
    metrics: [
      { label: 'Cotizaciones activas', value: '17' },
      { label: 'Valor cotizado', value: '$8.9M MXN' },
      { label: 'Pendientes aprobación', value: '4' },
    ],
    status: 'healthy', statusText: 'Operativo',
    alerts: [],
    trend: +22.7,
  },
  {
    id: 'marketing', label: 'Marketing', icon: Megaphone, color: '#EC4899', bgColor: 'rgba(236,72,153,0.1)',
    metrics: [
      { label: 'Campañas activas', value: '5' },
      { label: 'Leads del mes', value: '89' },
      { label: 'Costo por lead', value: '$340 MXN' },
    ],
    status: 'healthy', statusText: 'Operativo',
    alerts: ['Campaña Email Q2 con bajo CTR (1.2%)'],
    trend: +18.3,
  },
  {
    id: 'finance', label: 'Finanzas', icon: DollarSign, color: '#22C55E', bgColor: 'rgba(34,197,94,0.1)',
    metrics: [
      { label: 'Ingresos YTD', value: '$12.4M MXN' },
      { label: 'Facturas vencidas', value: '6' },
      { label: 'Flujo de caja', value: '+$1.8M' },
    ],
    status: 'healthy', statusText: 'Operativo',
    alerts: ['6 facturas vencidas por $340K MXN'],
    trend: +15.6,
  },
  {
    id: 'inventory', label: 'Inventario', icon: Package, color: '#06B6D4', bgColor: 'rgba(6,182,212,0.1)',
    metrics: [
      { label: 'SKUs activos', value: '234' },
      { label: 'Valor inventario', value: '$3.1M MXN' },
      { label: 'Ítems bajo mínimo', value: '8' },
    ],
    status: 'alert', statusText: 'Alerta',
    alerts: ['8 productos por debajo de stock mínimo', '3 órdenes de compra pendientes'],
    trend: -2.1,
  },
  {
    id: 'hr', label: 'Recursos Humanos', icon: UserCheck, color: '#A855F7', bgColor: 'rgba(168,85,247,0.1)',
    metrics: [
      { label: 'Empleados activos', value: '42' },
      { label: 'Rotación mensual', value: '2.1%' },
      { label: 'Vacantes abiertas', value: '3' },
    ],
    status: 'healthy', statusText: 'Operativo',
    alerts: [],
    trend: +3.2,
  },
  {
    id: 'projects', label: 'Proyectos', icon: FolderOpen, color: '#F97316', bgColor: 'rgba(249,115,22,0.1)',
    metrics: [
      { label: 'Proyectos activos', value: '12' },
      { label: 'En riesgo', value: '2' },
      { label: 'Avance promedio', value: '68%' },
    ],
    status: 'warning', statusText: 'Atención',
    alerts: ['2 proyectos con presupuesto superado'],
    trend: +5.7,
  },
]

const recentActivity = [
  { id: '1', type: 'opportunity', text: 'Nueva oportunidad creada: Grupo Industrial Monterrey', time: '5 min', module: 'CRM', icon: TrendingUp, color: '#6C63FF' },
  { id: '2', type: 'quote', text: 'Cotización COT-2024-089 aprobada por $480K MXN', time: '23 min', module: 'CPQ', icon: Calculator, color: '#F59E0B' },
  { id: '3', type: 'payment', text: 'Pago recibido: Tecnologías del Pacífico — $120K MXN', time: '1h', module: 'Finanzas', icon: DollarSign, color: '#22C55E' },
  { id: '4', type: 'lead', text: '5 nuevos leads de campaña "SaaS Q2 MX"', time: '2h', module: 'Marketing', icon: Megaphone, color: '#EC4899' },
  { id: '5', type: 'employee', text: 'Nuevo empleado: Ana Martínez — Ventas LATAM', time: '3h', module: 'RH', icon: UserCheck, color: '#A855F7' },
  { id: '6', type: 'stock', text: 'Alerta stock: SKU-1047 "Licencia Pro" por debajo del mínimo', time: '4h', module: 'Inventario', icon: Package, color: '#06B6D4' },
  { id: '7', type: 'project', text: 'Hito alcanzado: Proyecto "CRM Migración" — Fase 2 completada', time: '5h', module: 'Proyectos', icon: FolderOpen, color: '#F97316' },
  { id: '8', type: 'invoice', text: 'Factura FAC-2024-312 enviada a Constructora Vértice', time: '6h', module: 'Finanzas', icon: FileText, color: '#22C55E' },
]

const topCustomers = [
  { name: 'Grupo Industrial del Norte', revenue: '$2.4M MXN', opportunities: 4, health: 95, trend: 'up' },
  { name: 'TechSolutions México', revenue: '$1.8M MXN', opportunities: 3, health: 88, trend: 'up' },
  { name: 'Constructora Vértice', revenue: '$1.2M MXN', opportunities: 2, health: 72, trend: 'down' },
  { name: 'Farmacéutica del Bajío', revenue: '$980K MXN', opportunities: 5, health: 91, trend: 'up' },
  { name: 'Distribuidora Central', revenue: '$740K MXN', opportunities: 2, health: 65, trend: 'neutral' },
]

const aiInsights360 = [
  {
    id: '1', type: 'prediction',
    title: 'Forecast del mes: Alta probabilidad de cierre',
    text: 'Con base en la velocidad actual del pipeline, hay 78% de probabilidad de alcanzar la cuota mensual. Se recomienda priorizar 3 oportunidades en etapa Negociación.',
    confidence: 78,
    action: 'Ver pipeline',
  },
  {
    id: '2', type: 'alert',
    title: 'Riesgo de churn detectado',
    text: 'Constructora Vértice no ha tenido actividad en 18 días. El score de salud bajó de 88 a 72. Se recomienda contacto inmediato.',
    confidence: 84,
    action: 'Ver cuenta',
  },
  {
    id: '3', type: 'recommendation',
    title: 'Oportunidad de upsell identificada',
    text: 'TechSolutions México usa el 94% de su licencia actual. Momento ideal para presentar plan Enterprise con 40% más capacidad.',
    confidence: 91,
    action: 'Crear cotización',
  },
]

function StatusIndicator({ status }: { status: string }) {
  const cfg = {
    healthy: { color: 'var(--color-success)', label: 'Operativo' },
    warning: { color: 'var(--color-warning)', label: 'Atención' },
    alert:   { color: 'var(--color-error)', label: 'Alerta' },
  }[status] || { color: 'var(--color-text-muted)', label: status }

  return (
    <span className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: cfg.color, fontWeight: 600 }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.color, display: 'inline-block', boxShadow: `0 0 6px ${cfg.color}` }} />
      {cfg.label}
    </span>
  )
}

function ModuleCard({ mod }: { mod: typeof moduleCards[0] }) {
  const Icon = mod.icon
  return (
    <div className="card" style={{ padding: 'var(--space-4)' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-3)' }}>
        <div className="flex items-center gap-2">
          <div style={{
            width: 34, height: 34, borderRadius: 'var(--radius-lg)',
            background: mod.bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Icon size={17} color={mod.color} />
          </div>
          <span style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>{mod.label}</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusIndicator status={mod.status} />
          <span style={{
            fontSize: 'var(--text-xs)', fontWeight: 600,
            color: mod.trend >= 0 ? 'var(--color-success)' : 'var(--color-error)',
            background: mod.trend >= 0 ? 'var(--color-success-muted)' : 'var(--color-error-muted)',
            padding: '2px 6px', borderRadius: 'var(--radius-full)',
          }}>
            {mod.trend >= 0 ? '+' : ''}{mod.trend}%
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
        {mod.metrics.map((m, i) => (
          <div key={i} style={{ padding: 'var(--space-2)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
            <div style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: mod.color }}>{m.value}</div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>{m.label}</div>
          </div>
        ))}
      </div>

      {mod.alerts.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
          {mod.alerts.map((alert, i) => (
            <div key={i} className="flex items-center gap-2" style={{
              padding: 'var(--space-2) var(--space-3)',
              background: 'var(--color-warning-muted)',
              borderRadius: 'var(--radius-md)',
              fontSize: 'var(--text-xs)',
              color: 'var(--color-warning)',
            }}>
              <AlertCircle size={12} />
              {alert}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function View360() {
  const [selectedEntity, setSelectedEntity] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeView, setActiveView] = useState<'overview' | 'customer' | 'ai'>('overview')

  const totalAlerts = moduleCards.reduce((acc, m) => acc + m.alerts.length, 0)

  return (
    <div>
      <div className="page-header">
        <div className="page-title-block">
          <div className="flex items-center gap-3">
            <div style={{
              width: 40, height: 40, borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(135deg, var(--color-primary-muted), var(--color-accent-muted))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Globe size={22} color="var(--color-primary-light)" />
            </div>
            <div>
              <h1 className="page-title gradient-text">Vista 360° Empresarial</h1>
              <p className="page-subtitle">Visibilidad completa de todos los módulos en tiempo real</p>
            </div>
          </div>
        </div>
        <div className="page-actions">
          {totalAlerts > 0 && (
            <div className="flex items-center gap-2" style={{
              padding: 'var(--space-2) var(--space-4)',
              background: 'var(--color-warning-muted)',
              border: '1px solid var(--color-warning)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--text-sm)',
              color: 'var(--color-warning)',
              fontWeight: 600,
            }}>
              <AlertCircle size={14} />
              {totalAlerts} alertas activas
            </div>
          )}
          <div className="flex" style={{ background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border-default)', overflow: 'hidden' }}>
            {(['overview', 'customer', 'ai'] as const).map(view => (
              <button key={view} onClick={() => setActiveView(view)} className="btn" style={{
                borderRadius: 0, border: 'none',
                background: activeView === view ? 'var(--color-primary-muted)' : 'transparent',
                color: activeView === view ? 'var(--color-primary-light)' : 'var(--color-text-muted)',
                fontWeight: activeView === view ? 600 : 400,
                fontSize: 'var(--text-sm)',
              }}>
                {view === 'overview' ? '🏢 General' : view === 'customer' ? '👤 Clientes' : '🤖 IA Insights'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Global KPIs */}
      <div className="stat-row stat-row-4" style={{ marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Revenue YTD', value: '$12.4M MXN', change: '+15.6%', up: true, icon: DollarSign, color: '#22C55E' },
          { label: 'Pipeline Total', value: '$4.2M MXN', change: '+8.1%', up: true, icon: TrendingUp, color: '#6C63FF' },
          { label: 'Clientes Activos', value: '48', change: '+3 nuevos', up: true, icon: Users, color: '#00D4AA' },
          { label: 'Score Salud Global', value: '81/100', change: '+2pts', up: true, icon: Activity, color: '#F59E0B' },
        ].map((kpi, i) => {
          const Icon = kpi.icon
          return (
            <div key={i} className="kpi-card" style={{ '--kpi-accent-color': kpi.color, '--kpi-bg-color': `${kpi.color}20` } as React.CSSProperties}>
              <div className="flex items-center justify-between">
                <div className="kpi-icon-wrapper"><Icon size={20} /></div>
                <span className={`kpi-change ${kpi.up ? 'kpi-change-up' : 'kpi-change-down'}`}>
                  {kpi.up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                  {kpi.change}
                </span>
              </div>
              <div>
                <div className="kpi-value num">{kpi.value}</div>
                <div className="kpi-label">{kpi.label}</div>
              </div>
            </div>
          )
        })}
      </div>

      {activeView === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 'var(--space-6)' }}>
          {/* Main content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            {/* Revenue chart */}
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 600 }}>Actividad por Módulo</h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>Últimos 6 meses (en miles MXN)</p>
                </div>
                <div className="flex gap-3">
                  {[
                    { label: 'CRM', color: '#6C63FF' },
                    { label: 'Ventas', color: '#00D4AA' },
                    { label: 'Marketing', color: '#EC4899' },
                    { label: 'Finanzas', color: '#22C55E' },
                  ].map(l => (
                    <div key={l.label} className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: l.color }} />
                      {l.label}
                    </div>
                  ))}
                </div>
              </div>
              <div className="card-body">
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={revenueByMonth}>
                    <defs>
                      {[
                        { id: 'crm', color: '#6C63FF' },
                        { id: 'ventas', color: '#00D4AA' },
                        { id: 'marketing', color: '#EC4899' },
                        { id: 'finanzas', color: '#22C55E' },
                      ].map(g => (
                        <linearGradient key={g.id} id={g.id} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={g.color} stopOpacity={0.25} />
                          <stop offset="95%" stopColor={g.color} stopOpacity={0.02} />
                        </linearGradient>
                      ))}
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" />
                    <XAxis dataKey="mes" tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 'var(--radius-lg)' }} labelStyle={{ color: 'var(--color-text-primary)' }} />
                    <Area type="monotone" dataKey="crm" stroke="#6C63FF" strokeWidth={2} fill="url(#crm)" />
                    <Area type="monotone" dataKey="ventas" stroke="#00D4AA" strokeWidth={2} fill="url(#ventas)" />
                    <Area type="monotone" dataKey="marketing" stroke="#EC4899" strokeWidth={2} fill="url(#marketing)" />
                    <Area type="monotone" dataKey="finanzas" stroke="#22C55E" strokeWidth={2} fill="url(#finanzas)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Module cards grid */}
            <div>
              <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estado de Módulos</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
                {moduleCards.map(mod => <ModuleCard key={mod.id} mod={mod} />)}
              </div>
            </div>

            {/* Business Health Radar */}
            <div className="card">
              <div className="card-header">
                <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 600 }}>Salud Empresarial por Área</h3>
                <span className="badge badge-success">Score global: 81/100</span>
              </div>
              <div className="card-body">
                <ResponsiveContainer width="100%" height={280}>
                  <RadarChart data={healthRadar}>
                    <PolarGrid stroke="var(--color-border-subtle)" />
                    <PolarAngleAxis dataKey="module" tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }} />
                    <Radar name="Score" dataKey="score" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.15} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Right panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {/* AI Insights */}
            <div className="card">
              <div className="card-header">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} color="var(--color-primary-light)" />
                  <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600 }}>IA Insights</h3>
                </div>
              </div>
              <div className="card-body" style={{ padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {aiInsights360.map(insight => (
                  <div key={insight.id} style={{
                    padding: 'var(--space-3)',
                    background: 'linear-gradient(135deg, rgba(108,99,255,0.06), rgba(0,212,170,0.04))',
                    border: '1px solid rgba(108,99,255,0.15)',
                    borderRadius: 'var(--radius-lg)',
                  }}>
                    <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-1)' }}>
                      <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{insight.title}</span>
                      <span style={{
                        fontSize: 'var(--text-xs)', fontWeight: 700,
                        color: 'var(--color-primary-light)',
                        background: 'var(--color-primary-muted)',
                        padding: '1px 6px', borderRadius: 'var(--radius-full)',
                      }}>{insight.confidence}%</span>
                    </div>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: 'var(--space-2)' }}>
                      {insight.text}
                    </p>
                    <button className="btn btn-ghost" style={{ fontSize: 'var(--text-xs)', padding: '2px 8px' }}>
                      {insight.action} <ChevronRight size={10} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card" style={{ flex: 1 }}>
              <div className="card-header">
                <div className="flex items-center gap-2">
                  <Activity size={16} color="var(--color-text-muted)" />
                  <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600 }}>Actividad Reciente</h3>
                </div>
              </div>
              <div style={{ padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', overflowY: 'auto', maxHeight: 420 }}>
                {recentActivity.map((item, i) => {
                  const Icon = item.icon
                  return (
                    <div key={item.id} className="flex gap-3">
                      <div style={{
                        width: 30, height: 30, borderRadius: '50%', flexShrink: 0,
                        background: `${item.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Icon size={13} color={item.color} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-primary)', lineHeight: 1.4 }}>{item.text}</div>
                        <div className="flex items-center gap-2" style={{ marginTop: 3 }}>
                          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{item.time}</span>
                          <span style={{
                            fontSize: 'var(--text-xs)', color: item.color,
                            background: `${item.color}15`, padding: '1px 5px', borderRadius: 'var(--radius-full)',
                          }}>{item.module}</span>
                        </div>
                      </div>
                      {i < recentActivity.length - 1 && (
                        <div style={{ position: 'absolute', left: 47, width: 1, height: 20, background: 'var(--color-border-subtle)', marginTop: 30 }} />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeView === 'customer' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 'var(--space-6)' }}>
          <div>
            <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Top Clientes — Vista 360°</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {topCustomers.map((c, i) => (
                <div key={i} className="card" style={{ padding: 'var(--space-5)' }}>
                  <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-4)' }}>
                    <div className="flex items-center gap-3">
                      <div className="avatar avatar-md" style={{ background: `hsl(${i * 60}, 60%, 25%)`, color: `hsl(${i * 60}, 80%, 70%)` }}>
                        {c.name.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>{c.name}</div>
                        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>{c.opportunities} oportunidades activas</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: 'var(--text-lg)', color: 'var(--color-success)' }}>{c.revenue}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Revenue YTD</div>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
                    {[
                      { label: 'CRM Score', value: `${c.health}%`, good: c.health > 75 },
                      { label: 'NPS', value: c.health > 80 ? '8.2' : '6.1', good: c.health > 75 },
                      { label: 'Contactos', value: '4', good: true },
                      { label: 'Soporte', value: c.health > 80 ? '0 abiertos' : '2 abiertos', good: c.health > 75 },
                    ].map((m, j) => (
                      <div key={j} style={{ padding: 'var(--space-2)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                        <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', color: m.good ? 'var(--color-success)' : 'var(--color-warning)' }}>{m.value}</div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 'var(--space-3)' }}>
                    <div className="flex items-center justify-between" style={{ marginBottom: 4, fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                      <span>Salud de la relación</span>
                      <span style={{ fontWeight: 600 }}>{c.health}%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{
                        width: `${c.health}%`,
                        background: c.health > 80 ? 'var(--color-success)' : c.health > 60 ? 'var(--color-warning)' : 'var(--color-error)',
                      }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div className="card">
              <div className="card-header"><h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600 }}>Métricas de Clientes</h3></div>
              <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-3)' }}>
                {[
                  { label: 'CAC Promedio', value: '$4,200 MXN', icon: DollarSign },
                  { label: 'LTV Promedio', value: '$84,000 MXN', icon: TrendingUp },
                  { label: 'Retención', value: '94.2%', icon: CheckCircle2 },
                  { label: 'NPS Global', value: '7.8', icon: Star },
                ].map((m, i) => {
                  const Icon = m.icon
                  return (
                    <div key={i} style={{ padding: 'var(--space-3)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                      <Icon size={18} color="var(--color-primary-light)" style={{ marginBottom: 6, margin: '0 auto' }} />
                      <div style={{ fontWeight: 700, fontSize: 'var(--text-lg)', marginTop: 6 }}>{m.value}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{m.label}</div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="card">
              <div className="card-header"><h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600 }}>Acciones de Relación</h3></div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {[
                  { icon: Phone, label: 'Programar llamada de seguimiento', color: '#6C63FF', time: '5 min' },
                  { icon: Mail, label: 'Enviar propuesta personalizada', color: '#00D4AA', time: '10 min' },
                  { icon: Calendar, label: 'Agendar QBR con cliente top', color: '#F59E0B', time: 'Automático' },
                  { icon: Target, label: 'Identificar oportunidades de upsell', color: '#EC4899', time: 'IA' },
                ].map((a, i) => {
                  const Icon = a.icon
                  return (
                    <button key={i} className="btn btn-ghost" style={{ justifyContent: 'flex-start', gap: 'var(--space-3)', padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border-subtle)' }}>
                      <div style={{ width: 28, height: 28, borderRadius: 'var(--radius-md)', background: `${a.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={14} color={a.color} />
                      </div>
                      <span style={{ flex: 1, fontSize: 'var(--text-sm)', textAlign: 'left' }}>{a.label}</span>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{a.time}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeView === 'ai' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-6)' }}>
          {[
            {
              title: 'Predicción de Ingresos Q3 2025',
              confidence: 83,
              type: 'Predicción',
              color: '#6C63FF',
              items: [
                'Escenario optimista: $5.2M MXN',
                'Escenario base: $4.4M MXN',
                'Escenario conservador: $3.8M MXN',
                'Principal driver: pipeline de Enterprise',
              ],
            },
            {
              title: 'Oportunidades de Crecimiento',
              confidence: 77,
              type: 'Recomendación',
              color: '#00D4AA',
              items: [
                'Expandir verticales: manufactura y logística',
                'Lanzar plan Starter para SMB (< $500K MXN)',
                'Partners de canal en CDMX y MTY',
                'Campaña referral con clientes actuales',
              ],
            },
            {
              title: 'Análisis de Riesgo Operacional',
              confidence: 91,
              type: 'Alerta',
              color: '#EF4444',
              items: [
                'Stock crítico: 8 SKUs en nivel mínimo',
                'AR vencida: $340K MXN en 90+ días',
                '2 proyectos con presupuesto excedido',
                'Churn riesgo: 3 cuentas estratégicas',
              ],
            },
            {
              title: 'Automatizaciones Activas',
              confidence: 100,
              type: 'Automatización',
              color: '#F59E0B',
              items: [
                '12 leads asignados automáticamente hoy',
                '8 recordatorios de seguimiento enviados',
                '3 facturas generadas por regla',
                '1 alerta de stock disparada',
              ],
            },
          ].map((card, i) => (
            <div key={i} className="card" style={{ padding: 'var(--space-5)' }}>
              <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-4)' }}>
                <div className="flex items-center gap-2">
                  <Sparkles size={16} color={card.color} />
                  <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600 }}>{card.title}</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}>
                  <span style={{ fontSize: 'var(--text-xs)', color: card.color, fontWeight: 700 }}>{card.confidence}% confianza</span>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{card.type}</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {card.items.map((item, j) => (
                  <div key={j} className="flex items-start gap-2" style={{ padding: 'var(--space-2)', borderRadius: 'var(--radius-md)', background: 'var(--color-bg-elevated)' }}>
                    <span style={{ color: card.color, fontSize: 12, marginTop: 2 }}>▸</span>
                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 'var(--space-4)' }}>
                <div style={{ marginBottom: 6, fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Nivel de confianza</div>
                <div className="progress">
                  <div className="progress-bar" style={{ width: `${card.confidence}%`, background: card.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
