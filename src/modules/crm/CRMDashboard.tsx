// ============================================================
//  ETHER666 ENTERPRISE — CRM Dashboard
//  Tabs: Accounts | Contacts | Opportunities
// ============================================================
import React, { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  FunnelChart,
  Funnel,
  LabelList,
  Cell,
  PieChart,
  Pie,
} from 'recharts';
import {
  Search,
  Filter,
  Plus,
  ChevronRight,
  X,
  Phone,
  Mail,
  Globe,
  Building2,
  Users,
  Briefcase,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Activity,
  Clock,
  CheckCircle,
  Star,
  MapPin,
  ExternalLink,
  MoreHorizontal,
  Edit,
  Trash2,
  ArrowUpRight,
  MessageSquare,
  Video,
  Download,
} from 'lucide-react';
import type { Account, Contact, Opportunity, OpportunityStage, Status } from '@/types';

// ── Mock Data ─────────────────────────────────────────────────
const ACCOUNTS: Account[] = [
  { id: 'ac1', name: 'Tecnogroup S.A.', industry: 'Tecnología', country: 'México', revenue: 1_240_000, currency: 'MXN', employees: 520, status: 'active', contacts: 8, opportunities: 7, website: 'tecnogroup.mx', phone: '+52 55 1234-5678', email: 'contacto@tecnogroup.mx', owner: 'María López', ownerId: 'usr-1', tier: 'enterprise', createdAt: '2023-01-15', lastActivity: 'Hace 2 horas', tags: ['Enterprise', 'Strategic'], healthScore: 92 },
  { id: 'ac2', name: 'Inversiones del Norte', industry: 'Finanzas', country: 'México', revenue: 980_000, currency: 'MXN', employees: 210, status: 'active', contacts: 5, opportunities: 4, website: 'idnorte.com', phone: '+52 81 2345-6789', email: 'info@idnorte.com', owner: 'Carlos Méndez', ownerId: 'usr-2', tier: 'mid-market', createdAt: '2023-03-20', lastActivity: 'Hace 5 horas', tags: ['Mid-Market'], healthScore: 85 },
  { id: 'ac3', name: 'Grupo Industrial MX', industry: 'Manufactura', country: 'México', revenue: 820_000, currency: 'MXN', employees: 1200, status: 'active', contacts: 12, opportunities: 6, website: 'grupoimx.com', phone: '+52 33 3456-7890', email: 'ventas@grupoimx.com', owner: 'Ana Torres', ownerId: 'usr-3', tier: 'enterprise', createdAt: '2022-11-08', lastActivity: 'Hace 1 día', tags: ['Enterprise', 'Industrial'], healthScore: 71 },
  { id: 'ac4', name: 'Distribuidora Regional', industry: 'Distribución', country: 'Colombia', revenue: 640_000, currency: 'USD', employees: 340, status: 'active', contacts: 6, opportunities: 3, phone: '+57 1 4567-8901', email: 'dist@dreg.co', owner: 'Roberto Kim', ownerId: 'usr-4', tier: 'mid-market', createdAt: '2023-06-12', lastActivity: 'Hace 2 días', tags: ['Partner'], healthScore: 88 },
  { id: 'ac5', name: 'Servicios Integrados SA', industry: 'Consultoría', country: 'Argentina', revenue: 520_000, currency: 'USD', employees: 85, status: 'active', contacts: 4, opportunities: 5, phone: '+54 11 5678-9012', email: 'info@servint.ar', owner: 'María López', ownerId: 'usr-1', tier: 'smb', createdAt: '2023-09-01', lastActivity: 'Hace 3 días', tags: ['SMB'], healthScore: 64 },
  { id: 'ac6', name: 'Constructora Sur', industry: 'Construcción', country: 'Chile', revenue: 410_000, currency: 'USD', employees: 290, status: 'active', contacts: 3, opportunities: 2, phone: '+56 2 6789-0123', email: 'obras@csur.cl', owner: 'Carlos Méndez', ownerId: 'usr-2', tier: 'smb', createdAt: '2024-01-22', lastActivity: 'Hace 4 días', tags: ['SMB'], healthScore: 55 },
  { id: 'ac7', name: 'Farmacéutica Andina', industry: 'Salud', country: 'Perú', revenue: 760_000, currency: 'USD', employees: 450, status: 'active', contacts: 7, opportunities: 4, phone: '+51 1 7890-1234', email: 'comercial@farmandina.pe', owner: 'Ana Torres', ownerId: 'usr-3', tier: 'enterprise', createdAt: '2022-08-15', lastActivity: 'Hace 1 semana', tags: ['Enterprise', 'Healthcare'], healthScore: 80 },
  { id: 'ac8', name: 'Retail Modernos', industry: 'Retail', country: 'México', revenue: 330_000, currency: 'MXN', employees: 180, status: 'prospect', contacts: 2, opportunities: 1, phone: '+52 55 8901-2345', email: 'info@retailmod.mx', owner: 'Roberto Kim', ownerId: 'usr-4', tier: 'smb', createdAt: '2024-03-10', lastActivity: 'Hace 2 semanas', tags: ['Prospect', 'SMB'], healthScore: 42 },
];

const CONTACTS: Contact[] = [
  { id: 'co1', firstName: 'Juan', lastName: 'García', fullName: 'Juan García', title: 'Director General', accountId: 'ac1', accountName: 'Tecnogroup S.A.', email: 'j.garcia@tecnogroup.mx', phone: '+52 55 1234-5678', mobile: '+52 55 9876-5432', department: 'Dirección', status: 'active', lastActivity: 'Hace 2h', createdAt: '2023-01-20', owner: 'María López', ownerId: 'usr-1', avatarInitials: 'JG', avatarColor: '#6C63FF', linkedIn: 'linkedin.com/in/jgarcia' },
  { id: 'co2', firstName: 'Laura', lastName: 'Martínez', fullName: 'Laura Martínez', title: 'VP de Tecnología', accountId: 'ac1', accountName: 'Tecnogroup S.A.', email: 'l.martinez@tecnogroup.mx', phone: '+52 55 1234-5679', department: 'TI', status: 'active', lastActivity: 'Hace 1 día', createdAt: '2023-02-15', owner: 'María López', ownerId: 'usr-1', avatarInitials: 'LM', avatarColor: '#00D4AA' },
  { id: 'co3', firstName: 'Ricardo', lastName: 'Flores', fullName: 'Ricardo Flores', title: 'CFO', accountId: 'ac2', accountName: 'Inversiones del Norte', email: 'r.flores@idnorte.com', phone: '+52 81 2345-6789', department: 'Finanzas', status: 'active', lastActivity: 'Hace 3h', createdAt: '2023-04-01', owner: 'Carlos Méndez', ownerId: 'usr-2', avatarInitials: 'RF', avatarColor: '#A855F7' },
  { id: 'co4', firstName: 'Sofía', lastName: 'Ramírez', fullName: 'Sofía Ramírez', title: 'Gerente de Compras', accountId: 'ac3', accountName: 'Grupo Industrial MX', email: 's.ramirez@grupoimx.com', phone: '+52 33 3456-7890', department: 'Compras', status: 'active', lastActivity: 'Ayer', createdAt: '2022-12-01', owner: 'Ana Torres', ownerId: 'usr-3', avatarInitials: 'SR', avatarColor: '#F59E0B' },
  { id: 'co5', firstName: 'Miguel', lastName: 'Hernández', fullName: 'Miguel Hernández', title: 'Director Comercial', accountId: 'ac4', accountName: 'Distribuidora Regional', email: 'm.hernandez@dreg.co', phone: '+57 1 4567-8901', department: 'Comercial', status: 'active', lastActivity: 'Hace 2 días', createdAt: '2023-07-10', owner: 'Roberto Kim', ownerId: 'usr-4', avatarInitials: 'MH', avatarColor: '#22C55E' },
  { id: 'co6', firstName: 'Patricia', lastName: 'López', fullName: 'Patricia López', title: 'CEO', accountId: 'ac5', accountName: 'Servicios Integrados SA', email: 'p.lopez@servint.ar', phone: '+54 11 5678-9012', department: 'Dirección', status: 'active', lastActivity: 'Hace 3 días', createdAt: '2023-09-15', owner: 'María López', ownerId: 'usr-1', avatarInitials: 'PL', avatarColor: '#EF4444' },
  { id: 'co7', firstName: 'Andrés', lastName: 'Vega', fullName: 'Andrés Vega', title: 'Jefe de Proyectos', accountId: 'ac6', accountName: 'Constructora Sur', email: 'a.vega@csur.cl', phone: '+56 2 6789-0123', department: 'Proyectos', status: 'active', lastActivity: 'Hace 5 días', createdAt: '2024-02-01', owner: 'Carlos Méndez', ownerId: 'usr-2', avatarInitials: 'AV', avatarColor: '#06B6D4' },
  { id: 'co8', firstName: 'Carmen', lastName: 'Ríos', fullName: 'Carmen Ríos', title: 'Directora de Operaciones', accountId: 'ac7', accountName: 'Farmacéutica Andina', email: 'c.rios@farmandina.pe', phone: '+51 1 7890-1234', department: 'Operaciones', status: 'active', lastActivity: 'Hace 1 semana', createdAt: '2022-09-01', owner: 'Ana Torres', ownerId: 'usr-3', avatarInitials: 'CR', avatarColor: '#F97316' },
];

const OPPORTUNITIES: Opportunity[] = [
  { id: 'op1', name: 'Licencias Enterprise Suite', accountId: 'ac1', accountName: 'Tecnogroup S.A.', stage: 'Negotiation', amount: 240_000, currency: 'MXN', closeDate: '2025-06-30', probability: 80, owner: 'María López', ownerId: 'usr-1', ownerInitials: 'ML', ownerColor: '#6C63FF', createdAt: '2025-03-01', lastActivity: 'Hace 2h', priority: 'high', forecastCategory: 'Commit', nextStep: 'Revisión final del contrato', competitors: ['SAP', 'Oracle'] },
  { id: 'op2', name: 'Implementación ERP Industrial', accountId: 'ac3', accountName: 'Grupo Industrial MX', stage: 'Proposal', amount: 185_000, currency: 'MXN', closeDate: '2025-07-15', probability: 60, owner: 'Ana Torres', ownerId: 'usr-3', ownerInitials: 'AT', ownerColor: '#A855F7', createdAt: '2025-02-15', lastActivity: 'Hace 1 día', priority: 'high', forecastCategory: 'Best Case', nextStep: 'Presentación ejecutiva' },
  { id: 'op3', name: 'Módulo de Distribución', accountId: 'ac4', accountName: 'Distribuidora Regional', stage: 'Qualification', amount: 95_000, currency: 'USD', closeDate: '2025-08-30', probability: 40, owner: 'Roberto Kim', ownerId: 'usr-4', ownerInitials: 'RK', ownerColor: '#22C55E', createdAt: '2025-04-01', lastActivity: 'Hace 3 días', priority: 'medium', forecastCategory: 'Pipeline', nextStep: 'Evaluación técnica' },
  { id: 'op4', name: 'Cloud Migration Project', accountId: 'ac2', accountName: 'Inversiones del Norte', stage: 'Closed Won', amount: 320_000, currency: 'MXN', closeDate: '2025-05-10', probability: 100, owner: 'Carlos Méndez', ownerId: 'usr-2', ownerInitials: 'CM', ownerColor: '#00D4AA', createdAt: '2025-01-20', lastActivity: 'Hace 5 días', priority: 'high', forecastCategory: 'Closed' },
  { id: 'op5', name: 'Sistema de Analytics', accountId: 'ac7', accountName: 'Farmacéutica Andina', stage: 'Prospecting', amount: 78_000, currency: 'USD', closeDate: '2025-09-30', probability: 20, owner: 'Ana Torres', ownerId: 'usr-3', ownerInitials: 'AT', ownerColor: '#A855F7', createdAt: '2025-04-15', lastActivity: 'Hace 1 semana', priority: 'low', forecastCategory: 'Pipeline', nextStep: 'Primer contacto' },
  { id: 'op6', name: 'Plataforma CRM Retail', accountId: 'ac8', accountName: 'Retail Modernos', stage: 'Qualification', amount: 54_000, currency: 'MXN', closeDate: '2025-08-15', probability: 35, owner: 'Roberto Kim', ownerId: 'usr-4', ownerInitials: 'RK', ownerColor: '#22C55E', createdAt: '2025-03-20', lastActivity: 'Hace 2 semanas', priority: 'medium', forecastCategory: 'Pipeline', nextStep: 'Demo del producto' },
  { id: 'op7', name: 'Consultoría Estratégica', accountId: 'ac5', accountName: 'Servicios Integrados SA', stage: 'Closed Lost', amount: 42_000, currency: 'USD', closeDate: '2025-04-30', probability: 0, owner: 'María López', ownerId: 'usr-1', ownerInitials: 'ML', ownerColor: '#6C63FF', createdAt: '2025-02-01', lastActivity: 'Hace 2 semanas', priority: 'low', forecastCategory: 'Closed' },
  { id: 'op8', name: 'Gestión de Proyectos', accountId: 'ac6', accountName: 'Constructora Sur', stage: 'Proposal', amount: 62_000, currency: 'USD', closeDate: '2025-07-31', probability: 55, owner: 'Carlos Méndez', ownerId: 'usr-2', ownerInitials: 'CM', ownerColor: '#00D4AA', createdAt: '2025-03-10', lastActivity: 'Hace 4 días', priority: 'medium', forecastCategory: 'Best Case', nextStep: 'Envío de cotización' },
];

// ── Utility ────────────────────────────────────────────────────
function formatCurrency(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value.toLocaleString()}`;
}

function getStatusClass(status: Status): string {
  switch (status) {
    case 'active': return 'badge-success';
    case 'inactive': return 'badge-muted';
    case 'pending': return 'badge-warning';
    case 'suspended': return 'badge-error';
    case 'prospect': return 'badge-info';
    default: return 'badge-muted';
  }
}

function getStatusLabel(status: Status): string {
  const labels: Record<string, string> = { active: 'Activo', inactive: 'Inactivo', pending: 'Pendiente', suspended: 'Suspendido', prospect: 'Prospecto' };
  return labels[status] || status;
}

function getStageColor(stage: OpportunityStage): string {
  switch (stage) {
    case 'Prospecting': return '#9BA3C4';
    case 'Qualification': return '#3B82F6';
    case 'Proposal': return '#A855F7';
    case 'Negotiation': return '#F59E0B';
    case 'Closed Won': return '#22C55E';
    case 'Closed Lost': return '#EF4444';
    default: return '#9BA3C4';
  }
}

function getStageBadge(stage: OpportunityStage): string {
  switch (stage) {
    case 'Prospecting': return 'badge-muted';
    case 'Qualification': return 'badge-info';
    case 'Proposal': return 'badge-purple';
    case 'Negotiation': return 'badge-warning';
    case 'Closed Won': return 'badge-success';
    case 'Closed Lost': return 'badge-error';
    default: return 'badge-muted';
  }
}

function getStageLabel(stage: OpportunityStage): string {
  const labels: Record<string, string> = {
    'Prospecting': 'Prospección',
    'Qualification': 'Calificación',
    'Proposal': 'Propuesta',
    'Negotiation': 'Negociación',
    'Closed Won': 'Cerrado Ganado',
    'Closed Lost': 'Cerrado Perdido',
  };
  return labels[stage] || stage;
}

function getHealthColor(score: number): string {
  if (score >= 80) return '#22C55E';
  if (score >= 60) return '#F59E0B';
  return '#EF4444';
}

// ── Account Detail Panel ──────────────────────────────────────
function AccountDetailPanel({ account, onClose }: { account: Account; onClose: () => void }) {
  const accountContacts = CONTACTS.filter(c => c.accountId === account.id);
  const accountOpps = OPPORTUNITIES.filter(o => o.accountId === account.id);
  const healthColor = getHealthColor(account.healthScore);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 'var(--z-modal)' as any,
      background: 'rgba(12,14,26,0.7)', backdropFilter: 'blur(4px)',
      display: 'flex', justifyContent: 'flex-end',
    }} onClick={onClose}>
      <div style={{
        width: '480px', height: '100%', background: 'var(--color-bg-surface)',
        borderLeft: '1px solid var(--color-border-default)',
        overflowY: 'auto', display: 'flex', flexDirection: 'column',
        animation: 'slideDown var(--transition-base)',
      }} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div style={{
          padding: 'var(--space-5) var(--space-6)',
          borderBottom: '1px solid var(--color-border-subtle)',
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
          gap: 'var(--space-4)',
          background: 'var(--color-bg-elevated)',
        }}>
          <div className="flex items-center gap-3">
            <div style={{
              width: '48px', height: '48px', borderRadius: 'var(--radius-lg)',
              background: 'var(--color-primary-muted)', color: 'var(--color-primary-light)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 'var(--text-md)', fontWeight: 700,
            }}>
              {account.name.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>{account.name}</h2>
              <div className="flex items-center gap-2" style={{ marginTop: '2px' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>{account.industry}</span>
                <span style={{ color: 'var(--color-border-default)' }}>·</span>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>{account.country}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`badge ${getStatusClass(account.status)}`}>{getStatusLabel(account.status)}</span>
            <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={16} /></button>
          </div>
        </div>

        {/* Health Score */}
        <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border-subtle)' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>Health Score</span>
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: healthColor }}>{account.healthScore}%</span>
          </div>
          <div className="progress">
            <div className="progress-bar" style={{ width: `${account.healthScore}%`, background: healthColor }} />
          </div>
        </div>

        {/* Key Metrics */}
        <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border-subtle)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)' }}>
            {[
              { label: 'Revenue', value: formatCurrency(account.revenue), icon: <DollarSign size={14} />, color: '#22C55E' },
              { label: 'Contactos', value: String(account.contacts), icon: <Users size={14} />, color: '#6C63FF' },
              { label: 'Oportunidades', value: String(account.opportunities), icon: <Briefcase size={14} />, color: '#F59E0B' },
            ].map(m => (
              <div key={m.label} style={{
                padding: 'var(--space-3)', background: 'var(--color-bg-elevated)',
                borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-subtle)',
              }}>
                <div style={{ color: m.color, marginBottom: '4px' }}>{m.icon}</div>
                <div className="num" style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{m.value}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border-subtle)' }}>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 'var(--space-3)' }}>Información de Contacto</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {account.phone && (
              <div className="flex items-center gap-3">
                <Phone size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{account.phone}</span>
              </div>
            )}
            {account.email && (
              <div className="flex items-center gap-3">
                <Mail size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{account.email}</span>
              </div>
            )}
            {account.website && (
              <div className="flex items-center gap-3">
                <Globe size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
                <a href={`https://${account.website}`} style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-link)' }}>{account.website}</a>
              </div>
            )}
            <div className="flex items-center gap-3">
              <MapPin size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{account.country}</span>
            </div>
            <div className="flex items-center gap-3">
              <Users size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{account.employees.toLocaleString()} empleados</span>
            </div>
          </div>
        </div>

        {/* Tags */}
        {account.tags.length > 0 && (
          <div style={{ padding: 'var(--space-3) var(--space-6)', borderBottom: '1px solid var(--color-border-subtle)' }}>
            <div className="flex items-center gap-2 flex-wrap">
              {account.tags.map(tag => (
                <span key={tag} className="chip" style={{ fontSize: '11px', padding: '2px 10px' }}>{tag}</span>
              ))}
            </div>
          </div>
        )}

        {/* Contacts in Account */}
        {accountContacts.length > 0 && (
          <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border-subtle)' }}>
            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 'var(--space-3)' }}>
              Contactos ({accountContacts.length})
            </div>
            {accountContacts.map(contact => (
              <div key={contact.id} className="flex items-center gap-3" style={{
                padding: 'var(--space-2) 0',
                borderBottom: '1px solid var(--color-border-subtle)',
              }}>
                <div className="avatar avatar-sm" style={{ background: `${contact.avatarColor}20`, color: contact.avatarColor }}>
                  {contact.avatarInitials}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{contact.fullName}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{contact.title}</div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="btn btn-ghost btn-icon btn-icon-sm" title="Llamar"><Phone size={12} /></button>
                  <button className="btn btn-ghost btn-icon btn-icon-sm" title="Email"><Mail size={12} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Opportunities in Account */}
        {accountOpps.length > 0 && (
          <div style={{ padding: 'var(--space-4) var(--space-6)' }}>
            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 'var(--space-3)' }}>
              Oportunidades ({accountOpps.length})
            </div>
            {accountOpps.map(opp => (
              <div key={opp.id} style={{
                padding: 'var(--space-3)',
                background: 'var(--color-bg-elevated)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border-subtle)',
                marginBottom: 'var(--space-2)',
              }}>
                <div className="flex items-start justify-between gap-2">
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }} className="truncate">{opp.name}</div>
                    <div className="flex items-center gap-2" style={{ marginTop: '4px' }}>
                      <span className={`badge ${getStageBadge(opp.stage)}`} style={{ fontSize: '10px' }}>{getStageLabel(opp.stage)}</span>
                    </div>
                  </div>
                  <span className="num" style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-text-primary)', flexShrink: 0 }}>
                    {formatCurrency(opp.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Action buttons */}
        <div style={{
          padding: 'var(--space-4) var(--space-6)',
          borderTop: '1px solid var(--color-border-subtle)',
          display: 'flex', gap: 'var(--space-3)',
          marginTop: 'auto',
        }}>
          <button className="btn btn-primary" style={{ flex: 1 }}><Edit size={14} /> Editar</button>
          <button className="btn btn-secondary"><Activity size={14} /></button>
          <button className="btn btn-secondary"><MoreHorizontal size={14} /></button>
        </div>
      </div>
    </div>
  );
}

// ── Accounts Tab ───────────────────────────────────────────────
function AccountsTab() {
  const [search, setSearch] = useState('');
  const [industryFilter, setIndustryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);

  const industries = ['all', ...Array.from(new Set(ACCOUNTS.map(a => a.industry)))];

  const filtered = useMemo(() => {
    return ACCOUNTS.filter(a => {
      const matchSearch = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.industry.toLowerCase().includes(search.toLowerCase()) || a.country.toLowerCase().includes(search.toLowerCase());
      const matchIndustry = industryFilter === 'all' || a.industry === industryFilter;
      const matchStatus = statusFilter === 'all' || a.status === statusFilter;
      return matchSearch && matchIndustry && matchStatus;
    });
  }, [search, industryFilter, statusFilter]);

  return (
    <>
      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap" style={{ marginBottom: 'var(--space-4)' }}>
        <div className="input-with-icon" style={{ flex: '1', minWidth: '240px', maxWidth: '360px' }}>
          <Search size={14} className="input-icon" />
          <input
            className="input input-sm"
            placeholder="Buscar cuenta, industria, país..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select
          className="input input-sm"
          value={industryFilter}
          onChange={e => setIndustryFilter(e.target.value)}
          style={{ width: 'auto', minWidth: '160px' }}
        >
          <option value="all">Todas las industrias</option>
          {industries.filter(i => i !== 'all').map(i => <option key={i} value={i}>{i}</option>)}
        </select>
        <select
          className="input input-sm"
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          style={{ width: 'auto', minWidth: '140px' }}
        >
          <option value="all">Todos los estados</option>
          <option value="active">Activo</option>
          <option value="prospect">Prospecto</option>
          <option value="inactive">Inactivo</option>
        </select>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 'var(--space-2)' }}>
          <button className="btn btn-secondary btn-sm"><Filter size={14} /> Filtros</button>
          <button className="btn btn-secondary btn-sm"><Download size={14} /> Exportar</button>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> Nueva Cuenta</button>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
        {[
          { label: 'Total Cuentas', value: ACCOUNTS.length.toString(), color: '#6C63FF' },
          { label: 'Activas', value: ACCOUNTS.filter(a => a.status === 'active').length.toString(), color: '#22C55E' },
          { label: 'Prospectos', value: ACCOUNTS.filter(a => a.status === 'prospect').length.toString(), color: '#3B82F6' },
          { label: 'Revenue Total', value: formatCurrency(ACCOUNTS.reduce((s, a) => s + a.revenue, 0)), color: '#00D4AA' },
        ].map(s => (
          <div key={s.label} style={{
            padding: 'var(--space-3) var(--space-4)',
            background: 'var(--color-bg-elevated)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-border-subtle)',
          }}>
            <div className="num" style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Cuenta</th>
                <th>Industria</th>
                <th>País</th>
                <th>Revenue</th>
                <th>Contactos</th>
                <th>Oportunidades</th>
                <th>Health</th>
                <th>Estado</th>
                <th>Última actividad</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(account => (
                <tr
                  key={account.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedAccount(account)}
                >
                  <td>
                    <div className="flex items-center gap-3">
                      <div style={{
                        width: '32px', height: '32px', borderRadius: 'var(--radius-md)', flexShrink: 0,
                        background: 'var(--color-primary-muted)', color: 'var(--color-primary-light)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '11px', fontWeight: 700,
                      }}>
                        {account.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--color-primary-light)', cursor: 'pointer' }}>
                          {account.name}
                        </div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{account.owner}</div>
                      </div>
                    </div>
                  </td>
                  <td><span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{account.industry}</span></td>
                  <td>
                    <div className="flex items-center gap-1">
                      <MapPin size={12} style={{ color: 'var(--color-text-muted)' }} />
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{account.country}</span>
                    </div>
                  </td>
                  <td><span className="num" style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>{formatCurrency(account.revenue)}</span></td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Users size={12} style={{ color: 'var(--color-text-muted)' }} />
                      <span style={{ fontSize: 'var(--text-sm)' }}>{account.contacts}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Briefcase size={12} style={{ color: 'var(--color-text-muted)' }} />
                      <span style={{ fontSize: 'var(--text-sm)' }}>{account.opportunities}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="progress progress-sm" style={{ width: '48px' }}>
                        <div className="progress-bar" style={{ width: `${account.healthScore}%`, background: getHealthColor(account.healthScore) }} />
                      </div>
                      <span className="num" style={{ fontSize: 'var(--text-xs)', color: getHealthColor(account.healthScore), fontWeight: 600 }}>{account.healthScore}%</span>
                    </div>
                  </td>
                  <td><span className={`badge ${getStatusClass(account.status)}`}>{getStatusLabel(account.status)}</span></td>
                  <td><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{account.lastActivity}</span></td>
                  <td>
                    <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                      <button className="btn btn-ghost btn-icon btn-icon-sm" title="Ver detalle"><ArrowUpRight size={13} /></button>
                      <button className="btn btn-ghost btn-icon btn-icon-sm" title="Editar"><Edit size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon"><Search size={24} /></div>
              <div className="empty-state-title">Sin resultados</div>
              <div className="empty-state-text">No se encontraron cuentas con los filtros actuales</div>
            </div>
          )}
        </div>
      </div>

      {/* Account Detail Side Panel */}
      {selectedAccount && (
        <AccountDetailPanel account={selectedAccount} onClose={() => setSelectedAccount(null)} />
      )}
    </>
  );
}

// ── Contacts Tab ───────────────────────────────────────────────
function ContactsTab() {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [activeContact, setActiveContact] = useState<Contact | null>(null);

  const departments = ['all', ...Array.from(new Set(CONTACTS.map(c => c.department).filter(Boolean)))];

  const filtered = useMemo(() => {
    return CONTACTS.filter(c => {
      const matchSearch = !search || c.fullName.toLowerCase().includes(search.toLowerCase()) || c.accountName.toLowerCase().includes(search.toLowerCase()) || c.title.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
      const matchDept = deptFilter === 'all' || c.department === deptFilter;
      return matchSearch && matchDept;
    });
  }, [search, deptFilter]);

  return (
    <>
      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap" style={{ marginBottom: 'var(--space-4)' }}>
        <div className="input-with-icon" style={{ flex: '1', minWidth: '240px', maxWidth: '360px' }}>
          <Search size={14} className="input-icon" />
          <input
            className="input input-sm"
            placeholder="Buscar contacto, cargo, cuenta..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select
          className="input input-sm"
          value={deptFilter}
          onChange={e => setDeptFilter(e.target.value)}
          style={{ width: 'auto', minWidth: '160px' }}
        >
          <option value="all">Todos los departamentos</option>
          {departments.filter(d => d !== 'all').map(d => <option key={d} value={d!}>{d}</option>)}
        </select>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 'var(--space-2)' }}>
          <button className="btn btn-secondary btn-sm"><Download size={14} /> Exportar</button>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> Nuevo Contacto</button>
        </div>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Contacto</th>
                <th>Cargo</th>
                <th>Cuenta</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Departamento</th>
                <th>Última actividad</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(contact => (
                <tr key={contact.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div
                        className="avatar avatar-sm"
                        style={{ background: `${contact.avatarColor}20`, color: contact.avatarColor, flexShrink: 0 }}
                      >
                        {contact.avatarInitials}
                      </div>
                      <div>
                        <div
                          style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-primary-light)', cursor: 'pointer' }}
                          onClick={() => setActiveContact(contact)}
                        >
                          {contact.fullName}
                        </div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{contact.owner}</div>
                      </div>
                    </div>
                  </td>
                  <td><span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{contact.title}</span></td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Building2 size={12} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{contact.accountName}</span>
                    </div>
                  </td>
                  <td>
                    <a href={`mailto:${contact.email}`} style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-link)' }}>
                      {contact.email}
                    </a>
                  </td>
                  <td><span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{contact.phone}</span></td>
                  <td>
                    {contact.department && (
                      <span className="badge badge-muted">{contact.department}</span>
                    )}
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Clock size={12} style={{ color: 'var(--color-text-muted)' }} />
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{contact.lastActivity}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button
                        className="btn btn-ghost btn-icon btn-icon-sm"
                        title="Llamar"
                        style={{ color: 'var(--color-success)' }}
                      >
                        <Phone size={13} />
                      </button>
                      <button
                        className="btn btn-ghost btn-icon btn-icon-sm"
                        title="Email"
                        style={{ color: 'var(--color-info)' }}
                      >
                        <Mail size={13} />
                      </button>
                      <button
                        className="btn btn-ghost btn-icon btn-icon-sm"
                        title="Mensaje"
                      >
                        <MessageSquare size={13} />
                      </button>
                      <button
                        className="btn btn-ghost btn-icon btn-icon-sm"
                        title="Videollamada"
                      >
                        <Video size={13} />
                      </button>
                      <button
                        className="btn btn-ghost btn-icon btn-icon-sm"
                        title="Editar"
                      >
                        <Edit size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon"><Users size={24} /></div>
              <div className="empty-state-title">Sin resultados</div>
              <div className="empty-state-text">No se encontraron contactos con los filtros actuales</div>
            </div>
          )}
        </div>
      </div>

      {/* Contact Quick View Modal */}
      {activeContact && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 'var(--z-modal)' as any,
          background: 'rgba(12,14,26,0.7)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 'var(--space-4)',
        }} onClick={() => setActiveContact(null)}>
          <div className="modal modal-md" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="flex items-center gap-3">
                <div className="avatar avatar-md" style={{ background: `${activeContact.avatarColor}20`, color: activeContact.avatarColor }}>
                  {activeContact.avatarInitials}
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>{activeContact.fullName}</h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>{activeContact.title} · {activeContact.accountName}</p>
                </div>
              </div>
              <button className="btn btn-ghost btn-icon" onClick={() => setActiveContact(null)}><X size={16} /></button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {[
                  { icon: <Mail size={14} />, label: 'Email', value: activeContact.email },
                  { icon: <Phone size={14} />, label: 'Teléfono', value: activeContact.phone },
                  { icon: <Building2 size={14} />, label: 'Empresa', value: activeContact.accountName },
                  { icon: <Users size={14} />, label: 'Departamento', value: activeContact.department || '—' },
                  { icon: <Clock size={14} />, label: 'Última actividad', value: activeContact.lastActivity },
                  { icon: <Star size={14} />, label: 'Responsable', value: activeContact.owner },
                ].map(row => (
                  <div key={row.label} className="flex items-center gap-3" style={{ padding: 'var(--space-2) 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
                    <div style={{ color: 'var(--color-text-muted)', width: '16px', flexShrink: 0 }}>{row.icon}</div>
                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', width: '100px', flexShrink: 0 }}>{row.label}</span>
                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)' }}>{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary btn-sm" onClick={() => setActiveContact(null)}>Cerrar</button>
              <button className="btn btn-ghost btn-sm"><Phone size={13} /> Llamar</button>
              <button className="btn btn-ghost btn-sm"><Mail size={13} /> Email</button>
              <button className="btn btn-primary btn-sm"><Edit size={13} /> Editar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ── Opportunities Tab ──────────────────────────────────────────
const STAGE_ORDER: OpportunityStage[] = ['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'];

function OpportunitiesTab() {
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'amount' | 'closeDate' | 'probability'>('amount');

  const filtered = useMemo(() => {
    let result = OPPORTUNITIES.filter(o => {
      const matchSearch = !search || o.name.toLowerCase().includes(search.toLowerCase()) || o.accountName.toLowerCase().includes(search.toLowerCase());
      const matchStage = stageFilter === 'all' || o.stage === stageFilter;
      return matchSearch && matchStage;
    });
    result = [...result].sort((a, b) => {
      if (sortBy === 'amount') return b.amount - a.amount;
      if (sortBy === 'probability') return b.probability - a.probability;
      if (sortBy === 'closeDate') return new Date(a.closeDate).getTime() - new Date(b.closeDate).getTime();
      return 0;
    });
    return result;
  }, [search, stageFilter, sortBy]);

  // Funnel data
  const funnelData = STAGE_ORDER.filter(s => s !== 'Closed Lost').map(stage => {
    const stageOpps = OPPORTUNITIES.filter(o => o.stage === stage);
    return {
      stage: getStageLabel(stage as OpportunityStage),
      count: stageOpps.length,
      value: stageOpps.reduce((s, o) => s + o.amount, 0),
      color: getStageColor(stage as OpportunityStage),
    };
  }).filter(s => s.count > 0);

  // Stage counts for chips
  const stageCounts: Record<string, number> = {};
  STAGE_ORDER.forEach(s => { stageCounts[s] = OPPORTUNITIES.filter(o => o.stage === s).length; });

  return (
    <>
      {/* Funnel Visualization */}
      <div className="card" style={{ marginBottom: 'var(--space-4)' }}>
        <div className="card-header">
          <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 700 }}>Embudo de Ventas</h3>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
            Total: {formatCurrency(OPPORTUNITIES.reduce((s, o) => s + o.amount, 0))} · {OPPORTUNITIES.length} oportunidades
          </span>
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
            <ResponsiveContainer width="50%" height={180}>
              <BarChart data={funnelData} layout="vertical" margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" horizontal={false} />
                <XAxis type="number" tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="stage" tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} width={80} />
                <Tooltip formatter={(v: number) => formatCurrency(v)} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={20}>
                  {funnelData.map((entry) => (
                    <Cell key={entry.stage} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)' }}>
              {funnelData.map(stage => (
                <div key={stage.stage} style={{
                  padding: 'var(--space-3)',
                  background: 'var(--color-bg-elevated)',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${stage.color}30`,
                  borderLeft: `3px solid ${stage.color}`,
                }}>
                  <div className="num" style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{stage.count}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: '4px' }}>{stage.stage}</div>
                  <div className="num" style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: stage.color }}>{formatCurrency(stage.value)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap" style={{ marginBottom: 'var(--space-4)' }}>
        <div className="input-with-icon" style={{ flex: '1', minWidth: '200px', maxWidth: '320px' }}>
          <Search size={14} className="input-icon" />
          <input
            className="input input-sm"
            placeholder="Buscar oportunidad..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Stage filter chips */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            className={`chip ${stageFilter === 'all' ? 'active' : ''}`}
            onClick={() => setStageFilter('all')}
          >
            Todas <span style={{ fontWeight: 700 }}>{OPPORTUNITIES.length}</span>
          </button>
          {STAGE_ORDER.map(stage => (
            stageCounts[stage] > 0 && (
              <button
                key={stage}
                className={`chip ${stageFilter === stage ? 'active' : ''}`}
                onClick={() => setStageFilter(stage)}
                style={stageFilter === stage ? { borderColor: getStageColor(stage as OpportunityStage), color: getStageColor(stage as OpportunityStage) } : {}}
              >
                {getStageLabel(stage as OpportunityStage)} <span style={{ fontWeight: 700 }}>{stageCounts[stage]}</span>
              </button>
            )
          ))}
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Ordenar por:</span>
          <select
            className="input input-sm"
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            style={{ width: 'auto', minWidth: '140px' }}
          >
            <option value="amount">Monto</option>
            <option value="closeDate">Fecha de cierre</option>
            <option value="probability">Probabilidad</option>
          </select>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> Nueva</button>
        </div>
      </div>

      {/* Opportunities Table */}
      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Oportunidad</th>
                <th>Cuenta</th>
                <th>Etapa</th>
                <th>Monto</th>
                <th>Fecha de cierre</th>
                <th>Probabilidad</th>
                <th>Forecast</th>
                <th>Responsable</th>
                <th>Prioridad</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(opp => {
                const closeDateObj = new Date(opp.closeDate);
                const daysToClose = Math.ceil((closeDateObj.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                const isOverdue = daysToClose < 0 && opp.stage !== 'Closed Won' && opp.stage !== 'Closed Lost';
                return (
                  <tr key={opp.id}>
                    <td>
                      <div>
                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-primary-light)', cursor: 'pointer' }}>
                          {opp.name}
                        </div>
                        {opp.nextStep && (
                          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                            → {opp.nextStep}
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <Building2 size={12} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
                        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{opp.accountName}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${getStageBadge(opp.stage)}`}>{getStageLabel(opp.stage)}</span>
                    </td>
                    <td>
                      <span className="num" style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                        {formatCurrency(opp.amount)}
                      </span>
                    </td>
                    <td>
                      <div>
                        <div style={{ fontSize: 'var(--text-sm)', color: isOverdue ? 'var(--color-error)' : 'var(--color-text-secondary)' }}>
                          {closeDateObj.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </div>
                        {opp.stage !== 'Closed Won' && opp.stage !== 'Closed Lost' && (
                          <div style={{ fontSize: 'var(--text-xs)', color: isOverdue ? 'var(--color-error)' : daysToClose <= 14 ? 'var(--color-warning)' : 'var(--color-text-muted)' }}>
                            {isOverdue ? `${Math.abs(daysToClose)}d vencido` : `${daysToClose}d restantes`}
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="progress progress-sm" style={{ width: '48px' }}>
                          <div className="progress-bar" style={{
                            width: `${opp.probability}%`,
                            background: opp.probability >= 70 ? '#22C55E' : opp.probability >= 40 ? '#F59E0B' : '#EF4444',
                          }} />
                        </div>
                        <span className="num" style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>{opp.probability}%</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-muted" style={{ fontSize: '10px' }}>{opp.forecastCategory}</span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="avatar avatar-xs" style={{ background: `${opp.ownerColor}20`, color: opp.ownerColor }}>
                          {opp.ownerInitials}
                        </div>
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>{opp.owner}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${opp.priority === 'high' ? 'badge-error' : opp.priority === 'medium' ? 'badge-warning' : 'badge-muted'}`}>
                        {opp.priority === 'high' ? 'Alta' : opp.priority === 'medium' ? 'Media' : 'Baja'}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button className="btn btn-ghost btn-icon btn-icon-sm"><Edit size={13} /></button>
                        <button className="btn btn-ghost btn-icon btn-icon-sm"><MoreHorizontal size={13} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon"><Briefcase size={24} /></div>
              <div className="empty-state-title">Sin oportunidades</div>
              <div className="empty-state-text">No se encontraron oportunidades con los filtros actuales</div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ── Main CRM Dashboard ─────────────────────────────────────────
export default function CRMDashboard() {
  const [activeTab, setActiveTab] = useState<'accounts' | 'contacts' | 'opportunities'>('accounts');

  const tabs = [
    { id: 'accounts' as const, label: 'Cuentas', count: ACCOUNTS.length, icon: <Building2 size={14} /> },
    { id: 'contacts' as const, label: 'Contactos', count: CONTACTS.length, icon: <Users size={14} /> },
    { id: 'opportunities' as const, label: 'Oportunidades', count: OPPORTUNITIES.length, icon: <Briefcase size={14} /> },
  ];

  return (
    <div className="page-content animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-title-block">
          <div className="flex items-center gap-3">
            <div style={{
              width: '36px', height: '36px', borderRadius: 'var(--radius-lg)',
              background: 'rgba(108,99,255,0.2)', color: 'var(--color-primary-light)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Users size={18} />
            </div>
            <h1 className="page-title">CRM</h1>
          </div>
          <p className="page-subtitle">Gestión de Relaciones con Clientes · {ACCOUNTS.length} cuentas · {CONTACTS.length} contactos</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary btn-sm"><Download size={14} /> Exportar</button>
          <button className="btn btn-primary btn-sm"><Plus size={14} /> Nuevo</button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Revenue Total CRM', value: formatCurrency(ACCOUNTS.reduce((s, a) => s + a.revenue, 0)), color: '#6C63FF', icon: <DollarSign size={16} />, change: '+8.4%' },
          { label: 'Oportunidades Abiertas', value: OPPORTUNITIES.filter(o => o.stage !== 'Closed Won' && o.stage !== 'Closed Lost').length.toString(), color: '#F59E0B', icon: <Briefcase size={16} />, change: '-2.1%' },
          { label: 'Pipeline Activo', value: formatCurrency(OPPORTUNITIES.filter(o => o.stage !== 'Closed Won' && o.stage !== 'Closed Lost').reduce((s, o) => s + o.amount, 0)), color: '#00D4AA', icon: <TrendingUp size={16} />, change: '+11.3%' },
          { label: 'Tasa Cierre Q2', value: '24.7%', color: '#22C55E', icon: <CheckCircle size={16} />, change: '+1.3%' },
        ].map(stat => (
          <div key={stat.label} className="kpi-card" style={{ '--kpi-accent-color': stat.color, '--kpi-bg-color': `${stat.color}15` } as React.CSSProperties}>
            <div className="flex items-center justify-between">
              <div className="kpi-icon-wrapper" style={{ background: `${stat.color}15`, color: stat.color }}>{stat.icon}</div>
              <span style={{ fontSize: 'var(--text-xs)', color: stat.change.startsWith('+') ? 'var(--color-success)' : 'var(--color-error)', fontWeight: 600 }}>{stat.change}</span>
            </div>
            <div>
              <div className="kpi-value num">{stat.value}</div>
              <div className="kpi-label" style={{ marginTop: '4px' }}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="tab-list" style={{ marginBottom: 'var(--space-6)' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-trigger ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon}
            {tab.label}
            <span style={{
              padding: '1px 7px',
              borderRadius: 'var(--radius-full)',
              background: activeTab === tab.id ? 'var(--color-primary-muted)' : 'var(--color-bg-overlay)',
              color: activeTab === tab.id ? 'var(--color-primary-light)' : 'var(--color-text-muted)',
              fontSize: '11px', fontWeight: 700,
            }}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'accounts' && <AccountsTab />}
      {activeTab === 'contacts' && <ContactsTab />}
      {activeTab === 'opportunities' && <OpportunitiesTab />}
    </div>
  );
}
