// ============================================================
//  ETHER666 ENTERPRISE — Settings Module
// ============================================================
import React, { useState, useCallback } from 'react';
import {
  Building2,
  Users,
  Link2,
  Bell,
  Palette,
  Shield,
  Mail,
  MessageSquare,
  CreditCard,
  Receipt,
  Slack,
  Zap,
  Eye,
  EyeOff,
  Copy,
  Check,
  Plus,
  Trash2,
  RefreshCw,
  X,
  ChevronRight,
  Upload,
  Globe,
  Clock,
  DollarSign,
  Smartphone,
  LogOut,
  AlertTriangle,
  Key,
  Monitor,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

// ── Types ─────────────────────────────────────────────────────
type SettingsSection =
  | 'company'
  | 'users'
  | 'integrations'
  | 'notifications'
  | 'appearance'
  | 'security';

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Sales Rep' | 'Finance' | 'Viewer';
  lastLogin: string;
  status: 'active' | 'inactive' | 'pending';
  initials: string;
  color: string;
}

interface Integration {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  iconColor: string;
  connected: boolean;
  badge?: string;
}

interface NotifPref {
  id: string;
  label: string;
  email: boolean;
  inApp: boolean;
  sms: boolean;
}

interface ActiveSession {
  id: string;
  device: string;
  browser: string;
  ip: string;
  location: string;
  lastActive: string;
  current: boolean;
}

interface AuditEntry {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  ip: string;
  result: 'success' | 'warning' | 'error';
}

// ── Mock data ─────────────────────────────────────────────────
const INITIAL_USERS: UserRecord[] = [
  { id: '1', name: 'Alejandro Ruiz', email: 'a.ruiz@ether666.com', role: 'Admin', lastLogin: 'Hace 2 min', status: 'active', initials: 'AR', color: '#6C63FF' },
  { id: '2', name: 'Ana Torres', email: 'a.torres@ether666.com', role: 'Sales Rep', lastLogin: 'Hace 1 hora', status: 'active', initials: 'AT', color: '#00D4AA' },
  { id: '3', name: 'Mario García', email: 'm.garcia@ether666.com', role: 'Sales Rep', lastLogin: 'Hoy 09:14', status: 'active', initials: 'MG', color: '#F59E0B' },
  { id: '4', name: 'Diana Palacios', email: 'd.palacios@ether666.com', role: 'Finance', lastLogin: 'Ayer 16:30', status: 'active', initials: 'DP', color: '#A855F7' },
  { id: '5', name: 'Luis Ramírez', email: 'l.ramirez@ether666.com', role: 'Manager', lastLogin: 'Hoy 11:00', status: 'active', initials: 'LR', color: '#22C55E' },
  { id: '6', name: 'Sofía Mendoza', email: 's.mendoza@ether666.com', role: 'Viewer', lastLogin: 'Hace 3 días', status: 'inactive', initials: 'SM', color: '#EC4899' },
  { id: '7', name: 'Carlos Morales', email: 'c.morales@ether666.com', role: 'Sales Rep', lastLogin: 'Pendiente', status: 'pending', initials: 'CM', color: '#06B6D4' },
];

const INITIAL_NOTIF: NotifPref[] = [
  { id: '1', label: 'Nueva oportunidad asignada', email: true, inApp: true, sms: false },
  { id: '2', label: 'Oportunidad cerrada (ganada/perdida)', email: true, inApp: true, sms: false },
  { id: '3', label: 'Factura vencida', email: true, inApp: true, sms: true },
  { id: '4', label: 'Inventario crítico (stock mínimo)', email: true, inApp: true, sms: false },
  { id: '5', label: 'Nuevo lead asignado', email: false, inApp: true, sms: false },
  { id: '6', label: 'Reporte semanal generado', email: true, inApp: false, sms: false },
  { id: '7', label: 'Insight de IA disponible', email: false, inApp: true, sms: false },
  { id: '8', label: 'Aprobación de cotización requerida', email: true, inApp: true, sms: true },
  { id: '9', label: 'Nuevo comentario en registro', email: false, inApp: true, sms: false },
  { id: '10', label: 'Alerta de seguridad (nuevo acceso)', email: true, inApp: true, sms: true },
];

const ACTIVE_SESSIONS: ActiveSession[] = [
  { id: '1', device: 'MacBook Pro 16"', browser: 'Chrome 124', ip: '189.203.14.22', location: 'Ciudad de México, MX', lastActive: 'Activo ahora', current: true },
  { id: '2', device: 'iPhone 15 Pro', browser: 'Safari Mobile', ip: '189.203.14.22', location: 'Ciudad de México, MX', lastActive: 'Hace 2 horas', current: false },
  { id: '3', device: 'Windows PC', browser: 'Edge 124', ip: '201.159.88.44', location: 'Monterrey, MX', lastActive: 'Ayer 18:30', current: false },
];

const AUDIT_LOG: AuditEntry[] = [
  { id: '1', action: 'Inicio de sesión exitoso', user: 'Alejandro Ruiz', timestamp: 'Hoy 08:45 AM', ip: '189.203.14.22', result: 'success' },
  { id: '2', action: 'Usuario invitado: s.mendoza@ether666.com', user: 'Alejandro Ruiz', timestamp: 'Ayer 03:12 PM', ip: '189.203.14.22', result: 'success' },
  { id: '3', action: 'Intento de acceso no autorizado', user: 'Desconocido', timestamp: 'May 13, 11:22 PM', ip: '45.33.32.156', result: 'error' },
  { id: '4', action: 'Exportación de datos de clientes (CSV)', user: 'Diana Palacios', timestamp: 'May 13, 09:00 AM', ip: '201.159.88.55', result: 'warning' },
  { id: '5', action: 'Cambio de contraseña', user: 'Ana Torres', timestamp: 'May 12, 04:30 PM', ip: '187.190.21.8', result: 'success' },
  { id: '6', action: '2FA activado', user: 'Mario García', timestamp: 'May 11, 10:15 AM', ip: '201.159.88.40', result: 'success' },
];

// ── Helpers ───────────────────────────────────────────────────
function Toggle({ value, onChange }: { value: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      style={{
        width: 44, height: 24, borderRadius: 'var(--radius-full)',
        background: value ? 'var(--color-primary)' : 'var(--color-bg-overlay)',
        border: '1px solid',
        borderColor: value ? 'var(--color-primary)' : 'var(--color-border-default)',
        cursor: 'pointer', position: 'relative', flexShrink: 0,
        transition: 'all var(--transition-fast)',
      }}
    >
      <span style={{
        position: 'absolute', top: 3,
        left: value ? 'calc(100% - 20px)' : 3,
        width: 16, height: 16, borderRadius: '50%',
        background: '#fff', transition: 'left var(--transition-fast)',
      }} />
    </button>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase',
      letterSpacing: '0.08em', color: 'var(--color-text-muted)',
      marginBottom: 'var(--space-2)', marginTop: 'var(--space-2)',
    }}>
      {children}
    </div>
  );
}

function FormRow({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '200px 1fr', gap: 'var(--space-6)',
      alignItems: 'start', padding: 'var(--space-4) 0',
      borderBottom: '1px solid var(--color-border-subtle)',
    }}>
      <div>
        <div style={{ fontWeight: 500, fontSize: 'var(--text-base)', color: 'var(--color-text-primary)' }}>{label}</div>
        {hint && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>{hint}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
}

// ── Sidebar nav item ─────────────────────────────────────────
interface SideNavItemProps {
  id: SettingsSection;
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}

function SideNavItem({ id, label, icon, active, onClick }: SideNavItemProps) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
        padding: 'var(--space-2) var(--space-3)',
        borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer',
        background: active ? 'var(--color-primary-muted)' : 'transparent',
        color: active ? 'var(--color-primary-light)' : 'var(--color-text-secondary)',
        fontWeight: active ? 600 : 400,
        fontSize: 'var(--text-base)',
        transition: 'all var(--transition-fast)',
        textAlign: 'left',
      }}
      onMouseEnter={(e) => {
        if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-bg-hover)';
      }}
      onMouseLeave={(e) => {
        if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
      }}
    >
      <span style={{ color: active ? 'var(--color-primary-light)' : 'var(--color-text-muted)', flexShrink: 0 }}>{icon}</span>
      {label}
      {active && <ChevronRight size={14} style={{ marginLeft: 'auto', flexShrink: 0 }} />}
    </button>
  );
}

// ── Section: Company Settings ─────────────────────────────────
function CompanySection() {
  const [company, setCompany] = useState({
    name: 'Ether666 Enterprise S.A. de C.V.',
    rfc: 'EET240115AB3',
    address: 'Av. Insurgentes Sur 1234, Col. Del Valle, CDMX 03100',
    currency: 'MXN',
    language: 'es',
    timezone: 'America/Mexico_City',
    website: 'https://ether666.com',
    phone: '+52 55 1234 5678',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>Configuración de empresa</h3>
        <p style={{ color: 'var(--color-text-muted)', marginTop: 2 }}>
          Información general, fiscal y regional de tu organización
        </p>
      </div>

      {/* Logo upload */}
      <div className="card" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="card-body">
          <SectionLabel>Identidad visual</SectionLabel>
          <div className="flex items-center gap-6">
            <div style={{
              width: 80, height: 80, borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 28, fontWeight: 700, color: '#fff',
              boxShadow: 'var(--shadow-glow-primary)', flexShrink: 0,
            }}>
              E6
            </div>
            <div>
              <div style={{ fontWeight: 500, marginBottom: 4 }}>Logo de la empresa</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-3)' }}>
                PNG, JPG o SVG. Máximo 2MB. Recomendado: 256x256px
              </div>
              <div className="flex gap-2">
                <button className="btn btn-secondary btn-sm">
                  <Upload size={14} />
                  Subir logo
                </button>
                <button className="btn btn-ghost btn-sm">Eliminar</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="card">
        <div className="card-body">
          <SectionLabel>Datos generales</SectionLabel>

          <FormRow label="Nombre de la empresa">
            <input className="input" value={company.name}
              onChange={(e) => setCompany((p) => ({ ...p, name: e.target.value }))} />
          </FormRow>

          <FormRow label="RFC" hint="Registro Federal de Contribuyentes (México)">
            <input className="input" value={company.rfc}
              onChange={(e) => setCompany((p) => ({ ...p, rfc: e.target.value }))}
              style={{ fontFamily: 'var(--font-mono)' }} />
          </FormRow>

          <FormRow label="Sitio web">
            <input className="input" value={company.website}
              onChange={(e) => setCompany((p) => ({ ...p, website: e.target.value }))} />
          </FormRow>

          <FormRow label="Teléfono principal">
            <input className="input" value={company.phone}
              onChange={(e) => setCompany((p) => ({ ...p, phone: e.target.value }))} />
          </FormRow>

          <FormRow label="Dirección fiscal">
            <textarea className="input" value={company.address}
              onChange={(e) => setCompany((p) => ({ ...p, address: e.target.value }))}
              style={{ minHeight: 70 }} />
          </FormRow>

          <SectionLabel>Configuración regional</SectionLabel>

          <FormRow label="Moneda" hint="Moneda predeterminada para transacciones">
            <select className="input" value={company.currency}
              onChange={(e) => setCompany((p) => ({ ...p, currency: e.target.value }))}>
              <option value="MXN">MXN — Peso Mexicano</option>
              <option value="USD">USD — Dólar Estadounidense</option>
              <option value="EUR">EUR — Euro</option>
              <option value="COP">COP — Peso Colombiano</option>
              <option value="BRL">BRL — Real Brasileño</option>
            </select>
          </FormRow>

          <FormRow label="Idioma de la interfaz">
            <select className="input" value={company.language}
              onChange={(e) => setCompany((p) => ({ ...p, language: e.target.value }))}>
              <option value="es">Español (México)</option>
              <option value="es-419">Español (Latinoamérica)</option>
              <option value="en">English</option>
              <option value="pt">Português</option>
            </select>
          </FormRow>

          <FormRow label="Zona horaria">
            <select className="input" value={company.timezone}
              onChange={(e) => setCompany((p) => ({ ...p, timezone: e.target.value }))}>
              <option value="America/Mexico_City">America/Mexico_City (UTC-6)</option>
              <option value="America/Monterrey">America/Monterrey (UTC-6)</option>
              <option value="America/Cancun">America/Cancun (UTC-5)</option>
              <option value="America/Bogota">America/Bogota (UTC-5)</option>
              <option value="America/Lima">America/Lima (UTC-5)</option>
              <option value="America/Sao_Paulo">America/Sao_Paulo (UTC-3)</option>
              <option value="America/New_York">America/New_York (UTC-5)</option>
            </select>
          </FormRow>
        </div>
        <div className="card-footer flex justify-end gap-3">
          <button className="btn btn-secondary">Descartar cambios</button>
          <button className="btn btn-primary" onClick={handleSave}>
            {saved ? <><Check size={14} /> Guardado</> : 'Guardar cambios'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Section: User Management ──────────────────────────────────
const ROLE_COLORS: Record<string, string> = {
  Admin: 'var(--color-error)',
  Manager: 'var(--color-primary)',
  'Sales Rep': 'var(--color-success)',
  Finance: 'var(--color-warning)',
  Viewer: 'var(--color-text-muted)',
};

const STATUS_BADGES: Record<string, { bg: string; color: string; label: string }> = {
  active: { bg: 'var(--color-success-muted)', color: 'var(--color-success)', label: 'Activo' },
  inactive: { bg: 'var(--color-bg-overlay)', color: 'var(--color-text-muted)', label: 'Inactivo' },
  pending: { bg: 'var(--color-warning-muted)', color: 'var(--color-warning)', label: 'Pendiente' },
};

function UsersSection() {
  const [users, setUsers] = useState<UserRecord[]>(INITIAL_USERS);
  const [showInvite, setShowInvite] = useState(false);
  const [invite, setInvite] = useState({ email: '', role: 'Sales Rep' as UserRecord['role'] });

  const handleInvite = () => {
    if (!invite.email.trim()) return;
    const parts = invite.email.split('@')[0].split('.');
    const initials = parts.map((p: string) => p[0]?.toUpperCase() || '').join('').slice(0, 2);
    const colors = ['#6C63FF', '#00D4AA', '#F59E0B', '#A855F7', '#22C55E', '#EC4899', '#06B6D4'];
    setUsers((prev) => [...prev, {
      id: Date.now().toString(),
      name: invite.email.split('@')[0].replace('.', ' '),
      email: invite.email,
      role: invite.role,
      lastLogin: 'Pendiente',
      status: 'pending',
      initials,
      color: colors[prev.length % colors.length],
    }]);
    setInvite({ email: '', role: 'Sales Rep' });
    setShowInvite(false);
  };

  const removeUser = (id: string) => setUsers((prev) => prev.filter((u) => u.id !== id));

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-6)' }}>
        <div>
          <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>Gestión de usuarios</h3>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 2 }}>
            {users.filter((u) => u.status === 'active').length} usuarios activos · {users.length} total
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowInvite(true)}>
          <Plus size={16} />
          Invitar usuario
        </button>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                {['Usuario', 'Rol', 'Último acceso', 'Estado', 'Acciones'].map((h) => (
                  <th key={h} style={{
                    padding: 'var(--space-3) var(--space-4)',
                    background: 'var(--color-bg-overlay)',
                    color: 'var(--color-text-muted)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    borderBottom: '1px solid var(--color-border-subtle)',
                    textAlign: 'left',
                    whiteSpace: 'nowrap',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => {
                const sb = STATUS_BADGES[u.status];
                return (
                  <tr key={u.id} style={{
                    borderBottom: i < users.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
                  }}>
                    <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                      <div className="flex items-center gap-3">
                        <div style={{
                          width: 34, height: 34, borderRadius: 'var(--radius-full)',
                          background: u.color + '30', border: `1px solid ${u.color}50`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 'var(--text-xs)', fontWeight: 700, color: u.color, flexShrink: 0,
                        }}>
                          {u.initials}
                        </div>
                        <div>
                          <div style={{ fontWeight: 500, fontSize: 'var(--text-base)' }}>{u.name}</div>
                          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                      <span style={{
                        fontSize: 'var(--text-xs)', fontWeight: 600, padding: '2px 8px',
                        borderRadius: 'var(--radius-full)',
                        background: ROLE_COLORS[u.role] + '20',
                        color: ROLE_COLORS[u.role],
                        border: `1px solid ${ROLE_COLORS[u.role]}30`,
                      }}>
                        {u.role}
                      </span>
                    </td>
                    <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                      {u.lastLogin}
                    </td>
                    <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                      <span style={{
                        fontSize: 'var(--text-xs)', fontWeight: 600, padding: '2px 8px',
                        borderRadius: 'var(--radius-full)',
                        background: sb.bg, color: sb.color,
                      }}>
                        {sb.label}
                      </span>
                    </td>
                    <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                      <div className="flex items-center gap-1">
                        <button className="btn btn-ghost btn-icon btn-icon-sm" title="Editar">
                          <ChevronRight size={14} />
                        </button>
                        {u.id !== '1' && (
                          <button className="btn btn-ghost btn-icon btn-icon-sm"
                            style={{ color: 'var(--color-error)' }}
                            onClick={() => removeUser(u.id)} title="Eliminar">
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite modal */}
      {showInvite && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
          zIndex: 'var(--z-modal)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div className="card" style={{ width: 460, maxWidth: '95vw' }}>
            <div className="card-header">
              <h4>Invitar usuario</h4>
              <button className="btn btn-ghost btn-icon btn-icon-sm" onClick={() => setShowInvite(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div className="input-wrapper">
                <label className="input-label">Correo electrónico</label>
                <input className="input" type="email" placeholder="usuario@empresa.com"
                  value={invite.email} onChange={(e) => setInvite((p) => ({ ...p, email: e.target.value }))} />
              </div>
              <div className="input-wrapper">
                <label className="input-label">Rol</label>
                <select className="input" value={invite.role}
                  onChange={(e) => setInvite((p) => ({ ...p, role: e.target.value as UserRecord['role'] }))}>
                  {['Admin', 'Manager', 'Sales Rep', 'Finance', 'Viewer'].map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div style={{
                padding: 'var(--space-3)', borderRadius: 'var(--radius-md)',
                background: 'var(--color-info-muted)', border: '1px solid rgba(59,130,246,0.3)',
                fontSize: 'var(--text-xs)', color: 'var(--color-info)',
              }}>
                Se enviará un correo de invitación con instrucciones para crear su cuenta en Ether666.
              </div>
            </div>
            <div className="card-footer flex justify-end gap-3">
              <button className="btn btn-secondary" onClick={() => setShowInvite(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={handleInvite} disabled={!invite.email.trim()}>
                <Mail size={14} />
                Enviar invitación
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Section: Integrations ─────────────────────────────────────
const INTEGRATIONS_DATA: Integration[] = [
  {
    id: 'whatsapp', name: 'WhatsApp Business', description: 'Envía mensajes y notificaciones directamente desde CRM', icon: <MessageSquare size={20} />, iconColor: '#25D366', connected: true,
  },
  {
    id: 'gmail', name: 'Gmail / Outlook', description: 'Sincroniza correos y actividades con tus contactos', icon: <Mail size={20} />, iconColor: '#EA4335', connected: true, badge: '2 cuentas',
  },
  {
    id: 'stripe', name: 'Stripe', description: 'Procesamiento de pagos en línea con tarjeta', icon: <CreditCard size={20} />, iconColor: '#635BFF', connected: false,
  },
  {
    id: 'mercadopago', name: 'Mercado Pago', description: 'Pagos en línea para México y Latinoamérica', icon: <DollarSign size={20} />, iconColor: '#009EE3', connected: true,
  },
  {
    id: 'sat', name: 'SAT / CFDI', description: 'Timbrado electrónico de facturas ante el SAT México', icon: <Receipt size={20} />, iconColor: '#CC0000', connected: true, badge: 'Certificado vigente',
  },
  {
    id: 'slack', name: 'Slack', description: 'Recibe alertas y notificaciones en tus canales', icon: <Slack size={20} />, iconColor: '#4A154B', connected: false,
  },
  {
    id: 'zapier', name: 'Zapier', description: 'Conecta Ether666 con más de 5,000 aplicaciones', icon: <Zap size={20} />, iconColor: '#FF4A00', connected: false,
  },
];

const API_KEYS = [
  { id: '1', name: 'Producción — API Key principal', key: 'eth_prod_sk_7xKm2jPqR8nLwD4fH9vQc3bZ6sY1tN5', lastUsed: 'Hace 2 min', created: 'Jan 15, 2024' },
  { id: '2', name: 'Staging — Desarrollo', key: 'eth_stg_sk_4wVm9kLpJ2qR8nBfG6hXc1dZ3sT7yN0', lastUsed: 'Hace 3 días', created: 'Mar 01, 2024' },
];

function IntegrationsSection() {
  const [integrations, setIntegrations] = useState<Integration[]>(INTEGRATIONS_DATA);
  const [hiddenKeys, setHiddenKeys] = useState<Set<string>>(new Set(['1', '2']));
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const toggleIntegration = (id: string) => {
    setIntegrations((prev) => prev.map((i) => i.id === id ? { ...i, connected: !i.connected } : i));
  };

  const toggleKeyVisibility = (id: string) => {
    setHiddenKeys((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const copyKey = (id: string, key: string) => {
    navigator.clipboard.writeText(key).catch(() => {});
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const maskKey = (key: string) => key.slice(0, 12) + '•'.repeat(24) + key.slice(-4);

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>Integraciones</h3>
        <p style={{ color: 'var(--color-text-muted)', marginTop: 2 }}>
          Conecta Ether666 con tus herramientas favoritas
        </p>
      </div>

      {/* Integration cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        {integrations.map((integ) => (
          <div key={integ.id} className="card">
            <div className="card-body">
              <div className="flex items-start gap-4">
                <div style={{
                  width: 44, height: 44, borderRadius: 'var(--radius-lg)', flexShrink: 0,
                  background: integ.iconColor + '20',
                  border: `1px solid ${integ.iconColor}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: integ.iconColor,
                }}>
                  {integ.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>{integ.name}</span>
                    {integ.badge && (
                      <span className="badge badge-accent" style={{ fontSize: 'var(--text-xs)' }}>
                        {integ.badge}
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-3)' }}>
                    {integ.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span style={{
                      fontSize: 'var(--text-xs)', fontWeight: 600,
                      color: integ.connected ? 'var(--color-success)' : 'var(--color-text-muted)',
                    }}>
                      {integ.connected ? '● Conectado' : '○ No conectado'}
                    </span>
                    <Toggle value={integ.connected} onChange={() => toggleIntegration(integ.id)} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* API Keys */}
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-4)' }}>
          <Key size={18} style={{ color: 'var(--color-primary)' }} />
          <h4>API Keys</h4>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {API_KEYS.map((apiKey) => (
            <div key={apiKey.id} className="card">
              <div className="card-body">
                <div className="flex items-start gap-4">
                  <div style={{
                    width: 38, height: 38, borderRadius: 'var(--radius-md)', flexShrink: 0,
                    background: 'var(--color-primary-muted)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--color-primary)',
                  }}>
                    <Key size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{apiKey.name}</div>
                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
                      color: 'var(--color-text-secondary)',
                      background: 'var(--color-bg-overlay)', padding: '4px 8px',
                      borderRadius: 'var(--radius-sm)', marginBottom: 'var(--space-2)',
                      wordBreak: 'break-all',
                    }}>
                      {hiddenKeys.has(apiKey.id) ? maskKey(apiKey.key) : apiKey.key}
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                      Creado: {apiKey.created} · Último uso: {apiKey.lastUsed}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button className="btn btn-ghost btn-icon btn-icon-sm"
                      onClick={() => toggleKeyVisibility(apiKey.id)}
                      title={hiddenKeys.has(apiKey.id) ? 'Mostrar' : 'Ocultar'}>
                      {hiddenKeys.has(apiKey.id) ? <Eye size={14} /> : <EyeOff size={14} />}
                    </button>
                    <button className="btn btn-ghost btn-icon btn-icon-sm"
                      onClick={() => copyKey(apiKey.id, apiKey.key)}
                      title="Copiar">
                      {copiedKey === apiKey.id ? <Check size={14} style={{ color: 'var(--color-success)' }} /> : <Copy size={14} />}
                    </button>
                    <button className="btn btn-ghost btn-icon btn-icon-sm"
                      title="Regenerar"
                      style={{ color: 'var(--color-warning)' }}>
                      <RefreshCw size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <button className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: 4 }}>
            <Plus size={14} />
            Generar nueva API Key
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Section: Notifications ────────────────────────────────────
function NotificationsSection() {
  const [prefs, setPrefs] = useState<NotifPref[]>(INITIAL_NOTIF);
  const [saved, setSaved] = useState(false);

  const toggle = (id: string, channel: 'email' | 'inApp' | 'sms') => {
    setPrefs((prev) => prev.map((p) => p.id === id ? { ...p, [channel]: !p[channel] } : p));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>Preferencias de notificación</h3>
        <p style={{ color: 'var(--color-text-muted)', marginTop: 2 }}>
          Elige cómo y cuándo recibir alertas del sistema
        </p>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                {['Evento', 'Email', 'En la app', 'SMS'].map((h) => (
                  <th key={h} style={{
                    padding: 'var(--space-3) var(--space-4)',
                    background: 'var(--color-bg-overlay)',
                    color: 'var(--color-text-muted)',
                    fontSize: 'var(--text-xs)', fontWeight: 600,
                    textTransform: 'uppercase', letterSpacing: '0.06em',
                    borderBottom: '1px solid var(--color-border-subtle)',
                    textAlign: 'left',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {prefs.map((pref, i) => (
                <tr key={pref.id} style={{ borderBottom: i < prefs.length - 1 ? '1px solid var(--color-border-subtle)' : 'none' }}>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--text-sm)' }}>
                    {pref.label}
                  </td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                    <Toggle value={pref.email} onChange={() => toggle(pref.id, 'email')} />
                  </td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                    <Toggle value={pref.inApp} onChange={() => toggle(pref.id, 'inApp')} />
                  </td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                    <Toggle value={pref.sms} onChange={() => toggle(pref.id, 'sms')} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card-footer flex justify-end gap-3">
          <button className="btn btn-secondary" onClick={() => setPrefs(INITIAL_NOTIF)}>
            Restablecer defaults
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            {saved ? <><Check size={14} /> Guardado</> : 'Guardar preferencias'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Section: Appearance ───────────────────────────────────────
const ACCENT_COLORS = [
  { name: 'Índigo', value: '#6C63FF' },
  { name: 'Teal', value: '#00D4AA' },
  { name: 'Violeta', value: '#A855F7' },
  { name: 'Naranja', value: '#F97316' },
  { name: 'Rosa', value: '#EC4899' },
  { name: 'Cyan', value: '#06B6D4' },
];

function AppearanceSection() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [accent, setAccent] = useState('#6C63FF');
  const [density, setDensity] = useState<'compact' | 'normal' | 'comfortable'>('normal');
  const [language, setLanguage] = useState('es');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>Apariencia</h3>
        <p style={{ color: 'var(--color-text-muted)', marginTop: 2 }}>
          Personaliza el aspecto visual de la interfaz
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        {/* Theme toggle */}
        <div className="card">
          <div className="card-body">
            <SectionLabel>Tema</SectionLabel>
            <div className="flex gap-4">
              {(['dark', 'light'] as const).map((t) => (
                <button key={t} onClick={() => setTheme(t)} style={{
                  flex: 1, height: 80, borderRadius: 'var(--radius-lg)',
                  border: `2px solid ${theme === t ? 'var(--color-primary)' : 'var(--color-border-subtle)'}`,
                  background: t === 'dark' ? '#0C0E1A' : '#F8F9FA',
                  cursor: 'pointer', display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: 8,
                  transition: 'border-color var(--transition-fast)',
                  position: 'relative', overflow: 'hidden',
                }}>
                  <div style={{
                    width: '60%', height: 8,
                    background: t === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)',
                    borderRadius: 4,
                  }} />
                  <div style={{
                    width: '40%', height: 8,
                    background: t === 'dark' ? '#6C63FF' : '#5249CC',
                    borderRadius: 4,
                  }} />
                  <span style={{
                    fontSize: 'var(--text-xs)', fontWeight: 600,
                    color: t === 'dark' ? '#E8EAF6' : '#1A1D2E',
                  }}>
                    {t === 'dark' ? 'Oscuro' : 'Claro'}
                  </span>
                  {theme === t && (
                    <div style={{
                      position: 'absolute', top: 8, right: 8,
                      background: 'var(--color-primary)', borderRadius: '50%',
                      width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Check size={10} color="#fff" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Accent color */}
        <div className="card">
          <div className="card-body">
            <SectionLabel>Color de acento</SectionLabel>
            <div className="flex gap-3 flex-wrap">
              {ACCENT_COLORS.map((c) => (
                <button key={c.value} onClick={() => setAccent(c.value)} title={c.name} style={{
                  width: 42, height: 42, borderRadius: 'var(--radius-full)',
                  background: c.value, border: `3px solid`,
                  borderColor: accent === c.value ? '#fff' : 'transparent',
                  cursor: 'pointer', outline: accent === c.value ? `2px solid ${c.value}` : 'none',
                  outlineOffset: 2, transition: 'all var(--transition-fast)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: accent === c.value ? `0 0 12px ${c.value}60` : 'none',
                }}>
                  {accent === c.value && <Check size={14} color="#fff" />}
                </button>
              ))}
            </div>
            <div style={{ marginTop: 'var(--space-3)', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
              Color seleccionado: <strong style={{ color: accent }}>{ACCENT_COLORS.find((c) => c.value === accent)?.name}</strong>
            </div>
          </div>
        </div>

        {/* Density */}
        <div className="card">
          <div className="card-body">
            <SectionLabel>Densidad de la interfaz</SectionLabel>
            <div className="flex gap-3">
              {(['compact', 'normal', 'comfortable'] as const).map((d) => (
                <button key={d} onClick={() => setDensity(d)} style={{
                  flex: 1, padding: 'var(--space-3)', borderRadius: 'var(--radius-md)',
                  border: `1px solid ${density === d ? 'var(--color-primary)' : 'var(--color-border-subtle)'}`,
                  background: density === d ? 'var(--color-primary-muted)' : 'transparent',
                  cursor: 'pointer', textAlign: 'center',
                  color: density === d ? 'var(--color-primary-light)' : 'var(--color-text-secondary)',
                  fontSize: 'var(--text-sm)', fontWeight: density === d ? 600 : 400,
                  transition: 'all var(--transition-fast)',
                }}>
                  {d === 'compact' ? 'Compacta' : d === 'normal' ? 'Normal' : 'Cómoda'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Language */}
        <div className="card">
          <div className="card-body">
            <SectionLabel>Idioma personal</SectionLabel>
            <select className="input" value={language}
              onChange={(e) => setLanguage(e.target.value)}
              style={{ maxWidth: 300 }}>
              <option value="es">Español (México)</option>
              <option value="es-419">Español (Latinoamérica)</option>
              <option value="en">English</option>
              <option value="pt">Português</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="btn btn-primary" onClick={handleSave}>
            {saved ? <><Check size={14} /> Guardado</> : 'Aplicar cambios'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Section: Security ─────────────────────────────────────────
function SecuritySection() {
  const [twoFA, setTwoFA] = useState(true);
  const [sessions, setSessions] = useState<ActiveSession[]>(ACTIVE_SESSIONS);
  const [showRevokeAll, setShowRevokeAll] = useState(false);

  const revokeSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id === id ? s.current : true));
  };

  const auditColors: Record<AuditEntry['result'], string> = {
    success: 'var(--color-success)',
    warning: 'var(--color-warning)',
    error: 'var(--color-error)',
  };

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>Seguridad</h3>
        <p style={{ color: 'var(--color-text-muted)', marginTop: 2 }}>
          Gestiona el acceso, autenticación y auditoría de tu cuenta
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        {/* 2FA */}
        <div className="card">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div style={{
                  width: 42, height: 42, borderRadius: 'var(--radius-md)',
                  background: 'var(--color-success-muted)', color: 'var(--color-success)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Smartphone size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>
                    Autenticación de dos factores (2FA)
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>
                    Protección adicional mediante código TOTP (Google Authenticator, Authy)
                  </div>
                  {twoFA && (
                    <span className="badge badge-success" style={{ marginTop: 4 }}>Habilitado</span>
                  )}
                </div>
              </div>
              <Toggle value={twoFA} onChange={() => setTwoFA((v) => !v)} />
            </div>
            {!twoFA && (
              <div style={{
                marginTop: 'var(--space-3)', padding: 'var(--space-3)',
                background: 'var(--color-error-muted)', borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(239,68,68,0.3)',
                fontSize: 'var(--text-xs)', color: 'var(--color-error)',
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <AlertTriangle size={14} />
                Recomendamos mantener el 2FA activado para proteger tu cuenta.
              </div>
            )}
          </div>
        </div>

        {/* Change password */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center gap-2">
              <Key size={16} style={{ color: 'var(--color-primary)' }} />
              <h4>Cambiar contraseña</h4>
            </div>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div className="input-wrapper">
              <label className="input-label">Contraseña actual</label>
              <input className="input" type="password" placeholder="••••••••••" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div className="input-wrapper">
                <label className="input-label">Nueva contraseña</label>
                <input className="input" type="password" placeholder="••••••••••" />
              </div>
              <div className="input-wrapper">
                <label className="input-label">Confirmar contraseña</label>
                <input className="input" type="password" placeholder="••••••••••" />
              </div>
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
              Mínimo 12 caracteres. Usa letras mayúsculas, números y símbolos.
            </div>
          </div>
          <div className="card-footer flex justify-end">
            <button className="btn btn-primary btn-sm">Actualizar contraseña</button>
          </div>
        </div>

        {/* Active sessions */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center gap-2">
              <Monitor size={16} style={{ color: 'var(--color-primary)' }} />
              <h4>Sesiones activas</h4>
            </div>
            <button className="btn btn-danger btn-sm" onClick={() => setShowRevokeAll(true)}>
              <LogOut size={14} />
              Cerrar otras sesiones
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {sessions.map((session, i) => (
              <div key={session.id} style={{
                padding: 'var(--space-4) var(--space-6)',
                borderBottom: i < sessions.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
              }}>
                <div className="flex items-start gap-4">
                  <div style={{
                    width: 38, height: 38, borderRadius: 'var(--radius-md)', flexShrink: 0,
                    background: session.current ? 'var(--color-success-muted)' : 'var(--color-bg-overlay)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: session.current ? 'var(--color-success)' : 'var(--color-text-muted)',
                  }}>
                    <Monitor size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
                      <span style={{ fontWeight: 600 }}>{session.device}</span>
                      {session.current && <span className="badge badge-success">Sesión actual</span>}
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                      {session.browser} · {session.ip} · {session.location}
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>
                      Último acceso: {session.lastActive}
                    </div>
                  </div>
                  {!session.current && (
                    <button className="btn btn-ghost btn-sm" style={{ color: 'var(--color-error)', flexShrink: 0 }}
                      onClick={() => revokeSession(session.id)}>
                      <X size={14} />
                      Revocar
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audit log */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center gap-2">
              <Shield size={16} style={{ color: 'var(--color-primary)' }} />
              <h4>Registro de auditoría</h4>
            </div>
            <button className="btn btn-secondary btn-sm">
              <Download size={14} />
              Exportar log
            </button>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  {['Evento', 'Usuario', 'Fecha / Hora', 'IP', 'Resultado'].map((h) => (
                    <th key={h} style={{
                      padding: 'var(--space-3) var(--space-4)',
                      background: 'var(--color-bg-overlay)',
                      color: 'var(--color-text-muted)',
                      fontSize: 'var(--text-xs)', fontWeight: 600,
                      textTransform: 'uppercase', letterSpacing: '0.06em',
                      borderBottom: '1px solid var(--color-border-subtle)',
                      textAlign: 'left', whiteSpace: 'nowrap',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {AUDIT_LOG.map((entry, i) => (
                  <tr key={entry.id} style={{ borderBottom: i < AUDIT_LOG.length - 1 ? '1px solid var(--color-border-subtle)' : 'none' }}>
                    <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--text-sm)' }}>
                      {entry.action}
                    </td>
                    <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                      {entry.user}
                    </td>
                    <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
                      {entry.timestamp}
                    </td>
                    <td style={{ padding: 'var(--space-3) var(--space-4)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                      {entry.ip}
                    </td>
                    <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: 4,
                        fontSize: 'var(--text-xs)', fontWeight: 600,
                        color: auditColors[entry.result],
                      }}>
                        <span style={{
                          width: 6, height: 6, borderRadius: '50%',
                          background: auditColors[entry.result],
                        }} />
                        {entry.result === 'success' ? 'Exitoso' : entry.result === 'warning' ? 'Advertencia' : 'Error'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Confirm revoke modal */}
      {showRevokeAll && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
          zIndex: 'var(--z-modal)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div className="card" style={{ width: 420, maxWidth: '95vw' }}>
            <div className="card-body" style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
              <div style={{
                width: 56, height: 56, borderRadius: 'var(--radius-full)',
                background: 'var(--color-error-muted)', margin: '0 auto var(--space-4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <LogOut size={24} style={{ color: 'var(--color-error)' }} />
              </div>
              <h4 style={{ marginBottom: 'var(--space-2)' }}>¿Cerrar todas las sesiones?</h4>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-6)' }}>
                Se cerrarán todas las sesiones activas excepto la actual. Tendrás que volver a iniciar sesión en todos tus dispositivos.
              </p>
              <div className="flex justify-center gap-3">
                <button className="btn btn-secondary" onClick={() => setShowRevokeAll(false)}>Cancelar</button>
                <button className="btn btn-danger" onClick={() => {
                  setSessions((prev) => prev.filter((s) => s.current));
                  setShowRevokeAll(false);
                }}>
                  <LogOut size={14} />
                  Cerrar otras sesiones
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Download icon (not in lucide-react older versions) ────────
function Download({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

// ── Main SettingsModule ───────────────────────────────────────
const SETTINGS_NAV: {
  id: SettingsSection;
  label: string;
  icon: React.ReactNode;
}[] = [
  { id: 'company', label: 'Empresa', icon: <Building2 size={16} /> },
  { id: 'users', label: 'Usuarios', icon: <Users size={16} /> },
  { id: 'integrations', label: 'Integraciones', icon: <Link2 size={16} /> },
  { id: 'notifications', label: 'Notificaciones', icon: <Bell size={16} /> },
  { id: 'appearance', label: 'Apariencia', icon: <Palette size={16} /> },
  { id: 'security', label: 'Seguridad', icon: <Shield size={16} /> },
];

export default function SettingsModule() {
  const [activeSection, setActiveSection] = useState<SettingsSection>('company');

  const renderSection = () => {
    switch (activeSection) {
      case 'company': return <CompanySection />;
      case 'users': return <UsersSection />;
      case 'integrations': return <IntegrationsSection />;
      case 'notifications': return <NotificationsSection />;
      case 'appearance': return <AppearanceSection />;
      case 'security': return <SecuritySection />;
    }
  };

  return (
    <div>
      {/* Page header */}
      <div className="page-header">
        <div className="page-title-block">
          <h1 className="page-title">Configuración</h1>
          <p className="page-subtitle">Administra tu empresa, usuarios, integraciones y preferencias del sistema</p>
        </div>
      </div>

      {/* Content: sidebar + section */}
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 'var(--space-6)', alignItems: 'start' }}>
        {/* Settings sidebar */}
        <div className="card" style={{ position: 'sticky', top: 'var(--space-6)' }}>
          <div className="card-body" style={{ padding: 'var(--space-3)' }}>
            <div style={{
              fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase',
              letterSpacing: '0.08em', color: 'var(--color-text-muted)',
              padding: 'var(--space-2) var(--space-3)', marginBottom: 'var(--space-1)',
            }}>
              Ajustes
            </div>
            {SETTINGS_NAV.map((item) => (
              <SideNavItem
                key={item.id}
                id={item.id}
                label={item.label}
                icon={item.icon}
                active={activeSection === item.id}
                onClick={() => setActiveSection(item.id)}
              />
            ))}
          </div>
        </div>

        {/* Section content */}
        <div>
          {renderSection()}
        </div>
      </div>
    </div>
  );
}
