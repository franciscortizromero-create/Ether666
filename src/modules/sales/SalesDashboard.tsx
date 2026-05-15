import { useState } from 'react'
import { TrendingUp, Plus, Filter, DollarSign, Target, BarChart3, CheckSquare, AlertCircle, ArrowUpRight, Users } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts'
import { KPICard, Badge, Button, DataTable, SearchBar, Tabs, Avatar, ProgressBar, StatusBadge, Modal, FormField, formatCurrency, formatDate } from '@/components/ui'
import { mockOpportunities, mockAccounts, kpiMetrics, pipelineByStage } from '@/data/mockData'

const forecastData = [
  { month: 'Ene', cuota: 1100000, pipeline: 980000, commit: 820000, real: 980000 },
  { month: 'Feb', cuota: 1150000, pipeline: 1080000, commit: 950000, real: 1080000 },
  { month: 'Mar', cuota: 1200000, pipeline: 1390000, commit: 1180000, real: 1240000 },
  { month: 'Abr', cuota: 1250000, pipeline: 1290000, commit: 1050000, real: 1190000 },
  { month: 'May', cuota: 1300000, pipeline: 1450000, commit: 1100000, real: 0 },
  { month: 'Jun', cuota: 1350000, pipeline: 1200000, commit: 900000, real: 0 },
]

const salesOrdersMock = [
  { id: 'ORD-001', number: 'OV-2025-041', account: 'Grupo Industrial del Norte', date: '2025-05-12', amount: 255200, status: 'paid', invoiced: true },
  { id: 'ORD-002', number: 'OV-2025-039', account: 'Distribuidora Central', date: '2025-05-08', amount: 104690, status: 'paid', invoiced: true },
  { id: 'ORD-003', number: 'OV-2025-042', account: 'Farmacéutica del Bajío', date: '2025-05-14', amount: 198120, status: 'pending', invoiced: false },
  { id: 'ORD-004', number: 'OV-2025-038', account: 'TechSolutions México', date: '2025-04-30', amount: 65800, status: 'sent', invoiced: true },
  { id: 'ORD-005', number: 'OV-2025-035', account: 'Constructora Vértice', date: '2025-04-15', amount: 87000, status: 'overdue', invoiced: true },
  { id: 'ORD-006', number: 'OV-2025-043', account: 'Global Retail Partners', date: '2025-05-15', amount: 42000, status: 'pending', invoiced: false },
]

const stageOrder = ['Prospección', 'Calificación', 'Propuesta', 'Negociación', 'Cerrado Ganado', 'Cerrado Perdido']
const stageColors: Record<string, string> = {
  'Prospección':    '#5C6285',
  'Calificación':   '#3B82F6',
  'Propuesta':      '#F59E0B',
  'Negociación':    '#A855F7',
  'Cerrado Ganado': '#22C55E',
  'Cerrado Perdido':'#EF4444',
}

function ProbabilityBar({ value }: { value: number }) {
  const color = value >= 75 ? 'var(--color-success)' : value >= 40 ? 'var(--color-warning)' : 'var(--color-error)'
  return (
    <div className="flex items-center gap-2">
      <div style={{ flex: 1, height: 4, background: 'var(--color-bg-overlay)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
        <div style={{ width: `${value}%`, height: '100%', background: color, borderRadius: 'var(--radius-full)' }} />
      </div>
      <span style={{ fontSize: 'var(--text-xs)', color, fontWeight: 600, width: 32, textAlign: 'right' }}>{value}%</span>
    </div>
  )
}

export default function SalesDashboard() {
  const [activeTab, setActiveTab] = useState('pipeline')
  const [search, setSearch] = useState('')
  const [stageFilter, setStageFilter] = useState('all')
  const [showNewOpp, setShowNewOpp] = useState(false)
  const [selectedOpp, setSelectedOpp] = useState<typeof mockOpportunities[0] | null>(null)

  const openOpps = mockOpportunities.filter(o => !o.stage.includes('Cerrado'))
  const wonOpps  = mockOpportunities.filter(o => o.stage === 'Cerrado Ganado')
  const pipelineValue = openOpps.reduce((sum, o) => sum + (o.currency === 'USD' ? o.amount * 17 : o.amount), 0)
  const weightedPipeline = openOpps.reduce((sum, o) => sum + (o.currency === 'USD' ? o.amount * 17 : o.amount) * (o.probability / 100), 0)
  const wonRevenue = wonOpps.reduce((sum, o) => sum + (o.currency === 'USD' ? o.amount * 17 : o.amount), 0)

  const filteredOpps = mockOpportunities.filter(o => {
    const matchSearch = search === '' || o.name.toLowerCase().includes(search.toLowerCase()) || o.accountName.toLowerCase().includes(search.toLowerCase())
    const matchStage = stageFilter === 'all' || o.stage === stageFilter
    return matchSearch && matchStage
  })

  const oppsByStage: Record<string, typeof mockOpportunities> = {}
  stageOrder.forEach(s => { oppsByStage[s] = mockOpportunities.filter(o => o.stage === s) })

  const tabs = [
    { id: 'pipeline', label: 'Pipeline', icon: <BarChart3 size={14} /> },
    { id: 'opportunities', label: 'Oportunidades', icon: <TrendingUp size={14} /> },
    { id: 'orders', label: 'Órdenes de Venta', icon: <CheckSquare size={14} /> },
    { id: 'forecast', label: 'Pronóstico', icon: <Target size={14} /> },
  ]

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-title-block">
          <div className="flex items-center gap-3">
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'rgba(0,212,170,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingUp size={20} color="var(--color-accent)" />
            </div>
            <div>
              <h1 className="page-title">Ventas</h1>
              <p className="page-subtitle">Pipeline, oportunidades, órdenes y pronóstico</p>
            </div>
          </div>
        </div>
        <div className="page-actions">
          <Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowNewOpp(true)}>Nueva Oportunidad</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="stat-row stat-row-4" style={{ marginBottom: 'var(--space-6)' }}>
        <KPICard title="Pipeline Total" value={formatCurrency(pipelineValue)} change="+8.1%" changeType="up" icon={<DollarSign size={18} />} color="accent" />
        <KPICard title="Pipeline Ponderado" value={formatCurrency(weightedPipeline)} change="+5.4%" changeType="up" icon={<BarChart3 size={18} />} color="primary" />
        <KPICard title="Revenue Ganado (YTD)" value={formatCurrency(wonRevenue)} change="+22%" changeType="up" icon={<TrendingUp size={18} />} color="success" />
        <KPICard title="Tasa de Conversión" value={`${kpiMetrics.winRate.current}%`} change="+5.5pts" changeType="up" icon={<Target size={18} />} color="warning" />
      </div>

      {/* Pipeline stage summary bar */}
      <div className="card" style={{ marginBottom: 'var(--space-6)', padding: 'var(--space-4) var(--space-6)' }}>
        <div className="flex items-center gap-4" style={{ overflowX: 'auto', paddingBottom: 4 }}>
          {pipelineByStage.map(s => (
            <div key={s.stage} className="flex items-center gap-3" style={{ flexShrink: 0 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{s.stage}</div>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{s.count} · {formatCurrency(s.value)}</div>
              </div>
              {s !== pipelineByStage[pipelineByStage.length - 1] && <div style={{ width: 1, height: 32, background: 'var(--color-border-subtle)', marginLeft: 8 }} />}
            </div>
          ))}
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab}>
        {/* ── PIPELINE KANBAN ── */}
        {activeTab === 'pipeline' && (
          <div>
            <div className="pipeline-board">
              {stageOrder.map(stage => {
                const items = oppsByStage[stage] || []
                const stageTotal = items.reduce((sum, o) => sum + (o.currency === 'USD' ? o.amount * 17 : o.amount), 0)
                return (
                  <div key={stage} className="pipeline-col">
                    <div className="pipeline-col-header">
                      <div>
                        <div className="flex items-center gap-2">
                          <span style={{ width: 8, height: 8, borderRadius: '50%', background: stageColors[stage] }} />
                          <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{stage}</span>
                        </div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>
                          {items.length} deal{items.length !== 1 ? 's' : ''} · {formatCurrency(stageTotal)}
                        </div>
                      </div>
                      <span style={{ padding: '2px 8px', borderRadius: 'var(--radius-full)', background: `${stageColors[stage]}20`, color: stageColors[stage], fontSize: 'var(--text-xs)', fontWeight: 700 }}>
                        {items.length}
                      </span>
                    </div>
                    <div className="pipeline-col-body">
                      {items.length === 0 && (
                        <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                          Sin oportunidades
                        </div>
                      )}
                      {items.map(opp => (
                        <div key={opp.id} className="pipeline-card" onClick={() => setSelectedOpp(opp)}>
                          <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>{opp.name}</div>
                          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-3)' }}>{opp.accountName}</div>
                          <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-2)' }}>
                            <span style={{ fontWeight: 700, color: stageColors[stage] }}>
                              {formatCurrency(opp.amount, opp.currency)}
                            </span>
                            <Avatar name={opp.ownerName} size="xs" />
                          </div>
                          <ProbabilityBar value={opp.probability} />
                          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 'var(--space-2)' }}>
                            Cierre: {formatDate(opp.closeDate)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* ── OPPORTUNITIES TABLE ── */}
        {activeTab === 'opportunities' && (
          <div>
            <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
              <SearchBar value={search} onChange={setSearch} placeholder="Buscar oportunidades..." />
              <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                {['all', ...stageOrder].map(s => (
                  <button key={s} onClick={() => setStageFilter(s)}
                    className={`chip ${stageFilter === s ? 'active' : ''}`}
                    style={{ fontSize: 'var(--text-xs)' }}>
                    {s === 'all' ? 'Todas' : s}
                  </button>
                ))}
              </div>
            </div>
            <div className="card">
              <DataTable
                columns={[
                  { key: 'name', label: 'Oportunidad', render: (row) => (
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{row.name}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{row.accountName}</div>
                    </div>
                  )},
                  { key: 'stage', label: 'Etapa', render: (row) => (
                    <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, padding: '2px 8px', borderRadius: 'var(--radius-full)', background: `${stageColors[row.stage] || '#5C6285'}20`, color: stageColors[row.stage] || '#5C6285' }}>
                      {row.stage}
                    </span>
                  )},
                  { key: 'amount', label: 'Monto', align: 'right', render: (row) => (
                    <span style={{ fontWeight: 600 }}>{formatCurrency(row.amount, row.currency)}</span>
                  )},
                  { key: 'probability', label: 'Prob.', render: (row) => <ProbabilityBar value={row.probability} /> },
                  { key: 'closeDate', label: 'Cierre', render: (row) => formatDate(row.closeDate) },
                  { key: 'ownerName', label: 'Ejecutivo', render: (row) => (
                    <div className="flex items-center gap-2"><Avatar name={row.ownerName} size="xs" /><span style={{ fontSize: 'var(--text-xs)' }}>{row.ownerName}</span></div>
                  )},
                ]}
                data={filteredOpps}
                onRowClick={setSelectedOpp}
                keyField="id"
              />
            </div>
          </div>
        )}

        {/* ── SALES ORDERS ── */}
        {activeTab === 'orders' && (
          <div className="card">
            <div className="card-header">
              <h3 style={{ fontWeight: 600 }}>Órdenes de Venta</h3>
              <Button variant="primary" size="sm" icon={<Plus size={13} />}>Nueva Orden</Button>
            </div>
            <DataTable
              columns={[
                { key: 'number', label: 'N° Orden', render: r => <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 'var(--text-sm)' }}>{r.number}</span> },
                { key: 'account', label: 'Cliente' },
                { key: 'date', label: 'Fecha', render: r => formatDate(r.date) },
                { key: 'amount', label: 'Monto', align: 'right', render: r => <span style={{ fontWeight: 700 }}>{formatCurrency(r.amount)}</span> },
                { key: 'status', label: 'Estado', render: r => <StatusBadge status={r.status} /> },
                { key: 'invoiced', label: 'Facturado', render: r => r.invoiced ? <Badge variant="success">✓ Sí</Badge> : <Badge variant="muted">Pendiente</Badge> },
                { key: 'actions', label: '', render: () => <Button variant="ghost" size="sm">Ver</Button> },
              ]}
              data={salesOrdersMock}
            />
          </div>
        )}

        {/* ── FORECAST ── */}
        {activeTab === 'forecast' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <div className="stat-row stat-row-4">
              {[
                { label: 'Cuota Mayo', value: '$1.3M MXN', sub: 'Objetivo mensual', color: 'var(--color-primary)' },
                { label: 'Pipeline Mayo', value: '$1.45M MXN', sub: '111% de cuota', color: 'var(--color-accent)' },
                { label: 'Commit Mayo', value: '$1.1M MXN', sub: '85% de cuota', color: 'var(--color-warning)' },
                { label: 'Real YTD', value: '$12.4M MXN', sub: 'vs $11.8M YTD -1', color: 'var(--color-success)' },
              ].map((s, i) => (
                <div key={i} className="card" style={{ padding: 'var(--space-4)' }}>
                  <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginTop: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{s.sub}</div>
                </div>
              ))}
            </div>

            <div className="card">
              <div className="card-header">
                <h3 style={{ fontWeight: 600 }}>Cuota vs Pipeline vs Commit vs Real</h3>
                <div className="flex gap-3">
                  {[
                    { label: 'Cuota', color: '#5C6285' },
                    { label: 'Pipeline', color: '#6C63FF' },
                    { label: 'Commit', color: '#F59E0B' },
                    { label: 'Real', color: '#22C55E' },
                  ].map(l => (
                    <div key={l.label} className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: l.color }} />
                      {l.label}
                    </div>
                  ))}
                </div>
              </div>
              <div className="card-body">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={forecastData} barGap={2}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" />
                    <XAxis dataKey="month" tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000000).toFixed(1)}M`} />
                    <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 8 }} formatter={(v: number) => formatCurrency(v)} />
                    <Bar dataKey="cuota"    name="Cuota"    fill="#5C6285" radius={[2,2,0,0]} />
                    <Bar dataKey="pipeline" name="Pipeline" fill="#6C63FF" radius={[2,2,0,0]} />
                    <Bar dataKey="commit"   name="Commit"   fill="#F59E0B" radius={[2,2,0,0]} />
                    <Bar dataKey="real"     name="Real"     fill="#22C55E" radius={[2,2,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Forecast insight */}
            <div style={{ padding: 'var(--space-4)', background: 'linear-gradient(135deg, rgba(108,99,255,0.08), rgba(0,212,170,0.06))', border: '1px solid rgba(108,99,255,0.2)', borderRadius: 'var(--radius-xl)', display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
              <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-lg)', background: 'var(--color-primary-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <ArrowUpRight size={18} color="var(--color-primary-light)" />
              </div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>Predicción IA — Forecast Mayo 2025</div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                  Con el pipeline actual de $1.45M y 8 días hábiles restantes, la IA estima un <strong style={{ color: 'var(--color-primary-light)' }}>78% de probabilidad</strong> de alcanzar la cuota mensual.
                  Se recomienda priorizar las oportunidades <em>Suite ERP — GIN</em> ($480K, 75%) y <em>HR + Nómina — FB</em> ($180K, 80%) para maximizar el cierre.
                </p>
                <button className="btn btn-ghost" style={{ marginTop: 8, fontSize: 'var(--text-xs)', padding: '2px 8px', color: 'var(--color-primary-light)' }}>
                  Ver oportunidades prioritarias →
                </button>
              </div>
            </div>

            {/* Forecast table */}
            <div className="card">
              <div className="card-header"><h3 style={{ fontWeight: 600 }}>Detalle por Mes</h3></div>
              <DataTable
                columns={[
                  { key: 'month', label: 'Mes' },
                  { key: 'cuota', label: 'Cuota', align: 'right', render: r => formatCurrency(r.cuota) },
                  { key: 'pipeline', label: 'Pipeline', align: 'right', render: r => <span style={{ color: 'var(--color-primary-light)', fontWeight: 600 }}>{formatCurrency(r.pipeline)}</span> },
                  { key: 'commit', label: 'Commit', align: 'right', render: r => formatCurrency(r.commit) },
                  { key: 'real', label: 'Real', align: 'right', render: r => r.real > 0 ? <span style={{ color: r.real >= r.cuota ? 'var(--color-success)' : 'var(--color-warning)', fontWeight: 700 }}>{formatCurrency(r.real)}</span> : <span style={{ color: 'var(--color-text-muted)' }}>—</span> },
                  { key: 'pct', label: '% vs Cuota', align: 'right', render: r => {
                    if (!r.real) return <span style={{ color: 'var(--color-text-muted)' }}>—</span>
                    const pct = Math.round((r.real / r.cuota) * 100)
                    return <span style={{ fontWeight: 700, color: pct >= 100 ? 'var(--color-success)' : 'var(--color-warning)' }}>{pct}%</span>
                  }},
                ]}
                data={forecastData}
                keyField="month"
              />
            </div>
          </div>
        )}
      </Tabs>

      {/* Opportunity Detail Modal */}
      <Modal open={!!selectedOpp} onClose={() => setSelectedOpp(null)} title="Detalle de Oportunidad" size="md"
        footer={
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setSelectedOpp(null)}>Cerrar</Button>
            <Button variant="secondary">Editar</Button>
            <Button variant="primary" icon={<Plus size={14} />}>Crear Cotización</Button>
          </div>
        }
      >
        {selectedOpp && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
              {[
                { label: 'Cuenta', value: selectedOpp.accountName },
                { label: 'Etapa', value: selectedOpp.stage },
                { label: 'Monto', value: formatCurrency(selectedOpp.amount, selectedOpp.currency) },
                { label: 'Probabilidad', value: `${selectedOpp.probability}%` },
                { label: 'Cierre esperado', value: formatDate(selectedOpp.closeDate) },
                { label: 'Ejecutivo', value: selectedOpp.ownerName },
                { label: 'Fuente', value: selectedOpp.source || '—' },
                { label: 'Creada', value: formatDate(selectedOpp.createdAt) },
              ].map((f, i) => (
                <div key={i}>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 2 }}>{f.label}</div>
                  <div style={{ fontWeight: 600 }}>{f.value}</div>
                </div>
              ))}
            </div>
            {selectedOpp.description && (
              <div style={{ padding: 'var(--space-3)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 4 }}>Descripción</div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{selectedOpp.description}</p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* New Opportunity Modal */}
      <Modal open={showNewOpp} onClose={() => setShowNewOpp(false)} title="Nueva Oportunidad" size="md"
        footer={
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setShowNewOpp(false)}>Cancelar</Button>
            <Button variant="primary">Guardar Oportunidad</Button>
          </div>
        }
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
          <div style={{ gridColumn: 'span 2' }}>
            <FormField label="Nombre de la Oportunidad" required>
              <input className="input" placeholder="Ej: Suite ERP — Empresa XYZ" />
            </FormField>
          </div>
          <FormField label="Cuenta" required>
            <select className="input">
              <option value="">Seleccionar cuenta...</option>
              {mockAccounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </FormField>
          <FormField label="Etapa" required>
            <select className="input">
              {stageOrder.filter(s => !s.includes('Cerrado')).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </FormField>
          <FormField label="Monto Estimado" required>
            <input className="input" type="number" placeholder="0" />
          </FormField>
          <FormField label="Moneda">
            <select className="input"><option>MXN</option><option>USD</option></select>
          </FormField>
          <FormField label="Probabilidad (%)">
            <input className="input" type="number" min={0} max={100} placeholder="50" />
          </FormField>
          <FormField label="Fecha de Cierre Esperada" required>
            <input className="input" type="date" />
          </FormField>
        </div>
      </Modal>
    </div>
  )
}
