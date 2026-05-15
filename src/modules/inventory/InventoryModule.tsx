import { useState } from 'react'
import { Package, Plus, AlertCircle, TrendingDown, BarChart3, ShoppingCart } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { KPICard, Badge, Button, DataTable, SearchBar, Tabs, StatusBadge, Modal, FormField, formatCurrency, formatDate } from '@/components/ui'
import { mockInventoryItems } from '@/data/mockData'

const purchaseOrders = [
  { id: 'PO-001', number: 'OC-2025-041', vendor: 'Distribuidora Tech del Norte', date: '2025-05-12', items: 3, total: 186000, status: 'sent' },
  { id: 'PO-002', number: 'OC-2025-038', vendor: 'Comercializadora IT SA', date: '2025-05-01', items: 5, total: 94000, status: 'partial' },
  { id: 'PO-003', number: 'OC-2025-035', vendor: 'Microsoft México', date: '2025-04-20', items: 1, total: 270000, status: 'received' },
  { id: 'PO-004', number: 'OC-2025-042', vendor: 'Adobe Systems Inc.', date: '2025-05-14', items: 1, total: 70000, status: 'draft' },
]

const movementData = [
  { month: 'Ene', entradas: 42, salidas: 35 },
  { month: 'Feb', entradas: 38, salidas: 41 },
  { month: 'Mar', entradas: 55, salidas: 48 },
  { month: 'Abr', entradas: 29, salidas: 52 },
  { month: 'May', entradas: 47, salidas: 38 },
]

export default function InventoryModule() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('all')
  const [showNewItem, setShowNewItem] = useState(false)
  const [showNewPO, setShowNewPO] = useState(false)

  const lowStock = mockInventoryItems.filter(i => i.status === 'low_stock' || i.status === 'out_of_stock')
  const totalValue = mockInventoryItems.reduce((s, i) => s + i.stock * i.cost, 0)
  const categories = ['all', ...Array.from(new Set(mockInventoryItems.map(i => i.category)))]

  const filtered = mockInventoryItems.filter(i => {
    const ms = search === '' || i.name.toLowerCase().includes(search.toLowerCase()) || i.sku.toLowerCase().includes(search.toLowerCase())
    const mc = catFilter === 'all' || i.category === catFilter
    return ms && mc
  })

  const poStatusCfg: Record<string, { label: string; variant: 'success' | 'warning' | 'info' | 'muted' }> = {
    draft:    { label: 'Borrador',          variant: 'muted' },
    sent:     { label: 'Enviada',           variant: 'info' },
    partial:  { label: 'Recibida Parcial',  variant: 'warning' },
    received: { label: 'Recibida',          variant: 'success' },
    cancelled:{ label: 'Cancelada',         variant: 'muted' },
  }

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 size={14} /> },
    { id: 'products',  label: 'Productos & Almacén', icon: <Package size={14} /> },
    { id: 'po',        label: 'Órdenes de Compra', icon: <ShoppingCart size={14} /> },
  ]

  return (
    <div>
      <div className="page-header">
        <div className="page-title-block">
          <div className="flex items-center gap-3">
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'rgba(6,182,212,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Package size={20} color="var(--color-cyan)" />
            </div>
            <div>
              <h1 className="page-title">Inventario</h1>
              <p className="page-subtitle">Productos, almacén y órdenes de compra</p>
            </div>
          </div>
        </div>
        <div className="page-actions">
          <Button variant="secondary" icon={<ShoppingCart size={15} />} onClick={() => setShowNewPO(true)}>Nueva OC</Button>
          <Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowNewItem(true)}>Nuevo Producto</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="stat-row stat-row-4" style={{ marginBottom: 'var(--space-6)' }}>
        <KPICard title="SKUs Activos" value={mockInventoryItems.filter(i => i.stock > 0).length} change="+4" changeType="up" icon={<Package size={18} />} color="cyan" />
        <KPICard title="Valor de Inventario" value={formatCurrency(totalValue)} change="+2.1%" changeType="up" icon={<BarChart3 size={18} />} color="primary" />
        <KPICard title="Ítems Bajo Mínimo" value={lowStock.length} change="+3" changeType="down" icon={<AlertCircle size={18} />} color="error" />
        <KPICard title="OC Pendientes" value={purchaseOrders.filter(p => p.status === 'sent').length} change="0" changeType="neutral" icon={<ShoppingCart size={18} />} color="warning" />
      </div>

      {/* Low stock alert banner */}
      {lowStock.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3) var(--space-5)', background: 'var(--color-warning-muted)', border: '1px solid var(--color-warning)', borderRadius: 'var(--radius-xl)', marginBottom: 'var(--space-5)' }}>
          <AlertCircle size={16} color="var(--color-warning)" />
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-warning)', fontWeight: 500 }}>
            {lowStock.length} productos con stock bajo o agotado requieren atención
          </span>
          <button className="btn btn-ghost" style={{ marginLeft: 'auto', fontSize: 'var(--text-xs)', color: 'var(--color-warning)', padding: '2px 8px' }}>
            Ver alertas →
          </button>
        </div>
      )}

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab}>
        {/* ── DASHBOARD ── */}
        {activeTab === 'dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 'var(--space-6)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <div className="card">
                <div className="card-header">
                  <h3 style={{ fontWeight: 600 }}>Movimientos de Inventario</h3>
                  <Badge variant="muted">Últimos 5 meses</Badge>
                </div>
                <div className="card-body">
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={movementData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" />
                      <XAxis dataKey="month" tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 8 }} />
                      <Bar dataKey="entradas" name="Entradas" fill="var(--color-success)" radius={[3,3,0,0]} />
                      <Bar dataKey="salidas"  name="Salidas"  fill="var(--color-error)"   radius={[3,3,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="card">
                <div className="card-header"><h3 style={{ fontWeight: 600 }}>Valor por Categoría</h3></div>
                <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  {['Hardware', 'Software', 'Accesorios', 'Seguridad'].map((cat, i) => {
                    const items = mockInventoryItems.filter(ii => ii.category === cat)
                    const val = items.reduce((s, ii) => s + ii.stock * ii.cost, 0)
                    const pct = totalValue > 0 ? Math.round((val / totalValue) * 100) : 0
                    const colors = ['var(--color-primary)', 'var(--color-accent)', 'var(--color-orange)', 'var(--color-cyan)']
                    return (
                      <div key={cat}>
                        <div className="flex justify-between" style={{ marginBottom: 4 }}>
                          <span style={{ fontSize: 'var(--text-sm)' }}>{cat}</span>
                          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{formatCurrency(val)} <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>({pct}%)</span></span>
                        </div>
                        <div className="progress">
                          <div className="progress-bar" style={{ width: `${pct}%`, background: colors[i] }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Right panel — alerts + recent POs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div className="card">
                <div className="card-header">
                  <div className="flex items-center gap-2">
                    <AlertCircle size={15} color="var(--color-warning)" />
                    <h3 style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>Alertas de Stock</h3>
                  </div>
                </div>
                <div style={{ padding: 'var(--space-3)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  {lowStock.map(item => (
                    <div key={item.id} style={{ padding: 'var(--space-3)', background: item.status === 'out_of_stock' ? 'var(--color-error-muted)' : 'var(--color-warning-muted)', borderRadius: 'var(--radius-md)', border: `1px solid ${item.status === 'out_of_stock' ? 'rgba(239,68,68,0.2)' : 'rgba(245,158,11,0.2)'}` }}>
                      <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{item.name}</div>
                      <div style={{ fontSize: 'var(--text-xs)', marginTop: 2, display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--color-text-muted)' }}>{item.sku}</span>
                        <span style={{ color: item.status === 'out_of_stock' ? 'var(--color-error)' : 'var(--color-warning)', fontWeight: 600 }}>
                          {item.stock}/{item.minStock} uds.
                        </span>
                      </div>
                      <button className="btn btn-ghost" style={{ marginTop: 4, fontSize: 'var(--text-xs)', padding: '1px 6px', width: '100%' }}>
                        Crear orden de compra
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <div className="card-header"><h3 style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>Órdenes de Compra Recientes</h3></div>
                <div style={{ padding: 'var(--space-3)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  {purchaseOrders.slice(0, 4).map(po => {
                    const cfg = poStatusCfg[po.status] || { label: po.status, variant: 'muted' as const }
                    return (
                      <div key={po.id} style={{ padding: 'var(--space-3)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                        <div className="flex justify-between" style={{ marginBottom: 2 }}>
                          <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)', fontFamily: 'var(--font-mono)' }}>{po.number}</span>
                          <Badge variant={cfg.variant}>{cfg.label}</Badge>
                        </div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{po.vendor}</div>
                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-accent)', marginTop: 2 }}>{formatCurrency(po.total)}</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── PRODUCTS ── */}
        {activeTab === 'products' && (
          <div>
            <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
              <SearchBar value={search} onChange={setSearch} placeholder="Buscar por nombre o SKU..." />
              <div className="flex gap-2">
                {categories.map(c => (
                  <button key={c} onClick={() => setCatFilter(c)} className={`chip ${catFilter === c ? 'active' : ''}`} style={{ fontSize: 'var(--text-xs)' }}>
                    {c === 'all' ? 'Todos' : c}
                  </button>
                ))}
              </div>
            </div>
            <div className="card">
              <DataTable
                columns={[
                  { key: 'sku', label: 'SKU', render: r => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{r.sku}</span> },
                  { key: 'name', label: 'Producto', render: r => <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{r.name}</span> },
                  { key: 'category', label: 'Categoría', render: r => <Badge variant="muted">{r.category}</Badge> },
                  { key: 'stock', label: 'Stock', align: 'right', render: r => (
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontWeight: 700, color: r.status === 'out_of_stock' ? 'var(--color-error)' : r.status === 'low_stock' ? 'var(--color-warning)' : 'var(--color-success)' }}>{r.stock}</span>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}> / mín {r.minStock}</span>
                    </div>
                  )},
                  { key: 'cost', label: 'Costo Unit.', align: 'right', render: r => formatCurrency(r.cost) },
                  { key: 'totalValue', label: 'Valor Total', align: 'right', render: r => <span style={{ fontWeight: 600 }}>{formatCurrency(r.stock * r.cost)}</span> },
                  { key: 'location', label: 'Ubicación', render: r => <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{r.location}</span> },
                  { key: 'status', label: 'Estado', render: r => <StatusBadge status={r.status} /> },
                ]}
                data={filtered}
                keyField="id"
              />
            </div>
          </div>
        )}

        {/* ── PURCHASE ORDERS ── */}
        {activeTab === 'po' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 'var(--space-4)' }}>
              <Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowNewPO(true)}>Nueva Orden de Compra</Button>
            </div>
            <div className="card">
              <DataTable
                columns={[
                  { key: 'number', label: 'N° OC', render: r => <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{r.number}</span> },
                  { key: 'vendor', label: 'Proveedor' },
                  { key: 'date', label: 'Fecha', render: r => formatDate(r.date) },
                  { key: 'items', label: 'Artículos', align: 'right' },
                  { key: 'total', label: 'Total', align: 'right', render: r => <span style={{ fontWeight: 700 }}>{formatCurrency(r.total)}</span> },
                  { key: 'status', label: 'Estado', render: r => {
                    const cfg = poStatusCfg[r.status] || { label: r.status, variant: 'muted' as const }
                    return <Badge variant={cfg.variant}>{cfg.label}</Badge>
                  }},
                  { key: 'actions', label: '', render: r => (
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">Ver</Button>
                      {r.status === 'sent' && <Button variant="accent" size="sm">Recibir</Button>}
                    </div>
                  )},
                ]}
                data={purchaseOrders}
                keyField="id"
              />
            </div>
          </div>
        )}
      </Tabs>

      {/* Modals */}
      <Modal open={showNewItem} onClose={() => setShowNewItem(false)} title="Nuevo Producto" size="md"
        footer={<><Button variant="ghost" onClick={() => setShowNewItem(false)}>Cancelar</Button><Button variant="primary">Guardar</Button></>}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
          <div style={{ gridColumn: 'span 2' }}><FormField label="Nombre del Producto" required><input className="input" placeholder="Nombre descriptivo" /></FormField></div>
          <FormField label="SKU" required><input className="input" placeholder="SKU-0000" /></FormField>
          <FormField label="Categoría"><select className="input"><option>Hardware</option><option>Software</option><option>Accesorios</option><option>Seguridad</option></select></FormField>
          <FormField label="Stock Inicial"><input className="input" type="number" defaultValue={0} /></FormField>
          <FormField label="Stock Mínimo"><input className="input" type="number" defaultValue={5} /></FormField>
          <FormField label="Costo Unitario"><input className="input" type="number" placeholder="0.00" /></FormField>
          <FormField label="Ubicación"><input className="input" placeholder="Almacén A" /></FormField>
        </div>
      </Modal>

      <Modal open={showNewPO} onClose={() => setShowNewPO(false)} title="Nueva Orden de Compra" size="md"
        footer={<><Button variant="ghost" onClick={() => setShowNewPO(false)}>Cancelar</Button><Button variant="primary">Crear OC</Button></>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <FormField label="Proveedor" required><input className="input" placeholder="Nombre del proveedor" /></FormField>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
            <FormField label="Fecha de Emisión"><input className="input" type="date" /></FormField>
            <FormField label="Fecha Esperada Entrega"><input className="input" type="date" /></FormField>
          </div>
          <FormField label="Notas"><textarea className="input" rows={3} placeholder="Instrucciones especiales de entrega..." /></FormField>
        </div>
      </Modal>
    </div>
  )
}
