import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend, FunnelChart, Funnel, LabelList,
} from 'recharts';
import {
  Megaphone, Users, TrendingUp, Target, DollarSign, Mail, Share2,
  Calendar, Zap, Play, Pause, Plus, X, ChevronRight, Bot, Clock,
  TestTube, BarChart2, ArrowRight, CheckCircle, RefreshCw, Filter,
} from 'lucide-react';

// ── Types ────────────────────────────────────────────────────────
type CampaignType = 'Email' | 'Social' | 'Event' | 'Paid' | 'Content';
type CampaignStatus = 'Activa' | 'Pausada' | 'Completada' | 'Borrador';
type LeadStage = 'Nuevo' | 'Contactado' | 'Calificado' | 'No Calificado' | 'Convertido';

interface Campaign {
  id: string;
  name: string;
  type: CampaignType;
  status: CampaignStatus;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  leadsGenerated: number;
  revenueAttributed: number;
  ctr: number;
}

interface Lead {
  id: string;
  name: string;
  company: string;
  source: string;
  score: number;
  stage: LeadStage;
  assignedTo: string;
  assignedInitials: string;
  assignedColor: string;
  createdDate: string;
  email: string;
}

// ── Mock Data ────────────────────────────────────────────────────
const campaigns: Campaign[] = [
  { id: 'C001', name: 'Q2 Email Nurture', type: 'Email', status: 'Activa', startDate: '2026-04-01', endDate: '2026-06-30', budget: 45000, spent: 28000, leadsGenerated: 342, revenueAttributed: 1240000, ctr: 4.2 },
  { id: 'C002', name: 'LinkedIn B2B Campaign', type: 'Social', status: 'Activa', startDate: '2026-05-01', endDate: '2026-05-31', budget: 80000, spent: 52000, leadsGenerated: 187, revenueAttributed: 890000, ctr: 2.8 },
  { id: 'C003', name: 'Expo Manufactura 2026', type: 'Event', startDate: '2026-03-15', endDate: '2026-03-17', status: 'Completada', budget: 120000, spent: 118000, leadsGenerated: 521, revenueAttributed: 3200000, ctr: 0 },
  { id: 'C004', name: 'Google Ads Retargeting', type: 'Paid', status: 'Activa', startDate: '2026-04-15', endDate: '2026-07-15', budget: 60000, spent: 31000, leadsGenerated: 94, revenueAttributed: 520000, ctr: 3.5 },
  { id: 'C005', name: 'Blog SEO Q2', type: 'Content', status: 'Activa', startDate: '2026-04-01', endDate: '2026-06-30', budget: 25000, spent: 12000, leadsGenerated: 156, revenueAttributed: 380000, ctr: 6.1 },
  { id: 'C006', name: 'Webinar ERP Trends', type: 'Event', status: 'Borrador', startDate: '2026-06-10', endDate: '2026-06-10', budget: 35000, spent: 0, leadsGenerated: 0, revenueAttributed: 0, ctr: 0 },
];

const leads: Lead[] = [
  { id: 'L001', name: 'Roberto Alvarado', company: 'Cementos Norte', source: 'LinkedIn', score: 87, stage: 'Calificado', assignedTo: 'Ana García', assignedInitials: 'AG', assignedColor: '#6C63FF', createdDate: '2026-05-10', email: 'r.alvarado@cnorte.mx' },
  { id: 'L002', name: 'Patricia Sánchez', company: 'Logística Express', source: 'Webinar', score: 72, stage: 'Contactado', assignedTo: 'Carlos López', assignedInitials: 'CL', assignedColor: '#00D4AA', createdDate: '2026-05-09', email: 'p.sanchez@logex.mx' },
  { id: 'L003', name: 'Fernando Ruiz', company: 'Auto Parts MX', source: 'Email', score: 91, stage: 'Calificado', assignedTo: 'Ana García', assignedInitials: 'AG', assignedColor: '#6C63FF', createdDate: '2026-05-08', email: 'f.ruiz@autoparts.mx' },
  { id: 'L004', name: 'Alejandra Torres', company: 'FabriTex SA', source: 'Feria', score: 45, stage: 'Nuevo', assignedTo: 'Miguel Reyes', assignedInitials: 'MR', assignedColor: '#F59E0B', createdDate: '2026-05-11', email: 'a.torres@fabritex.mx' },
  { id: 'L005', name: 'Jorge Mendoza', company: 'Construcciones GDL', source: 'Google Ads', score: 33, stage: 'No Calificado', assignedTo: 'Carlos López', assignedInitials: 'CL', assignedColor: '#00D4AA', createdDate: '2026-05-07', email: 'j.mendoza@cgdl.mx' },
  { id: 'L006', name: 'Daniela Flores', company: 'Muebles Premium', source: 'LinkedIn', score: 95, stage: 'Convertido', assignedTo: 'Ana García', assignedInitials: 'AG', assignedColor: '#6C63FF', createdDate: '2026-04-28', email: 'd.flores@mueprem.mx' },
  { id: 'L007', name: 'Sergio Morales', company: 'Tech Solutions', source: 'Blog', score: 68, stage: 'Contactado', assignedTo: 'Miguel Reyes', assignedInitials: 'MR', assignedColor: '#F59E0B', createdDate: '2026-05-12', email: 's.morales@techsol.mx' },
  { id: 'L008', name: 'Laura Vega', company: 'Distribuidora Pacífico', source: 'Email', score: 80, stage: 'Calificado', assignedTo: 'Ana García', assignedInitials: 'AG', assignedColor: '#6C63FF', createdDate: '2026-05-06', email: 'l.vega@distpacifico.mx' },
];

const funnelData = [
  { name: 'Visitantes', value: 12400, fill: '#6C63FF' },
  { name: 'Leads', value: 1300, fill: '#8B85FF' },
  { name: 'MQL', value: 520, fill: '#00D4AA' },
  { name: 'SQL', value: 210, fill: '#F59E0B' },
  { name: 'Oportunidades', value: 88, fill: '#22C55E' },
  { name: 'Cerrados', value: 34, fill: '#06B6D4' },
];

const monthlyLeads = [
  { mes: 'Ene', leads: 210, mql: 84, sql: 38 },
  { mes: 'Feb', leads: 245, mql: 98, sql: 44 },
  { mes: 'Mar', leads: 521, mql: 208, sql: 93 },
  { mes: 'Abr', leads: 380, mql: 152, sql: 68 },
  { mes: 'May', leads: 420, mql: 168, sql: 75 },
];

const abTestData = [
  { name: 'Asunto A: "Aumenta tu ROI"', openRate: 28.4, ctr: 5.2, conversions: 47 },
  { name: 'Asunto B: "Solución para tu empresa"', openRate: 22.1, ctr: 3.8, conversions: 31 },
];

// ── Helper Components ─────────────────────────────────────────────
const fmt = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(1)}M` : n >= 1_000 ? `$${(n / 1_000).toFixed(0)}K` : `$${n}`;

const campaignTypeBadge = (type: CampaignType) => {
  const map: Record<CampaignType, string> = {
    Email: 'badge-info', Social: 'badge-purple', Event: 'badge-accent',
    Paid: 'badge-warning', Content: 'badge-success',
  };
  const icons: Record<CampaignType, JSX.Element> = {
    Email: <Mail size={10} />, Social: <Share2 size={10} />, Event: <Calendar size={10} />,
    Paid: <DollarSign size={10} />, Content: <BarChart2 size={10} />,
  };
  return <span className={`badge ${map[type]}`}>{icons[type]} {type}</span>;
};

const statusBadge = (status: CampaignStatus) => {
  const map: Record<CampaignStatus, string> = {
    Activa: 'badge-success', Pausada: 'badge-warning',
    Completada: 'badge-muted', Borrador: 'badge-orange',
  };
  return <span className={`badge ${map[status]}`}>{status}</span>;
};

const stageBadge = (stage: LeadStage) => {
  const map: Record<LeadStage, string> = {
    Nuevo: 'badge-info', Contactado: 'badge-primary', Calificado: 'badge-accent',
    'No Calificado': 'badge-error', Convertido: 'badge-success',
  };
  return <span className={`badge ${map[stage]}`}>{stage}</span>;
};

const scoreColor = (score: number) =>
  score >= 80 ? 'var(--color-success)' : score >= 60 ? 'var(--color-warning)' : 'var(--color-error)';

// ── Tab Components ────────────────────────────────────────────────
function DashboardTab() {
  const kpis = [
    { label: 'Campañas Activas', value: '4', change: +1, icon: <Megaphone size={20} />, color: 'var(--color-primary)', bg: 'var(--color-primary-muted)' },
    { label: 'Leads Generados', value: '1,300', change: +18.4, icon: <Users size={20} />, color: 'var(--color-accent)', bg: 'var(--color-accent-muted)' },
    { label: 'MQL', value: '520', change: +12.2, icon: <Target size={20} />, color: 'var(--color-info)', bg: 'var(--color-info-muted)' },
    { label: 'SQL', value: '210', change: +9.8, icon: <TrendingUp size={20} />, color: 'var(--color-success)', bg: 'var(--color-success-muted)' },
    { label: 'Cost per Lead', value: '$178', change: -5.2, icon: <DollarSign size={20} />, color: 'var(--color-warning)', bg: 'var(--color-warning-muted)' },
    { label: 'ROI Marketing', value: '312%', change: +24.1, icon: <BarChart2 size={20} />, color: 'var(--color-purple)', bg: 'var(--color-purple-muted)' },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* KPI Grid */}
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

      {/* Charts Row */}
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
        {/* Funnel */}
        <div className="card">
          <div className="card-header">
            <span className="font-semi">Embudo de Conversión</span>
            <span className="badge badge-primary">Este mes</span>
          </div>
          <div className="card-body">
            <div className="flex flex-col gap-2">
              {funnelData.map((item, i) => {
                const pct = Math.round((item.value / funnelData[0].value) * 100);
                return (
                  <div key={item.name} className="flex flex-col gap-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-secondary">{item.name}</span>
                      <span className="num font-semi" style={{ color: item.fill }}>{item.value.toLocaleString()}</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{ width: `${pct}%`, background: item.fill }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Monthly Trend */}
        <div className="card">
          <div className="card-header">
            <span className="font-semi">Tendencia de Leads</span>
            <span className="badge badge-accent">2026</span>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyLeads} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" />
                <XAxis dataKey="mes" tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: '8px' }} />
                <Legend wrapperStyle={{ fontSize: 11, color: 'var(--color-text-secondary)' }} />
                <Bar dataKey="leads" name="Leads" fill="var(--color-primary)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="mql" name="MQL" fill="var(--color-accent)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="sql" name="SQL" fill="var(--color-warning)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Campaign Performance Table */}
      <div className="card">
        <div className="card-header">
          <span className="font-semi">Performance de Campañas</span>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Campaña</th><th>Tipo</th><th>Estado</th>
                <th>Presupuesto</th><th>Gastado</th><th>Leads</th>
                <th>Revenue Atribuido</th><th>ROI</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.filter(c => c.status !== 'Borrador').map(c => {
                const roi = c.spent > 0 ? Math.round(((c.revenueAttributed - c.spent) / c.spent) * 100) : 0;
                return (
                  <tr key={c.id}>
                    <td className="font-medium">{c.name}</td>
                    <td>{campaignTypeBadge(c.type)}</td>
                    <td>{statusBadge(c.status)}</td>
                    <td className="num">{fmt(c.budget)}</td>
                    <td>
                      <div className="flex flex-col gap-1">
                        <span className="num text-sm">{fmt(c.spent)}</span>
                        <div className="progress progress-sm" style={{ width: 80 }}>
                          <div className="progress-bar" style={{ width: `${Math.round((c.spent / c.budget) * 100)}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="num">{c.leadsGenerated.toLocaleString()}</td>
                    <td className="num text-accent">{fmt(c.revenueAttributed)}</td>
                    <td>
                      <span className={`badge ${roi > 200 ? 'badge-success' : roi > 100 ? 'badge-warning' : 'badge-muted'}`}>
                        {roi}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function CampañasTab() {
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState<string>('Todas');

  const filters = ['Todas', 'Activa', 'Pausada', 'Completada', 'Borrador'];
  const filtered = filter === 'Todas' ? campaigns : campaigns.filter(c => c.status === filter);

  return (
    <div className="flex flex-col gap-6">
      {/* Toolbar */}
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          {filters.map(f => (
            <button key={f} className={`chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
          <Plus size={14} /> Nueva Campaña
        </button>
      </div>

      {/* Campaign Grid */}
      <div className="grid grid-2" style={{ gap: 'var(--space-4)' }}>
        {filtered.map(c => {
          const budgetPct = c.budget > 0 ? Math.round((c.spent / c.budget) * 100) : 0;
          return (
            <div key={c.id} className="card cursor-pointer">
              <div className="card-header">
                <div className="flex items-center gap-3">
                  <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-lg)', background: 'var(--color-primary-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-light)' }}>
                    <Megaphone size={16} />
                  </div>
                  <div>
                    <div className="font-semi">{c.name}</div>
                    <div className="text-xs text-muted">{c.id}</div>
                  </div>
                </div>
                <div className="flex gap-2 items-center">
                  {campaignTypeBadge(c.type)}
                  {statusBadge(c.status)}
                </div>
              </div>
              <div className="card-body">
                <div className="grid grid-2" style={{ gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                  <div>
                    <div className="text-xs text-muted">Periodo</div>
                    <div className="text-sm font-medium">{c.startDate} → {c.endDate}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted">Leads Generados</div>
                    <div className="text-lg font-bold num text-accent">{c.leadsGenerated.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted">Revenue Atribuido</div>
                    <div className="text-sm font-semi num">{fmt(c.revenueAttributed)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted">CTR</div>
                    <div className="text-sm font-semi num">{c.ctr}%</div>
                  </div>
                </div>
                {/* Budget Progress */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted">Presupuesto utilizado</span>
                    <span className="num">{fmt(c.spent)} / {fmt(c.budget)} ({budgetPct}%)</span>
                  </div>
                  <div className="progress">
                    <div className="progress-bar" style={{
                      width: `${budgetPct}%`,
                      background: budgetPct > 90 ? 'var(--color-error)' : budgetPct > 70 ? 'var(--color-warning)' : 'var(--color-primary)',
                    }} />
                  </div>
                </div>
              </div>
              <div className="card-footer flex justify-end gap-2">
                {c.status === 'Activa' && (
                  <button className="btn btn-ghost btn-sm"><Pause size={12} /> Pausar</button>
                )}
                {c.status === 'Pausada' && (
                  <button className="btn btn-ghost btn-sm"><Play size={12} /> Reanudar</button>
                )}
                <button className="btn btn-secondary btn-sm">Ver Detalle <ChevronRight size={12} /></button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Campaign Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal modal-md" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Nueva Campaña</h3>
              <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setShowModal(false)}><X size={16} /></button>
            </div>
            <div className="modal-body flex flex-col gap-4">
              <div className="input-wrapper">
                <label className="input-label">Nombre de la Campaña</label>
                <input className="input" placeholder="ej. Q3 Email Nurture 2026" />
              </div>
              <div className="grid grid-2" style={{ gap: 'var(--space-4)' }}>
                <div className="input-wrapper">
                  <label className="input-label">Tipo</label>
                  <select className="input">
                    <option>Email</option><option>Social</option>
                    <option>Event</option><option>Paid</option><option>Content</option>
                  </select>
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Presupuesto (MXN)</label>
                  <input className="input" type="number" placeholder="50000" />
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Fecha Inicio</label>
                  <input className="input" type="date" />
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Fecha Fin</label>
                  <input className="input" type="date" />
                </div>
              </div>
              <div className="input-wrapper">
                <label className="input-label">Objetivo / Descripción</label>
                <textarea className="input" placeholder="Describe el objetivo de la campaña..." />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={() => setShowModal(false)}>Crear Campaña</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LeadsTab() {
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('Todos');

  const stages: string[] = ['Todos', 'Nuevo', 'Contactado', 'Calificado', 'No Calificado', 'Convertido'];
  const filtered = leads.filter(l =>
    (stageFilter === 'Todos' || l.stage === stageFilter) &&
    (l.name.toLowerCase().includes(search.toLowerCase()) || l.company.toLowerCase().includes(search.toLowerCase()))
  );

  const stageCounts = stages.slice(1).map(s => ({
    stage: s, count: leads.filter(l => l.stage === s).length,
  }));

  return (
    <div className="flex flex-col gap-6">
      {/* Stage Summary */}
      <div className="flex gap-3 flex-wrap">
        {stageCounts.map(s => (
          <div key={s.stage} className="card" style={{ padding: 'var(--space-3) var(--space-4)', minWidth: 110 }}>
            <div className="text-2xl font-bold num">{s.count}</div>
            <div className="text-xs text-muted">{s.stage}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3 items-center flex-wrap">
        <div className="input-with-icon flex-1" style={{ maxWidth: 320 }}>
          <Filter size={14} className="input-icon" />
          <input className="input input-sm" placeholder="Buscar lead..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '2.2rem' }} />
        </div>
        <div className="flex gap-2">
          {stages.map(s => (
            <button key={s} className={`chip ${stageFilter === s ? 'active' : ''}`} onClick={() => setStageFilter(s)}>{s}</button>
          ))}
        </div>
      </div>

      {/* Leads Table */}
      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Lead</th><th>Fuente</th><th>Score</th>
                <th>Etapa</th><th>Asignado a</th><th>Fecha</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(l => (
                <tr key={l.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar avatar-sm" style={{ background: l.assignedColor + '22', color: l.assignedColor }}>
                        {l.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className="font-medium">{l.name}</div>
                        <div className="text-xs text-muted">{l.company}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge badge-muted">{l.source}</span></td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="progress" style={{ width: 60 }}>
                        <div className="progress-bar" style={{ width: `${l.score}%`, background: scoreColor(l.score) }} />
                      </div>
                      <span className="text-sm font-semi num" style={{ color: scoreColor(l.score) }}>{l.score}</span>
                    </div>
                  </td>
                  <td>{stageBadge(l.stage)}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="avatar avatar-xs" style={{ background: l.assignedColor + '22', color: l.assignedColor }}>
                        {l.assignedInitials}
                      </div>
                      <span className="text-sm">{l.assignedTo}</span>
                    </div>
                  </td>
                  <td className="text-sm text-muted">{l.createdDate}</td>
                  <td>
                    <div className="flex gap-2">
                      {l.stage !== 'Convertido' && l.stage !== 'No Calificado' && (
                        <button className="btn btn-accent btn-sm">
                          <ArrowRight size={11} /> Convertir
                        </button>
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

function AutomatizacionTab() {
  const emailSequence = [
    { step: 1, type: 'Trigger', label: 'Formulario llenado', icon: <CheckCircle size={14} />, color: 'var(--color-success)' },
    { step: 2, type: 'Email', label: 'Bienvenida + Info', icon: <Mail size={14} />, color: 'var(--color-primary)' },
    { step: 3, type: 'Espera', label: '2 días', icon: <Clock size={14} />, color: 'var(--color-text-muted)' },
    { step: 4, type: 'Email', label: 'Caso de Éxito', icon: <Mail size={14} />, color: 'var(--color-primary)' },
    { step: 5, type: 'Espera', label: '3 días', icon: <Clock size={14} />, color: 'var(--color-text-muted)' },
    { step: 6, type: 'Condición', label: '¿Abrió email?', icon: <Zap size={14} />, color: 'var(--color-warning)' },
    { step: 7, type: 'Email', label: 'Demo Personalizada', icon: <Mail size={14} />, color: 'var(--color-accent)' },
  ];

  const aiRules = [
    { rule: 'Visitó página de precios 3+ veces', action: '+20 puntos', active: true },
    { rule: 'Descargó brochure o whitepaper', action: '+15 puntos', active: true },
    { rule: 'Abrió 5+ emails consecutivos', action: '+10 puntos', active: true },
    { rule: 'Puesto: Director / VP / C-Level', action: '+25 puntos', active: true },
    { rule: 'Empresa > 500 empleados', action: '+15 puntos', active: false },
    { rule: 'Sin actividad por 30 días', action: '-20 puntos', active: true },
  ];

  const smartSend = [
    { segment: 'Manufactura', bestDay: 'Martes', bestTime: '10:00 AM', openRate: '34.2%' },
    { segment: 'Retail', bestDay: 'Miércoles', bestTime: '11:30 AM', openRate: '28.7%' },
    { segment: 'Servicios', bestDay: 'Jueves', bestTime: '9:00 AM', openRate: '31.5%' },
    { segment: 'Construcción', bestDay: 'Lunes', bestTime: '8:00 AM', openRate: '26.1%' },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* AI Badge */}
      <div className="ai-insight">
        <div className="ai-insight-icon"><Bot size={18} /></div>
        <div className="ai-insight-content">
          <div className="ai-insight-title">Motor de IA Activo</div>
          <div className="ai-insight-text">
            El motor de automatización procesó <strong>1,847 eventos</strong> esta semana.
            Calificación promedio mejorada un <strong>+23%</strong> con el modelo predictivo v2.1.
          </div>
        </div>
        <span className="badge badge-success">En línea</span>
      </div>

      <div className="grid grid-2" style={{ gap: 'var(--space-6)' }}>
        {/* Email Flow */}
        <div className="card">
          <div className="card-header">
            <span className="font-semi">Secuencia Automática de Email</span>
            <span className="badge badge-success"><Play size={10} /> Activa</span>
          </div>
          <div className="card-body">
            <div className="flex flex-col gap-0">
              {emailSequence.map((step, idx) => (
                <div key={step.step} className="flex flex-col items-start">
                  <div className="flex items-center gap-3" style={{
                    background: 'var(--color-bg-elevated)',
                    border: `1px solid ${step.color}44`,
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--space-3) var(--space-4)',
                    width: '100%',
                  }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 'var(--radius-full)',
                      background: step.color + '22', color: step.color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-muted">{step.type}</div>
                      <div className="text-sm font-medium">{step.label}</div>
                    </div>
                    <span className="badge badge-muted text-xs">Paso {step.step}</span>
                  </div>
                  {idx < emailSequence.length - 1 && (
                    <div className="flex justify-center" style={{ width: '100%', padding: '4px 0' }}>
                      <div style={{ width: 1, height: 16, background: 'var(--color-border-default)' }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Scoring Rules + Smart Send */}
        <div className="flex flex-col gap-6">
          <div className="card">
            <div className="card-header">
              <span className="font-semi">Reglas de Lead Scoring IA</span>
              <button className="btn btn-ghost btn-sm btn-icon"><RefreshCw size={14} /></button>
            </div>
            <div className="card-body flex flex-col gap-2">
              {aiRules.map((r, i) => (
                <div key={i} className="flex items-center justify-between gap-3" style={{
                  padding: 'var(--space-2) var(--space-3)',
                  background: 'var(--color-bg-elevated)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border-subtle)',
                  opacity: r.active ? 1 : 0.5,
                }}>
                  <span className="text-sm flex-1">{r.rule}</span>
                  <span className={`badge ${r.action.startsWith('+') ? 'badge-success' : 'badge-error'}`}>{r.action}</span>
                  <div style={{
                    width: 32, height: 18, borderRadius: 'var(--radius-full)',
                    background: r.active ? 'var(--color-primary)' : 'var(--color-bg-overlay)',
                    position: 'relative', cursor: 'pointer', flexShrink: 0,
                  }}>
                    <div style={{
                      width: 14, height: 14, borderRadius: '50%', background: '#fff',
                      position: 'absolute', top: 2, left: r.active ? 16 : 2,
                      transition: 'left 0.2s',
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Smart Send */}
          <div className="card">
            <div className="card-header">
              <span className="font-semi">Smart Send — Optimización de Horario</span>
              <span className="badge badge-accent"><Zap size={10} /> IA</span>
            </div>
            <div className="card-body flex flex-col gap-2">
              {smartSend.map((s, i) => (
                <div key={i} className="flex items-center gap-3" style={{
                  padding: 'var(--space-2) var(--space-3)',
                  background: 'var(--color-bg-elevated)',
                  borderRadius: 'var(--radius-md)',
                }}>
                  <span className="text-sm flex-1 font-medium">{s.segment}</span>
                  <span className="text-xs text-muted">{s.bestDay} {s.bestTime}</span>
                  <span className="badge badge-success">{s.openRate}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* A/B Testing */}
      <div className="card">
        <div className="card-header">
          <span className="font-semi">Resultados A/B Testing</span>
          <span className="badge badge-purple"><TestTube size={10} /> Q2 2026</span>
        </div>
        <div className="card-body">
          <div className="grid grid-2" style={{ gap: 'var(--space-6)' }}>
            {abTestData.map((t, i) => (
              <div key={i} style={{
                padding: 'var(--space-4)',
                background: i === 0 ? 'var(--color-success-muted)' : 'var(--color-bg-elevated)',
                borderRadius: 'var(--radius-lg)',
                border: i === 0 ? '1px solid var(--color-success)' : '1px solid var(--color-border-default)',
              }}>
                <div className="flex justify-between items-start mb-4">
                  <span className="font-semi text-sm">{t.name}</span>
                  {i === 0 && <span className="badge badge-success">Ganador</span>}
                </div>
                <div className="grid grid-3" style={{ gap: 'var(--space-3)' }}>
                  <div>
                    <div className="text-xs text-muted">Open Rate</div>
                    <div className="text-xl font-bold num" style={{ color: i === 0 ? 'var(--color-success)' : undefined }}>{t.openRate}%</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted">CTR</div>
                    <div className="text-xl font-bold num">{t.ctr}%</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted">Conversiones</div>
                    <div className="text-xl font-bold num">{t.conversions}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main Module ────────────────────────────────────────────────────
const TABS = ['Dashboard Marketing', 'Campañas', 'Gestión de Leads', 'Automatización IA'];
const TAB_ICONS = [<BarChart2 size={14} />, <Megaphone size={14} />, <Users size={14} />, <Bot size={14} />];

export default function MarketingModule() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="page-content">
      {/* Header */}
      <div className="page-header">
        <div className="page-title-block">
          <h2 className="page-title">Marketing</h2>
          <p className="page-subtitle">Campañas, leads y automatización inteligente</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary btn-sm"><RefreshCw size={14} /> Sincronizar</button>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> Nueva Campaña</button>
        </div>
      </div>

      {/* Tabs */}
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
          {activeTab === 1 && <CampañasTab />}
          {activeTab === 2 && <LeadsTab />}
          {activeTab === 3 && <AutomatizacionTab />}
        </div>
      </div>
    </div>
  );
}
