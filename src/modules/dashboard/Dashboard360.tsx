// ============================================================
//  ETHER666 ENTERPRISE — Dashboard 360° Command Center
// ============================================================
import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Briefcase,
  FileText,
  Target,
  Percent,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Sparkles,
  ArrowRight,
  Bell,
  ChevronRight,
  Building2,
  Globe,
  BarChart2,
  Package,
  FolderOpen,
  UserCheck,
  Megaphone,
  Calculator,
  RefreshCw,
  Zap,
} from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────
type ModuleStatus = 'healthy' | 'warning' | 'critical' | 'offline';

interface KPI {
  id: string;
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  prefix?: string;
  suffix?: string;
  color: string;
  bgColor: string;
  icon: React.ReactNode;
  sparkline: number[];
}

interface ModuleHealth {
  id: string;
  name: string;
  status: ModuleStatus;
  metric: string;
  metricLabel: string;
  icon: React.ReactNode;
  color: string;
}

interface AIInsight {
  id: string;
  title: string;
  description: string;
  category: 'revenue' | 'risk' | 'opportunity' | 'efficiency';
  priority: 'high' | 'medium' | 'low';
  impact: string;
  action: string;
}

interface ActivityEvent {
  id: string;
  type: string;
  title: string;
  description: string;
  user: string;
  userInitials: string;
  userColor: string;
  timestamp: string;
  module: string;
  amount?: number;
}

interface TopCustomer {
  id: string;
  name: string;
  industry: string;
  revenue: number;
  opportunities: number;
  healthScore: number;
  trend: 'up' | 'down' | 'neutral';
}

interface AlertItem {
  id: string;
  type: 'error' | 'warning' | 'info';
  title: string;
  description: string;
  module: string;
  time: string;
}

// ── Mock Data ─────────────────────────────────────────────────
const REVENUE_DATA = [
  { month: 'Jun 24', actual: 2_840_000, target: 2_600_000, lastYear: 2_100_000 },
  { month: 'Jul 24', actual: 3_120_000, target: 2_800_000, lastYear: 2_350_000 },
  { month: 'Ago 24', actual: 2_980_000, target: 2_900_000, lastYear: 2_200_000 },
  { month: 'Sep 24', actual: 3_450_000, target: 3_000_000, lastYear: 2_600_000 },
  { month: 'Oct 24', actual: 3_210_000, target: 3_100_000, lastYear: 2_750_000 },
  { month: 'Nov 24', actual: 3_680_000, target: 3_200_000, lastYear: 2_900_000 },
  { month: 'Dic 24', actual: 4_200_000, target: 3_500_000, lastYear: 3_100_000 },
  { month: 'Ene 25', actual: 3_100_000, target: 3_200_000, lastYear: 2_400_000 },
  { month: 'Feb 25', actual: 3_420_000, target: 3_400_000, lastYear: 2_700_000 },
  { month: 'Mar 25', actual: 3_780_000, target: 3_600_000, lastYear: 3_000_000 },
  { month: 'Abr 25', actual: 4_050_000, target: 3_800_000, lastYear: 3_250_000 },
  { month: 'May 25', actual: 4_320_000, target: 4_000_000, lastYear: 3_400_000 },
];

const PIPELINE_STAGES = [
  { stage: 'Prospección', count: 42, value: 8_400_000, color: '#6C63FF' },
  { stage: 'Calificación', count: 28, value: 12_600_000, color: '#8B85FF' },
  { stage: 'Propuesta', count: 19, value: 9_500_000, color: '#00D4AA' },
  { stage: 'Negociación', count: 11, value: 7_700_000, color: '#F59E0B' },
  { stage: 'Cerrado Ganado', count: 8, value: 4_800_000, color: '#22C55E' },
];

const KPIS: KPI[] = [
  {
    id: 'revenue',
    label: 'Ingreso Total',
    value: '$4.32M',
    change: 6.7,
    trend: 'up',
    color: '#6C63FF',
    bgColor: 'rgba(108,99,255,0.12)',
    icon: <DollarSign size={18} />,
    sparkline: [28, 32, 30, 34, 32, 37, 42, 31, 34, 38, 41, 43],
  },
  {
    id: 'accounts',
    label: 'Cuentas Activas',
    value: '1,284',
    change: 3.2,
    trend: 'up',
    color: '#00D4AA',
    bgColor: 'rgba(0,212,170,0.12)',
    icon: <Users size={18} />,
    sparkline: [110, 115, 118, 120, 122, 124, 126, 125, 127, 126, 128, 128],
  },
  {
    id: 'opportunities',
    label: 'Oportunidades Abiertas',
    value: '347',
    change: -2.1,
    trend: 'down',
    color: '#F59E0B',
    bgColor: 'rgba(245,158,11,0.12)',
    icon: <Briefcase size={18} />,
    sparkline: [38, 36, 34, 35, 35, 34, 36, 35, 34, 35, 35, 35],
  },
  {
    id: 'quotes',
    label: 'Cotizaciones Pendientes',
    value: '89',
    change: 12.4,
    trend: 'up',
    color: '#A855F7',
    bgColor: 'rgba(168,85,247,0.12)',
    icon: <FileText size={18} />,
    sparkline: [6, 7, 7, 8, 8, 8, 9, 8, 8, 9, 9, 9],
  },
  {
    id: 'pipeline',
    label: 'Valor del Pipeline',
    value: '$43.0M',
    change: 9.1,
    trend: 'up',
    color: '#3B82F6',
    bgColor: 'rgba(59,130,246,0.12)',
    icon: <Target size={18} />,
    sparkline: [35, 36, 37, 38, 37, 39, 40, 39, 41, 42, 43, 43],
  },
  {
    id: 'conversion',
    label: 'Tasa de Conversión',
    value: '24.7%',
    change: 1.3,
    trend: 'up',
    color: '#22C55E',
    bgColor: 'rgba(34,197,94,0.12)',
    icon: <Percent size={18} />,
    sparkline: [20, 21, 22, 22, 23, 23, 23, 24, 24, 24, 25, 25],
  },
];

const MODULE_HEALTH: ModuleHealth[] = [
  { id: 'crm', name: 'CRM', status: 'healthy', metric: '1,284', metricLabel: 'Cuentas activas', icon: <Users size={16} />, color: '#6C63FF' },
  { id: 'sales', name: 'Ventas', status: 'healthy', metric: '$4.32M', metricLabel: 'Ingresos del mes', icon: <TrendingUp size={16} />, color: '#00D4AA' },
  { id: 'cpq', name: 'CPQ', status: 'warning', metric: '89', metricLabel: 'Cotizaciones pendientes', icon: <Calculator size={16} />, color: '#F59E0B' },
  { id: 'marketing', name: 'Marketing', status: 'healthy', metric: '12', metricLabel: 'Campañas activas', icon: <Megaphone size={16} />, color: '#A855F7' },
  { id: 'finance', name: 'Finanzas', status: 'warning', metric: '$820K', metricLabel: 'Facturas vencidas', icon: <DollarSign size={16} />, color: '#EF4444' },
  { id: 'inventory', name: 'Inventario', status: 'healthy', metric: '98.2%', metricLabel: 'Disponibilidad stock', icon: <Package size={16} />, color: '#06B6D4' },
  { id: 'hr', name: 'Recursos Humanos', status: 'healthy', metric: '342', metricLabel: 'Empleados activos', icon: <UserCheck size={16} />, color: '#22C55E' },
  { id: 'projects', name: 'Proyectos', status: 'critical', metric: '5', metricLabel: 'Proyectos atrasados', icon: <FolderOpen size={16} />, color: '#EF4444' },
];

const AI_INSIGHTS: AIInsight[] = [
  {
    id: 'ai-1',
    title: 'Riesgo de churn detectado',
    description: '3 cuentas enterprise con >$500K en ARR muestran señales de disminución en engagement. Última actividad hace más de 45 días.',
    category: 'risk',
    priority: 'high',
    impact: '-$1.8M ARR potencial',
    action: 'Revisar cuentas',
  },
  {
    id: 'ai-2',
    title: 'Oportunidad de upsell identificada',
    description: '18 clientes del segmento medio-mercado han superado el 85% de su plan actual. Candidatos ideales para upgrade a Enterprise.',
    category: 'opportunity',
    priority: 'high',
    impact: '+$340K revenue potencial',
    action: 'Ver oportunidades',
  },
  {
    id: 'ai-3',
    title: 'Pronóstico Q2 en riesgo',
    description: 'El pipeline actual cubre sólo el 78% del objetivo Q2. Se recomienda acelerar 12 oportunidades en etapa Propuesta.',
    category: 'revenue',
    priority: 'medium',
    impact: 'Gap de $620K vs. objetivo',
    action: 'Ver pipeline',
  },
  {
    id: 'ai-4',
    title: 'Eficiencia del ciclo de ventas',
    description: 'El tiempo promedio en etapa "Propuesta" aumentó de 18 a 27 días. Posible cuello de botella en proceso de aprobación CPQ.',
    category: 'efficiency',
    priority: 'medium',
    impact: '+50% tiempo en etapa',
    action: 'Analizar proceso',
  },
];

const ACTIVITY_FEED: ActivityEvent[] = [
  { id: 'a1', type: 'deal_won', title: 'Trato cerrado ganado', description: 'Tecnogroup S.A. — Licencias Enterprise', user: 'María López', userInitials: 'ML', userColor: '#6C63FF', timestamp: 'Hace 12 min', module: 'Ventas', amount: 240_000 },
  { id: 'a2', type: 'new_account', title: 'Nueva cuenta creada', description: 'Inversiones del Norte fue agregada al CRM', user: 'Carlos Méndez', userInitials: 'CM', userColor: '#00D4AA', timestamp: 'Hace 34 min', module: 'CRM' },
  { id: 'a3', type: 'quote', title: 'Cotización enviada', description: 'CPQ-2025-0312 enviada a Distribuidores AR', user: 'Ana Torres', userInitials: 'AT', userColor: '#A855F7', timestamp: 'Hace 1h', module: 'CPQ', amount: 85_000 },
  { id: 'a4', type: 'meeting', title: 'Reunión agendada', description: 'Demo de producto con Grupo Finanzas Mex', user: 'Roberto Kim', userInitials: 'RK', userColor: '#F59E0B', timestamp: 'Hace 2h', module: 'CRM' },
  { id: 'a5', type: 'order', title: 'Orden de venta confirmada', description: 'SO-2025-1847 por $62,000 confirmada', user: 'María López', userInitials: 'ML', userColor: '#6C63FF', timestamp: 'Hace 3h', module: 'Ventas', amount: 62_000 },
  { id: 'a6', type: 'invoice', title: 'Factura vencida', description: 'FV-2025-0291 de Constructora Sur vencida', user: 'Sistema', userInitials: 'SI', userColor: '#EF4444', timestamp: 'Hace 5h', module: 'Finanzas', amount: 48_000 },
  { id: 'a7', type: 'deal_lost', title: 'Oportunidad perdida', description: 'Servicios Cloud — perdida ante competidor', user: 'Carlos Méndez', userInitials: 'CM', userColor: '#00D4AA', timestamp: 'Hace 6h', module: 'Ventas', amount: 95_000 },
];

const TOP_CUSTOMERS: TopCustomer[] = [
  { id: 'c1', name: 'Tecnogroup S.A.', industry: 'Tecnología', revenue: 1_240_000, opportunities: 7, healthScore: 92, trend: 'up' },
  { id: 'c2', name: 'Inversiones del Norte', industry: 'Finanzas', revenue: 980_000, opportunities: 4, healthScore: 85, trend: 'up' },
  { id: 'c3', name: 'Grupo Industrial MX', industry: 'Manufactura', revenue: 820_000, opportunities: 6, healthScore: 71, trend: 'down' },
  { id: 'c4', name: 'Distribuidora Regional', industry: 'Distribución', revenue: 640_000, opportunities: 3, healthScore: 88, trend: 'neutral' },
  { id: 'c5', name: 'Servicios Integrados', industry: 'Consultoría', revenue: 520_000, opportunities: 5, healthScore: 64, trend: 'down' },
];

const ALERTS: AlertItem[] = [
  { id: 'al1', type: 'error', title: '5 proyectos con fecha vencida', description: 'Proyectos de implementación superaron fecha estimada de entrega', module: 'Proyectos', time: 'Hoy' },
  { id: 'al2', type: 'warning', title: '$820K en facturas vencidas', description: '14 facturas con más de 30 días de vencimiento', module: 'Finanzas', time: 'Hoy' },
  { id: 'al3', type: 'warning', title: '89 cotizaciones sin respuesta', description: 'Cotizaciones enviadas sin actividad en más de 7 días', module: 'CPQ', time: 'Ayer' },
  { id: 'al4', type: 'info', title: 'Cuota Q2 al 78%', description: 'Pipeline actual no cubre completamente el objetivo del trimestre', module: 'Ventas', time: 'Ayer' },
];

// ── Utility Functions ─────────────────────────────────────────
function formatCurrency(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value.toLocaleString()}`;
}

function getStatusColor(status: ModuleStatus): string {
  switch (status) {
    case 'healthy': return '#22C55E';
    case 'warning': return '#F59E0B';
    case 'critical': return '#EF4444';
    case 'offline': return '#5C6285';
    default: return '#5C6285';
  }
}

function getStatusLabel(status: ModuleStatus): string {
  switch (status) {
    case 'healthy': return 'Saludable';
    case 'warning': return 'Alerta';
    case 'critical': return 'Crítico';
    case 'offline': return 'Offline';
    default: return status;
  }
}

function getActivityIcon(type: string): React.ReactNode {
  switch (type) {
    case 'deal_won': return <CheckCircle size={14} color="#22C55E" />;
    case 'deal_lost': return <XCircle size={14} color="#EF4444" />;
    case 'new_account': return <Building2 size={14} color="#6C63FF" />;
    case 'meeting': return <Clock size={14} color="#F59E0B" />;
    case 'quote': return <FileText size={14} color="#A855F7" />;
    case 'order': return <Package size={14} color="#00D4AA" />;
    case 'invoice': return <DollarSign size={14} color="#EF4444" />;
    default: return <Activity size={14} color="#9BA3C4" />;
  }
}

function getInsightColor(category: string): string {
  switch (category) {
    case 'risk': return '#EF4444';
    case 'opportunity': return '#22C55E';
    case 'revenue': return '#6C63FF';
    case 'efficiency': return '#F59E0B';
    default: return '#6C63FF';
  }
}

// ── Mini Sparkline ────────────────────────────────────────────
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 80;
  const height = 28;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    })
    .join(' ');
  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg width={width} height={height} style={{ display: 'block' }}>
      <defs>
        <linearGradient id={`sg-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.35} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#sg-${color.replace('#', '')})`} />
      <polyline points={points} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── Custom Tooltip ────────────────────────────────────────────
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--color-bg-elevated)',
      border: '1px solid var(--color-border-default)',
      borderRadius: 'var(--radius-lg)',
      padding: '10px 14px',
      boxShadow: 'var(--shadow-lg)',
      minWidth: '160px',
    }}>
      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: '6px', fontWeight: 600 }}>{label}</div>
      {payload.map((entry: any) => (
        <div key={entry.dataKey} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color, flexShrink: 0 }} />
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{entry.name}:</span>
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
            {formatCurrency(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

function PipelineTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--color-bg-elevated)',
      border: '1px solid var(--color-border-default)',
      borderRadius: 'var(--radius-lg)',
      padding: '10px 14px',
      boxShadow: 'var(--shadow-lg)',
    }}>
      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: '6px', fontWeight: 600 }}>{label}</div>
      {payload.map((entry: any) => (
        <div key={entry.dataKey} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: entry.fill, flexShrink: 0 }} />
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>Valor:</span>
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
            {formatCurrency(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

// ── KPI Card Component ────────────────────────────────────────
function KPICard({ kpi }: { kpi: KPI }) {
  const isUp = kpi.trend === 'up';
  const isDown = kpi.trend === 'down';

  return (
    <div
      className="kpi-card"
      style={{ '--kpi-accent-color': kpi.color, '--kpi-bg-color': kpi.bgColor } as React.CSSProperties}
    >
      <div className="flex items-center justify-between">
        <div
          className="kpi-icon-wrapper"
          style={{ background: kpi.bgColor, color: kpi.color }}
        >
          {kpi.icon}
        </div>
        <Sparkline data={kpi.sparkline} color={kpi.color} />
      </div>
      <div>
        <div className="kpi-value num">{kpi.value}</div>
        <div className="kpi-label" style={{ marginTop: '4px' }}>{kpi.label}</div>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`kpi-change ${isUp ? 'kpi-change-up' : isDown ? 'kpi-change-down' : 'kpi-change-neutral'}`}
        >
          {isUp ? <TrendingUp size={10} /> : isDown ? <TrendingDown size={10} /> : null}
          {isUp ? '+' : ''}{kpi.change}%
        </span>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>vs mes anterior</span>
      </div>
    </div>
  );
}

// ── Module Health Card ────────────────────────────────────────
function ModuleHealthCard({ module: mod }: { module: ModuleHealth }) {
  const statusColor = getStatusColor(mod.status);
  const statusLabel = getStatusLabel(mod.status);

  return (
    <div
      style={{
        background: 'var(--color-bg-elevated)',
        border: '1px solid var(--color-border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-4)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-3)',
        transition: 'all var(--transition-base)',
        cursor: 'pointer',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--color-border-default)'; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--color-border-subtle)'; }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div style={{
            width: '28px', height: '28px', borderRadius: 'var(--radius-md)',
            background: `${mod.color}20`, color: mod.color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {mod.icon}
          </div>
          <span style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--color-text-primary)' }}>{mod.name}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="status-dot" style={{ background: statusColor, boxShadow: mod.status === 'healthy' ? `0 0 6px ${statusColor}` : 'none' }} />
          <span style={{ fontSize: 'var(--text-xs)', color: statusColor, fontWeight: 600 }}>{statusLabel}</span>
        </div>
      </div>
      <div>
        <div className="num" style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{mod.metric}</div>
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{mod.metricLabel}</div>
      </div>
    </div>
  );
}

// ── AI Insight Card ───────────────────────────────────────────
function AIInsightCard({ insight }: { insight: AIInsight }) {
  const color = getInsightColor(insight.category);
  const priorityBadge: Record<string, string> = {
    high: 'badge-error',
    medium: 'badge-warning',
    low: 'badge-muted',
  };
  const priorityLabel: Record<string, string> = { high: 'Alta', medium: 'Media', low: 'Baja' };

  return (
    <div className="ai-insight">
      <div
        className="ai-insight-icon"
        style={{ background: `${color}20`, color }}
      >
        <Sparkles size={16} />
      </div>
      <div className="ai-insight-content">
        <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-1)' }}>
          <span className="ai-insight-title">{insight.title}</span>
          <span className={`badge ${priorityBadge[insight.priority]}`}>
            {priorityLabel[insight.priority]}
          </span>
        </div>
        <p className="ai-insight-text">{insight.description}</p>
        <div className="flex items-center justify-between" style={{ marginTop: 'var(--space-2)' }}>
          <span style={{ fontSize: 'var(--text-xs)', color: color, fontWeight: 600 }}>{insight.impact}</span>
          <button
            className="btn btn-ghost btn-sm"
            style={{ color: 'var(--color-primary-light)', padding: '2px 8px', fontSize: 'var(--text-xs)' }}
          >
            {insight.action} <ArrowRight size={10} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Activity Feed Item ────────────────────────────────────────
function ActivityItem({ event, isLast }: { event: ActivityEvent; isLast: boolean }) {
  return (
    <div className="timeline-item">
      <div className="timeline-dot-wrapper">
        <div style={{
          width: '28px', height: '28px', borderRadius: '50%',
          background: `${event.userColor}20`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, border: `2px solid ${event.userColor}40`,
        }}>
          {getActivityIcon(event.type)}
        </div>
        {!isLast && <div className="timeline-line" />}
      </div>
      <div style={{ flex: 1, paddingBottom: isLast ? 0 : 'var(--space-4)', minWidth: 0 }}>
        <div className="flex items-start justify-between gap-2">
          <div style={{ minWidth: 0 }}>
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>{event.title}</span>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }} className="truncate">
              {event.description}
            </p>
          </div>
          {event.amount && (
            <span className="num" style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: event.type === 'deal_lost' ? 'var(--color-error)' : 'var(--color-accent)', flexShrink: 0 }}>
              {event.type === 'deal_lost' ? '-' : '+'}{formatCurrency(event.amount)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2" style={{ marginTop: '4px' }}>
          <div className="avatar avatar-xs" style={{ background: `${event.userColor}20`, color: event.userColor, fontSize: '9px' }}>
            {event.userInitials}
          </div>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{event.user}</span>
          <span className="badge badge-muted" style={{ fontSize: '10px' }}>{event.module}</span>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginLeft: 'auto' }}>{event.timestamp}</span>
        </div>
      </div>
    </div>
  );
}

// ── Alert Item Component ──────────────────────────────────────
function AlertCard({ alert }: { alert: AlertItem }) {
  const colors: Record<string, string> = { error: '#EF4444', warning: '#F59E0B', info: '#3B82F6' };
  const icons: Record<string, React.ReactNode> = {
    error: <XCircle size={14} />,
    warning: <AlertTriangle size={14} />,
    info: <Bell size={14} />,
  };
  const badgeClass: Record<string, string> = { error: 'badge-error', warning: 'badge-warning', info: 'badge-info' };
  const color = colors[alert.type];

  return (
    <div style={{
      display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start',
      padding: 'var(--space-3)',
      background: 'var(--color-bg-elevated)',
      borderRadius: 'var(--radius-md)',
      borderLeft: `3px solid ${color}`,
    }}>
      <div style={{ color, flexShrink: 0, marginTop: '2px' }}>{icons[alert.type]}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="flex items-center gap-2 flex-wrap">
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>{alert.title}</span>
          <span className={`badge ${badgeClass[alert.type]}`}>{alert.module}</span>
        </div>
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }}>{alert.description}</p>
      </div>
      <div className="flex items-center gap-2" style={{ flexShrink: 0 }}>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{alert.time}</span>
        <button className="btn btn-ghost btn-icon btn-icon-sm">
          <ChevronRight size={12} />
        </button>
      </div>
    </div>
  );
}

// ── Main Dashboard Component ──────────────────────────────────
export default function Dashboard360() {
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'alerts'>('overview');
  const today = new Date().toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const todayFormatted = today.charAt(0).toUpperCase() + today.slice(1);

  return (
    <div className="page-content animate-fade-in">
      {/* ── Page Header ─────────────────────────────────────── */}
      <div className="page-header">
        <div className="page-title-block">
          <div className="flex items-center gap-3">
            <div style={{
              width: '36px', height: '36px', borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--shadow-glow-primary)',
            }}>
              <Globe size={18} color="#fff" />
            </div>
            <h1 className="page-title">Dashboard 360°</h1>
          </div>
          <p className="page-subtitle">{todayFormatted} · Centro de comando empresarial</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary btn-sm">
            <RefreshCw size={14} /> Actualizar
          </button>
          <button className="btn btn-secondary btn-sm">
            <BarChart2 size={14} /> Exportar
          </button>
          <button className="btn btn-primary btn-sm">
            <Zap size={14} /> Acciones rápidas
          </button>
        </div>
      </div>

      {/* ── Tab Navigation ───────────────────────────────────── */}
      <div className="tab-list" style={{ marginBottom: 'var(--space-6)' }}>
        {(['overview', 'analytics', 'alerts'] as const).map(tab => {
          const labels: Record<string, string> = { overview: 'Resumen', analytics: 'Analíticas', alerts: 'Alertas' };
          return (
            <button
              key={tab}
              className={`tab-trigger ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {labels[tab]}
              {tab === 'alerts' && (
                <span style={{
                  background: 'var(--color-error)', color: '#fff',
                  fontSize: '10px', fontWeight: 700, padding: '1px 5px',
                  borderRadius: 'var(--radius-full)', lineHeight: 1.4,
                }}>
                  {ALERTS.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ── KPI Row (6 cards) ────────────────────────────────── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(6, 1fr)',
        gap: 'var(--space-4)',
        marginBottom: 'var(--space-6)',
      }}>
        {KPIS.map(kpi => <KPICard key={kpi.id} kpi={kpi} />)}
      </div>

      {activeTab === 'overview' && (
        <>
          {/* ── Row 1: Revenue Chart + Module Health ────────── */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
            {/* Revenue Trend */}
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 700 }}>Tendencia de Ingresos</h3>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Últimos 12 meses · Actual vs. objetivo</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div style={{ width: 10, height: 2, borderRadius: 4, background: '#6C63FF' }} />
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Actual</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div style={{ width: 10, height: 2, borderRadius: 4, background: '#00D4AA' }} />
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Objetivo</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div style={{ width: 10, height: 2, borderRadius: 4, background: '#5C6285', borderTop: '1px dashed #5C6285' }} />
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Año anterior</span>
                  </div>
                </div>
              </div>
              <div className="card-body" style={{ paddingTop: 'var(--space-4)' }}>
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={REVENUE_DATA} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="grad-actual" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="grad-target" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00D4AA" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#00D4AA" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tickFormatter={v => `$${(v / 1_000_000).toFixed(1)}M`} tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="lastYear" name="Año anterior" stroke="#5C6285" strokeWidth={1.5} strokeDasharray="4 3" fill="none" dot={false} />
                    <Area type="monotone" dataKey="target" name="Objetivo" stroke="#00D4AA" strokeWidth={1.5} fill="url(#grad-target)" dot={false} strokeDasharray="5 3" />
                    <Area type="monotone" dataKey="actual" name="Actual" stroke="#6C63FF" strokeWidth={2} fill="url(#grad-actual)" dot={false} activeDot={{ r: 5, fill: '#6C63FF', stroke: 'var(--color-bg-surface)', strokeWidth: 2 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top Customers */}
            <div className="card">
              <div className="card-header">
                <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 700 }}>Top Clientes</h3>
                <button className="btn btn-ghost btn-sm" style={{ fontSize: 'var(--text-xs)' }}>Ver todos <ChevronRight size={12} /></button>
              </div>
              <div className="card-body" style={{ padding: 0 }}>
                {TOP_CUSTOMERS.map((customer, idx) => (
                  <div
                    key={customer.id}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                      padding: 'var(--space-3) var(--space-4)',
                      borderBottom: idx < TOP_CUSTOMERS.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
                      cursor: 'pointer', transition: 'background var(--transition-fast)',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = 'var(--color-bg-hover)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = 'transparent'; }}
                  >
                    <div style={{
                      width: '32px', height: '32px', borderRadius: 'var(--radius-md)',
                      background: 'var(--color-primary-muted)', color: 'var(--color-primary-light)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 'var(--text-xs)', fontWeight: 700, flexShrink: 0,
                    }}>
                      #{idx + 1}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }} className="truncate">
                        {customer.name}
                      </div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                        {customer.industry} · {customer.opportunities} oportunidades
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div className="num" style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                        {formatCurrency(customer.revenue)}
                      </div>
                      <div style={{ fontSize: 'var(--text-xs)', color: customer.trend === 'up' ? 'var(--color-success)' : customer.trend === 'down' ? 'var(--color-error)' : 'var(--color-text-muted)' }}>
                        {customer.healthScore}% salud
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Row 2: Module Health Grid ────────────────────── */}
          <div className="card" style={{ marginBottom: 'var(--space-6)' }}>
            <div className="card-header">
              <div>
                <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 700 }}>Estado de Módulos</h3>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Salud operativa en tiempo real</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="status-dot status-dot-success" />
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Saludable</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="status-dot status-dot-warning" />
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Alerta</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="status-dot status-dot-error" />
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Crítico</span>
                </div>
              </div>
            </div>
            <div className="card-body">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
                {MODULE_HEALTH.map(mod => <ModuleHealthCard key={mod.id} module={mod} />)}
              </div>
            </div>
          </div>

          {/* ── Row 3: AI Insights + Activity + Pipeline ─────── */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 340px', gap: 'var(--space-6)' }}>
            {/* AI Insights */}
            <div className="card">
              <div className="card-header">
                <div className="flex items-center gap-2">
                  <div style={{
                    width: '24px', height: '24px', borderRadius: 'var(--radius-sm)',
                    background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Sparkles size={12} color="#fff" />
                  </div>
                  <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 700 }}>IA Insights</h3>
                </div>
                <span className="badge badge-accent">4 nuevos</span>
              </div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {AI_INSIGHTS.map(insight => <AIInsightCard key={insight.id} insight={insight} />)}
              </div>
            </div>

            {/* Activity Feed */}
            <div className="card">
              <div className="card-header">
                <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 700 }}>Actividad Reciente</h3>
                <button className="btn btn-ghost btn-sm" style={{ fontSize: 'var(--text-xs)' }}>Ver todo <ChevronRight size={12} /></button>
              </div>
              <div className="card-body">
                <div className="timeline">
                  {ACTIVITY_FEED.map((event, idx) => (
                    <ActivityItem key={event.id} event={event} isLast={idx === ACTIVITY_FEED.length - 1} />
                  ))}
                </div>
              </div>
            </div>

            {/* Pipeline Summary */}
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 700 }}>Pipeline por Etapa</h3>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Valor total: {formatCurrency(PIPELINE_STAGES.reduce((s, d) => s + d.value, 0))}</p>
                </div>
              </div>
              <div className="card-body" style={{ paddingTop: 'var(--space-2)' }}>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart
                    layout="vertical"
                    data={PIPELINE_STAGES}
                    margin={{ top: 0, right: 10, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" horizontal={false} />
                    <XAxis type="number" tickFormatter={v => `$${(v / 1_000_000).toFixed(1)}M`} tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="stage" tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} width={80} />
                    <Tooltip content={<PipelineTooltip />} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {PIPELINE_STAGES.map((entry) => (
                        <Cell key={entry.stage} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>

                <div style={{ marginTop: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  {PIPELINE_STAGES.map(stage => (
                    <div key={stage.stage} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: stage.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>{stage.stage}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{stage.count} tratos</span>
                        <span className="num" style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{formatCurrency(stage.value)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'analytics' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
          {/* Pipeline Distribution Pie */}
          <div className="card">
            <div className="card-header">
              <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 700 }}>Distribución del Pipeline</h3>
            </div>
            <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)' }}>
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie data={PIPELINE_STAGES} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                    {PIPELINE_STAGES.map((entry) => (
                      <Cell key={entry.stage} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => formatCurrency(v)} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ flex: 1 }}>
                {PIPELINE_STAGES.map(stage => {
                  const total = PIPELINE_STAGES.reduce((s, d) => s + d.value, 0);
                  const pct = ((stage.value / total) * 100).toFixed(0);
                  return (
                    <div key={stage.stage} style={{ marginBottom: 'var(--space-3)' }}>
                      <div className="flex items-center justify-between" style={{ marginBottom: '4px' }}>
                        <div className="flex items-center gap-2">
                          <div style={{ width: 8, height: 8, borderRadius: '50%', background: stage.color }} />
                          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>{stage.stage}</span>
                        </div>
                        <span className="num" style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{pct}%</span>
                      </div>
                      <div className="progress progress-sm">
                        <div className="progress-bar" style={{ width: `${pct}%`, background: stage.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Win/Loss Rate */}
          <div className="card">
            <div className="card-header">
              <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 700 }}>Rendimiento de Ventas</h3>
            </div>
            <div className="card-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
                {[
                  { label: 'Tasa de ganancia', value: '24.7%', color: '#22C55E', icon: <CheckCircle size={16} /> },
                  { label: 'Tasa de pérdida', value: '18.3%', color: '#EF4444', icon: <XCircle size={16} /> },
                  { label: 'Velocidad (días)', value: '42 días', color: '#6C63FF', icon: <Activity size={16} /> },
                  { label: 'Ticket promedio', value: '$124K', color: '#00D4AA', icon: <DollarSign size={16} /> },
                ].map(stat => (
                  <div key={stat.label} style={{
                    padding: 'var(--space-4)',
                    background: `${stat.color}12`,
                    borderRadius: 'var(--radius-lg)',
                    border: `1px solid ${stat.color}30`,
                  }}>
                    <div style={{ color: stat.color, marginBottom: '6px' }}>{stat.icon}</div>
                    <div className="num" style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{stat.value}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
              <ResponsiveContainer width="100%" height={130}>
                <BarChart data={REVENUE_DATA.slice(-6)} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="actual" name="Actual" fill="#6C63FF" radius={[3, 3, 0, 0]} maxBarSize={28} />
                  <Bar dataKey="target" name="Objetivo" fill="#00D4AA" radius={[3, 3, 0, 0]} maxBarSize={28} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'alerts' && (
        <div className="card">
          <div className="card-header">
            <div>
              <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 700 }}>Centro de Alertas</h3>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{ALERTS.length} alertas que requieren atención</p>
            </div>
            <button className="btn btn-secondary btn-sm">Marcar todo como leído</button>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {ALERTS.map(alert => <AlertCard key={alert.id} alert={alert} />)}
          </div>
        </div>
      )}
    </div>
  );
}
