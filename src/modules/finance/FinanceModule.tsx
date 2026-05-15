import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, ComposedChart, ReferenceLine,
} from 'recharts';
import {
  DollarSign, FileText, TrendingUp, TrendingDown, CreditCard,
  Building2, Scale, Plus, X, AlertCircle, CheckCircle,
  Clock, Ban, ChevronDown, Send, Eye,
} from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────────
type InvoiceStatus = 'Borrador' | 'Enviada' | 'Pagada' | 'Vencida' | 'Cancelada';
type APStatus = 'Pendiente' | 'Aprobada' | 'Pagada' | 'Vencida';

interface Invoice {
  id: string;
  invoiceNum: string;
  customer: string;
  date: string;
  dueDate: string;
  amount: number;
  status: InvoiceStatus;
  cfdi: string;
}

interface AREntry {
  customer: string;
  balance: number;
  d0_30: number;
  d31_60: number;
  d61_90: number;
  d90plus: number;
  lastContact: string;
}

interface APEntry {
  vendor: string;
  invoiceNum: string;
  amount: number;
  dueDate: string;
  status: APStatus;
  category: string;
}

interface GLEntry {
  date: string;
  description: string;
  account: string;
  debit: number;
  credit: number;
  balance: number;
}

// ── Mock Data ─────────────────────────────────────────────────────
const invoices: Invoice[] = [
  { id: 'I001', invoiceNum: 'FAC-2026-0412', customer: 'Cementos Norte SA', date: '2026-05-01', dueDate: '2026-05-31', amount: 485000, status: 'Enviada', cfdi: 'A-UUID-4412' },
  { id: 'I002', invoiceNum: 'FAC-2026-0411', customer: 'Logística Express', date: '2026-04-20', dueDate: '2026-05-20', amount: 230000, status: 'Pagada', cfdi: 'A-UUID-4411' },
  { id: 'I003', invoiceNum: 'FAC-2026-0410', customer: 'Auto Parts MX', date: '2026-04-15', dueDate: '2026-05-15', amount: 178000, status: 'Vencida', cfdi: 'A-UUID-4410' },
  { id: 'I004', invoiceNum: 'FAC-2026-0409', customer: 'FabriTex SA', date: '2026-04-10', dueDate: '2026-05-10', amount: 95000, status: 'Pagada', cfdi: 'A-UUID-4409' },
  { id: 'I005', invoiceNum: 'FAC-2026-0413', customer: 'Distribuidora Pacífico', date: '2026-05-08', dueDate: '2026-06-07', amount: 342000, status: 'Borrador', cfdi: '' },
  { id: 'I006', invoiceNum: 'FAC-2026-0408', customer: 'Muebles Premium', date: '2026-04-05', dueDate: '2026-05-05', amount: 67000, status: 'Cancelada', cfdi: 'A-UUID-4408' },
  { id: 'I007', invoiceNum: 'FAC-2026-0414', customer: 'Tech Solutions MX', date: '2026-05-10', dueDate: '2026-06-09', amount: 560000, status: 'Enviada', cfdi: 'A-UUID-4414' },
];

const arEntries: AREntry[] = [
  { customer: 'Cementos Norte SA', balance: 685000, d0_30: 485000, d31_60: 200000, d61_90: 0, d90plus: 0, lastContact: '2026-05-12' },
  { customer: 'Auto Parts MX', balance: 310000, d0_30: 0, d31_60: 132000, d61_90: 178000, d90plus: 0, lastContact: '2026-05-08' },
  { customer: 'Tech Solutions MX', balance: 560000, d0_30: 560000, d31_60: 0, d61_90: 0, d90plus: 0, lastContact: '2026-05-11' },
  { customer: 'Construcciones GDL', balance: 420000, d0_30: 0, d31_60: 0, d61_90: 250000, d90plus: 170000, lastContact: '2026-04-30' },
  { customer: 'Distribuidora Costa', balance: 190000, d0_30: 190000, d31_60: 0, d61_90: 0, d90plus: 0, lastContact: '2026-05-13' },
];

const apEntries: APEntry[] = [
  { vendor: 'Microsoft México', invoiceNum: 'MS-26-00412', amount: 85000, dueDate: '2026-05-25', status: 'Aprobada', category: 'Tecnología' },
  { vendor: 'Seguros Nacional', invoiceNum: 'SN-26-0098', amount: 145000, dueDate: '2026-05-20', status: 'Pendiente', category: 'Seguros' },
  { vendor: 'Renta Oficinas GDL', invoiceNum: 'RO-26-05', amount: 62000, dueDate: '2026-05-01', status: 'Pagada', category: 'Inmuebles' },
  { vendor: 'Transportes Exprés', invoiceNum: 'TE-26-1145', amount: 38000, dueDate: '2026-04-30', status: 'Vencida', category: 'Logística' },
  { vendor: 'Papelería Industrial', invoiceNum: 'PI-26-0456', amount: 15000, dueDate: '2026-06-01', status: 'Pendiente', category: 'Suministros' },
  { vendor: 'AWS Cloud Services', invoiceNum: 'AWS-26-0512', amount: 42000, dueDate: '2026-05-28', status: 'Aprobada', category: 'Tecnología' },
];

const glEntries: GLEntry[] = [
  { date: '2026-05-14', description: 'Cobro FAC-2026-0411', account: '1100 - Bancos', debit: 230000, credit: 0, balance: 4850000 },
  { date: '2026-05-13', description: 'Pago nómina quincenal', account: '2100 - Nómina por pagar', debit: 0, credit: 380000, balance: 4620000 },
  { date: '2026-05-12', description: 'Emisión FAC-2026-0413', account: '1200 - Cuentas por cobrar', debit: 342000, credit: 0, balance: 5000000 },
  { date: '2026-05-10', description: 'Compra suministros', account: '5100 - Gastos operativos', debit: 0, credit: 15000, balance: 4658000 },
  { date: '2026-05-08', description: 'Pago proveedor Microsoft', account: '2200 - Cuentas por pagar', debit: 0, credit: 85000, balance: 4673000 },
  { date: '2026-05-05', description: 'Cobro FAC-2026-0409', account: '1100 - Bancos', debit: 95000, credit: 0, balance: 4758000 },
  { date: '2026-05-01', description: 'Renta oficinas mayo', account: '5200 - Arrendamiento', debit: 0, credit: 62000, balance: 4663000 },
];

const revenueData = [
  { mes: 'Ene', revenue: 2100000, gastos: 1450000 },
  { mes: 'Feb', revenue: 2450000, gastos: 1620000 },
  { mes: 'Mar', revenue: 3200000, gastos: 1890000 },
  { mes: 'Abr', revenue: 2800000, gastos: 1710000 },
  { mes: 'May', revenue: 3100000, gastos: 1950000 },
];

const cashflowData = [
  { name: 'Inicio', value: 4200000, type: 'total' },
  { name: 'Cobros', value: 1150000, type: 'positive' },
  { name: 'Nómina', value: -760000, type: 'negative' },
  { name: 'Proveedores', value: -420000, type: 'negative' },
  { name: 'Impuestos', value: -180000, type: 'negative' },
  { name: 'Otros', value: -95000, type: 'negative' },
  { name: 'Fin', value: 3895000, type: 'total' },
];

// ── Helpers ───────────────────────────────────────────────────────
const fmtMXN = (n: number) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(n);

const invoiceStatusBadge = (status: InvoiceStatus) => {
  const map: Record<InvoiceStatus, [string, JSX.Element]> = {
    Borrador: ['badge-muted', <FileText size={10} />],
    Enviada: ['badge-info', <Send size={10} />],
    Pagada: ['badge-success', <CheckCircle size={10} />],
    Vencida: ['badge-error', <AlertCircle size={10} />],
    Cancelada: ['badge-warning', <Ban size={10} />],
  };
  const [cls, icon] = map[status];
  return <span className={`badge ${cls}`}>{icon} {status}</span>;
};

const apStatusBadge = (status: APStatus) => {
  const map: Record<APStatus, string> = {
    Pendiente: 'badge-warning', Aprobada: 'badge-info', Pagada: 'badge-success', Vencida: 'badge-error',
  };
  return <span className={`badge ${map[status]}`}>{status}</span>;
};

// ── Tab: Dashboard Financiero ─────────────────────────────────────
function DashboardTab() {
  const kpis = [
    { label: 'Revenue (MTD)', value: '$3.1M', change: +10.7, icon: <DollarSign size={20} />, color: 'var(--color-success)', bg: 'var(--color-success-muted)' },
    { label: 'Cuentas por Cobrar', value: '$2.17M', change: +4.2, icon: <TrendingUp size={20} />, color: 'var(--color-accent)', bg: 'var(--color-accent-muted)' },
    { label: 'Cuentas por Pagar', value: '$387K', change: -8.1, icon: <TrendingDown size={20} />, color: 'var(--color-warning)', bg: 'var(--color-warning-muted)' },
    { label: 'Flujo de Caja Neto', value: '$1.42M', change: +6.3, icon: <CreditCard size={20} />, color: 'var(--color-info)', bg: 'var(--color-info-muted)' },
    { label: 'EBITDA Estimado', value: '$1.15M', change: +15.2, icon: <Scale size={20} />, color: 'var(--color-purple)', bg: 'var(--color-purple-muted)' },
    { label: 'DSO (Días)', value: '34', change: -2, icon: <Clock size={20} />, color: 'var(--color-primary)', bg: 'var(--color-primary-muted)' },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* KPIs */}
      <div className="stat-row stat-row-3" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        {kpis.map(k => (
          <div key={k.label} className="kpi-card" style={{ '--kpi-accent-color': k.color, '--kpi-bg-color': k.bg } as React.CSSProperties}>
            <div className="flex justify-between items-start">
              <div className="kpi-icon-wrapper">{k.icon}</div>
              <span className={`kpi-change ${k.change >= 0 ? 'kpi-change-up' : 'kpi-change-down'}`}>
                {k.change >= 0 ? '↑' : '↓'} {Math.abs(k.change)}%
              </span>
            </div>
            <div>
              <div className="kpi-value num">{k.value}</div>
              <div className="kpi-label">{k.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid" style={{ gridTemplateColumns: '1.5fr 1fr', gap: 'var(--space-6)' }}>
        <div className="card">
          <div className="card-header">
            <span className="font-semi">Revenue vs Gastos</span>
            <span className="badge badge-primary">2026</span>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" />
                <XAxis dataKey="mes" tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={v => `$${(v / 1000000).toFixed(1)}M`} tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(v: number) => fmtMXN(v)}
                  contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: '8px' }}
                />
                <Legend wrapperStyle={{ fontSize: 11, color: 'var(--color-text-secondary)' }} />
                <Area type="monotone" dataKey="revenue" name="Revenue" fill="var(--color-primary-muted)" stroke="var(--color-primary)" strokeWidth={2} />
                <Bar dataKey="gastos" name="Gastos" fill="var(--color-error)" opacity={0.7} radius={[3, 3, 0, 0]} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cash Flow Waterfall */}
        <div className="card">
          <div className="card-header">
            <span className="font-semi">Cash Flow Waterfall</span>
            <span className="badge badge-accent">Mayo 2026</span>
          </div>
          <div className="card-body">
            <div className="flex flex-col gap-2">
              {cashflowData.map((item) => {
                const isTotal = item.type === 'total';
                const isPositive = item.value > 0;
                const color = isTotal ? 'var(--color-primary)' : isPositive ? 'var(--color-success)' : 'var(--color-error)';
                const absMax = 4200000;
                const barWidth = Math.round((Math.abs(item.value) / absMax) * 100);
                return (
                  <div key={item.name} className="flex items-center gap-3">
                    <span className="text-sm" style={{ width: 90, textAlign: 'right', flexShrink: 0 }}>{item.name}</span>
                    <div className="flex-1 flex items-center gap-2">
                      <div style={{ height: 20, width: `${barWidth}%`, minWidth: 4, background: color, borderRadius: 'var(--radius-sm)', opacity: isTotal ? 1 : 0.8 }} />
                    </div>
                    <span className="num text-sm font-semi" style={{ color, width: 90, textAlign: 'right', flexShrink: 0 }}>
                      {item.value > 0 ? '+' : ''}{fmtMXN(item.value)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* P&L Summary */}
      <div className="card">
        <div className="card-header">
          <span className="font-semi">P&L Resumen — Mayo 2026</span>
        </div>
        <div className="card-body">
          <div className="grid grid-4" style={{ gap: 'var(--space-4)' }}>
            {[
              { label: 'Ingresos Totales', value: '$3,100,000', color: 'var(--color-success)' },
              { label: 'Costo de Ventas', value: '$1,085,000', color: 'var(--color-error)' },
              { label: 'Utilidad Bruta', value: '$2,015,000', color: 'var(--color-accent)' },
              { label: 'Utilidad Neta', value: '$865,000', color: 'var(--color-primary)' },
            ].map(item => (
              <div key={item.label} style={{
                padding: 'var(--space-4)', background: 'var(--color-bg-elevated)',
                borderRadius: 'var(--radius-lg)', borderLeft: `3px solid ${item.color}`,
              }}>
                <div className="text-xs text-muted mb-2">{item.label}</div>
                <div className="text-xl font-bold num" style={{ color: item.color }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Tab: Facturación ──────────────────────────────────────────────
function FacturacionTab() {
  const [showModal, setShowModal] = useState(false);
  const [lineItems, setLineItems] = useState([{ desc: '', qty: 1, price: 0 }]);

  const addItem = () => setLineItems(prev => [...prev, { desc: '', qty: 1, price: 0 }]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          {['Todas', 'Borrador', 'Enviada', 'Pagada', 'Vencida'].map(f => (
            <button key={f} className="chip">{f}</button>
          ))}
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
          <Plus size={14} /> Nueva Factura
        </button>
      </div>

      {/* CFDI Notice */}
      <div style={{
        background: 'var(--color-info-muted)', border: '1px solid var(--color-info)',
        borderRadius: 'var(--radius-lg)', padding: 'var(--space-3) var(--space-4)',
        display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
      }}>
        <AlertCircle size={16} color="var(--color-info)" />
        <span className="text-sm">
          Sistema compatible con <strong>CFDI 4.0</strong> — SAT México. Timbrado y cancelación disponibles.
        </span>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Folio</th><th>Cliente</th><th>Fecha</th>
                <th>Vencimiento</th><th>Importe</th><th>CFDI</th><th>Estado</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(inv => (
                <tr key={inv.id}>
                  <td className="font-mono text-sm">{inv.invoiceNum}</td>
                  <td className="font-medium">{inv.customer}</td>
                  <td className="text-sm text-muted">{inv.date}</td>
                  <td className="text-sm" style={{ color: inv.status === 'Vencida' ? 'var(--color-error)' : undefined }}>{inv.dueDate}</td>
                  <td className="num font-semi">{fmtMXN(inv.amount)}</td>
                  <td>
                    {inv.cfdi ? (
                      <span className="badge badge-success"><CheckCircle size={10} /> Timbrada</span>
                    ) : (
                      <span className="badge badge-muted">Sin timbre</span>
                    )}
                  </td>
                  <td>{invoiceStatusBadge(inv.status)}</td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn btn-ghost btn-sm btn-icon"><Eye size={13} /></button>
                      {inv.status === 'Borrador' && (
                        <button className="btn btn-primary btn-sm"><Send size={12} /> Timbrar</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Invoice Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Nueva Factura — CFDI 4.0</h3>
              <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setShowModal(false)}><X size={16} /></button>
            </div>
            <div className="modal-body flex flex-col gap-4">
              <div className="grid grid-2" style={{ gap: 'var(--space-4)' }}>
                <div className="input-wrapper">
                  <label className="input-label">Cliente / RFC Receptor</label>
                  <input className="input" placeholder="Cementos Norte SA — CEN920415AB1" />
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Uso de CFDI</label>
                  <select className="input">
                    <option>G03 - Gastos en General</option>
                    <option>G01 - Adquisición de mercancias</option>
                    <option>I01 - Construcciones</option>
                    <option>P01 - Por definir</option>
                  </select>
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Fecha Emisión</label>
                  <input className="input" type="date" defaultValue="2026-05-15" />
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Fecha Vencimiento</label>
                  <input className="input" type="date" />
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Forma de Pago</label>
                  <select className="input">
                    <option>03 - Transferencia electrónica</option>
                    <option>01 - Efectivo</option>
                    <option>28 - Tarjeta de débito</option>
                    <option>99 - Por definir</option>
                  </select>
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Método de Pago</label>
                  <select className="input">
                    <option>PUE - Pago en una sola exhibición</option>
                    <option>PPD - Pago en parcialidades o diferido</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semi">Partidas / Conceptos</span>
                  <button className="btn btn-secondary btn-sm" onClick={addItem}><Plus size={12} /> Agregar</button>
                </div>
                <div className="table-wrapper">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Descripción</th><th>Clave SAT</th><th>Cantidad</th><th>Precio Unit.</th><th>IVA</th><th>Total</th><th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {lineItems.map((item, i) => (
                        <tr key={i}>
                          <td><input className="input input-sm" placeholder="Descripción del servicio" /></td>
                          <td><input className="input input-sm" placeholder="81111501" style={{ width: 90 }} /></td>
                          <td><input className="input input-sm" type="number" defaultValue={1} style={{ width: 60 }} /></td>
                          <td><input className="input input-sm" type="number" placeholder="0.00" style={{ width: 100 }} /></td>
                          <td><select className="input input-sm" style={{ width: 70 }}><option>16%</option><option>0%</option><option>8%</option></select></td>
                          <td className="num">$0.00</td>
                          <td>
                            <button className="btn btn-ghost btn-icon-sm" onClick={() => setLineItems(p => p.filter((_, j) => j !== i))}>
                              <X size={12} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}><FileText size={14} /> Guardar Borrador</button>
              <button className="btn btn-primary" onClick={() => setShowModal(false)}><Send size={14} /> Timbrar y Enviar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Tab: Cuentas por Cobrar ───────────────────────────────────────
function CxCTab() {
  const totalAR = arEntries.reduce((s, e) => s + e.balance, 0);
  const aging = [
    { label: '0–30 días', value: arEntries.reduce((s, e) => s + e.d0_30, 0), color: 'var(--color-success)' },
    { label: '31–60 días', value: arEntries.reduce((s, e) => s + e.d31_60, 0), color: 'var(--color-warning)' },
    { label: '61–90 días', value: arEntries.reduce((s, e) => s + e.d61_90, 0), color: 'var(--color-orange)' },
    { label: '+90 días', value: arEntries.reduce((s, e) => s + e.d90plus, 0), color: 'var(--color-error)' },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Aging Summary */}
      <div className="grid grid-4" style={{ gap: 'var(--space-4)' }}>
        {aging.map(a => (
          <div key={a.label} className="kpi-card" style={{ '--kpi-accent-color': a.color, '--kpi-bg-color': a.color + '22' } as React.CSSProperties}>
            <div className="kpi-icon-wrapper">
              <Clock size={18} style={{ color: a.color }} />
            </div>
            <div>
              <div className="kpi-value num" style={{ fontSize: 'var(--text-xl)' }}>{fmtMXN(a.value)}</div>
              <div className="kpi-label">{a.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* AR Chart */}
      <div className="card">
        <div className="card-header">
          <span className="font-semi">Distribución de Cartera ({fmtMXN(totalAR)} total)</span>
        </div>
        <div className="card-body">
          <div className="flex gap-4 flex-col">
            {aging.map(a => {
              const pct = totalAR > 0 ? Math.round((a.value / totalAR) * 100) : 0;
              return (
                <div key={a.label} className="flex items-center gap-3">
                  <span className="text-sm" style={{ width: 100, flexShrink: 0 }}>{a.label}</span>
                  <div className="flex-1 progress" style={{ height: 12 }}>
                    <div className="progress-bar" style={{ width: `${pct}%`, background: a.color }} />
                  </div>
                  <span className="num text-sm font-semi" style={{ color: a.color, width: 120, textAlign: 'right', flexShrink: 0 }}>{fmtMXN(a.value)} ({pct}%)</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AR Table */}
      <div className="card">
        <div className="card-header">
          <span className="font-semi">Cartera por Cliente</span>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Cliente</th><th>Saldo Total</th><th>0-30 días</th>
                <th>31-60 días</th><th>61-90 días</th><th>+90 días</th>
                <th>Último Contacto</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {arEntries.map((e, i) => (
                <tr key={i}>
                  <td className="font-medium">{e.customer}</td>
                  <td className="num font-semi">{fmtMXN(e.balance)}</td>
                  <td className="num" style={{ color: 'var(--color-success)' }}>{e.d0_30 > 0 ? fmtMXN(e.d0_30) : '—'}</td>
                  <td className="num" style={{ color: e.d31_60 > 0 ? 'var(--color-warning)' : undefined }}>{e.d31_60 > 0 ? fmtMXN(e.d31_60) : '—'}</td>
                  <td className="num" style={{ color: e.d61_90 > 0 ? 'var(--color-orange)' : undefined }}>{e.d61_90 > 0 ? fmtMXN(e.d61_90) : '—'}</td>
                  <td className="num" style={{ color: e.d90plus > 0 ? 'var(--color-error)' : undefined }}>{e.d90plus > 0 ? fmtMXN(e.d90plus) : '—'}</td>
                  <td className="text-sm text-muted">{e.lastContact}</td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn btn-secondary btn-sm">Cobrar</button>
                      <button className="btn btn-ghost btn-sm">Nota</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── Tab: Cuentas por Pagar ────────────────────────────────────────
function CxPTab() {
  const totalAP = apEntries.reduce((s, e) => s + e.amount, 0);
  const overdue = apEntries.filter(e => e.status === 'Vencida').reduce((s, e) => s + e.amount, 0);

  return (
    <div className="flex flex-col gap-6">
      {/* Summary */}
      <div className="grid grid-3" style={{ gap: 'var(--space-4)' }}>
        {[
          { label: 'Total por Pagar', value: fmtMXN(totalAP), color: 'var(--color-primary)' },
          { label: 'Vencido', value: fmtMXN(overdue), color: 'var(--color-error)' },
          { label: 'Por Vencer (7 días)', value: fmtMXN(230000), color: 'var(--color-warning)' },
        ].map(s => (
          <div key={s.label} style={{
            padding: 'var(--space-4)', background: 'var(--color-bg-surface)',
            border: `1px solid ${s.color}44`, borderRadius: 'var(--radius-xl)',
            borderLeft: `3px solid ${s.color}`,
          }}>
            <div className="text-xs text-muted mb-1">{s.label}</div>
            <div className="text-2xl font-bold num" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <span className="font-semi">Facturas de Proveedores</span>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> Registrar Factura</button>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Proveedor</th><th>Folio</th><th>Categoría</th>
                <th>Importe</th><th>Vencimiento</th><th>Estado</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {apEntries.map((e, i) => (
                <tr key={i}>
                  <td className="font-medium">{e.vendor}</td>
                  <td className="font-mono text-sm">{e.invoiceNum}</td>
                  <td><span className="badge badge-muted">{e.category}</span></td>
                  <td className="num font-semi">{fmtMXN(e.amount)}</td>
                  <td className="text-sm" style={{ color: e.status === 'Vencida' ? 'var(--color-error)' : undefined }}>{e.dueDate}</td>
                  <td>{apStatusBadge(e.status)}</td>
                  <td>
                    <div className="flex gap-2">
                      {e.status !== 'Pagada' && (
                        <button className="btn btn-accent btn-sm">Pagar</button>
                      )}
                      <button className="btn btn-ghost btn-sm">Ver</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── Tab: Libro Mayor ──────────────────────────────────────────────
function LibroMayorTab() {
  const accounts = [
    { code: '1100', name: 'Bancos', type: 'Activo', balance: 4850000 },
    { code: '1200', name: 'Cuentas por Cobrar', type: 'Activo', balance: 2165000 },
    { code: '2100', name: 'Nómina por Pagar', type: 'Pasivo', balance: 380000 },
    { code: '2200', name: 'Cuentas por Pagar', type: 'Pasivo', balance: 387000 },
    { code: '4000', name: 'Ingresos por Ventas', type: 'Ingreso', balance: 15800000 },
    { code: '5100', name: 'Costo de Ventas', type: 'Costo', balance: 5530000 },
    { code: '5200', name: 'Gastos Operativos', type: 'Gasto', balance: 3250000 },
  ];

  const typeColor = (type: string) => {
    const m: Record<string, string> = {
      Activo: 'badge-success', Pasivo: 'badge-error', Ingreso: 'badge-accent',
      Costo: 'badge-warning', Gasto: 'badge-orange',
    };
    return m[type] || 'badge-muted';
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Account Summary */}
      <div className="grid grid-2" style={{ gap: 'var(--space-6)' }}>
        <div className="card">
          <div className="card-header"><span className="font-semi">Catálogo de Cuentas</span></div>
          <div className="table-wrapper">
            <table className="table table-sm">
              <thead>
                <tr><th>Clave</th><th>Cuenta</th><th>Tipo</th><th>Saldo</th></tr>
              </thead>
              <tbody>
                {accounts.map(a => (
                  <tr key={a.code}>
                    <td className="font-mono text-sm">{a.code}</td>
                    <td className="font-medium">{a.name}</td>
                    <td><span className={`badge ${typeColor(a.type)}`}>{a.type}</span></td>
                    <td className="num font-semi">{fmtMXN(a.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><span className="font-semi">Entradas Recientes del Mayor</span></div>
          <div className="table-wrapper">
            <table className="table table-sm">
              <thead>
                <tr><th>Fecha</th><th>Descripción</th><th>Cargo</th><th>Abono</th></tr>
              </thead>
              <tbody>
                {glEntries.map((e, i) => (
                  <tr key={i}>
                    <td className="text-xs text-muted">{e.date}</td>
                    <td>
                      <div className="font-medium text-sm">{e.description}</div>
                      <div className="text-xs text-muted">{e.account}</div>
                    </td>
                    <td className="num text-sm" style={{ color: e.debit > 0 ? 'var(--color-success)' : undefined }}>
                      {e.debit > 0 ? fmtMXN(e.debit) : '—'}
                    </td>
                    <td className="num text-sm" style={{ color: e.credit > 0 ? 'var(--color-error)' : undefined }}>
                      {e.credit > 0 ? fmtMXN(e.credit) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main Module ────────────────────────────────────────────────────
const TABS = ['Dashboard Financiero', 'Facturación', 'Cuentas por Cobrar', 'Cuentas por Pagar', 'Libro Mayor'];
const TAB_ICONS = [
  <TrendingUp size={14} />, <FileText size={14} />, <TrendingUp size={14} />,
  <CreditCard size={14} />, <Building2 size={14} />,
];

export default function FinanceModule() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="page-title-block">
          <h2 className="page-title">Finanzas</h2>
          <p className="page-subtitle">Facturación CFDI, cartera y libro mayor</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary btn-sm"><ChevronDown size={14} /> Exportar</button>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> Nueva Factura</button>
        </div>
      </div>

      <div className="tabs">
        <div className="tab-list">
          {TABS.map((tab, i) => (
            <button key={tab} className={`tab-trigger ${activeTab === i ? 'active' : ''}`} onClick={() => setActiveTab(i)}>
              {TAB_ICONS[i]} {tab}
            </button>
          ))}
        </div>
        <div className="animate-fade-in">
          {activeTab === 0 && <DashboardTab />}
          {activeTab === 1 && <FacturacionTab />}
          {activeTab === 2 && <CxCTab />}
          {activeTab === 3 && <CxPTab />}
          {activeTab === 4 && <LibroMayorTab />}
        </div>
      </div>
    </div>
  );
}
