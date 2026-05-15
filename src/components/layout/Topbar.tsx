import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, NavLink } from 'react-router-dom';
import {
  Menu,
  Search,
  Plus,
  Bell,
  Sparkles,
  ChevronRight,
  User,
  Settings,
  LogOut,
  Clock,
  X,
  CheckCheck,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

/* ── Breadcrumb map ─────────────────────────────────────────── */
const ROUTE_META: Record<
  string,
  { title: string; crumbs: Array<{ label: string; path?: string }> }
> = {
  '/': {
    title: 'Dashboard',
    crumbs: [{ label: 'Dashboard' }],
  },
  '/360': {
    title: 'Vista 360',
    crumbs: [{ label: 'Vista 360' }],
  },
  '/crm': {
    title: 'CRM',
    crumbs: [{ label: 'CRM' }],
  },
  '/crm/cuentas': {
    title: 'Cuentas',
    crumbs: [{ label: 'CRM', path: '/crm' }, { label: 'Cuentas' }],
  },
  '/crm/contactos': {
    title: 'Contactos',
    crumbs: [{ label: 'CRM', path: '/crm' }, { label: 'Contactos' }],
  },
  '/crm/oportunidades': {
    title: 'Oportunidades',
    crumbs: [{ label: 'CRM', path: '/crm' }, { label: 'Oportunidades' }],
  },
  '/sales': {
    title: 'Ventas',
    crumbs: [{ label: 'Ventas' }],
  },
  '/sales/pipeline': {
    title: 'Pipeline',
    crumbs: [{ label: 'Ventas', path: '/sales' }, { label: 'Pipeline' }],
  },
  '/sales/ordenes': {
    title: 'Órdenes',
    crumbs: [{ label: 'Ventas', path: '/sales' }, { label: 'Órdenes' }],
  },
  '/sales/pronostico': {
    title: 'Pronóstico',
    crumbs: [{ label: 'Ventas', path: '/sales' }, { label: 'Pronóstico' }],
  },
  '/cpq': {
    title: 'CPQ',
    crumbs: [{ label: 'CPQ' }],
  },
  '/cpq/catalogo': {
    title: 'Catálogo',
    crumbs: [{ label: 'CPQ', path: '/cpq' }, { label: 'Catálogo' }],
  },
  '/cpq/configurador': {
    title: 'Configurador',
    crumbs: [{ label: 'CPQ', path: '/cpq' }, { label: 'Configurador' }],
  },
  '/cpq/cotizaciones': {
    title: 'Cotizaciones',
    crumbs: [{ label: 'CPQ', path: '/cpq' }, { label: 'Cotizaciones' }],
  },
  '/cpq/aprobaciones': {
    title: 'Aprobaciones',
    crumbs: [{ label: 'CPQ', path: '/cpq' }, { label: 'Aprobaciones' }],
  },
  '/marketing': {
    title: 'Marketing',
    crumbs: [{ label: 'Marketing' }],
  },
  '/marketing/campanas': {
    title: 'Campañas',
    crumbs: [{ label: 'Marketing', path: '/marketing' }, { label: 'Campañas' }],
  },
  '/marketing/leads': {
    title: 'Leads',
    crumbs: [{ label: 'Marketing', path: '/marketing' }, { label: 'Leads' }],
  },
  '/marketing/automatizacion': {
    title: 'Automatización',
    crumbs: [{ label: 'Marketing', path: '/marketing' }, { label: 'Automatización' }],
  },
  '/finance': {
    title: 'Finanzas',
    crumbs: [{ label: 'Finanzas' }],
  },
  '/finance/facturas': {
    title: 'Facturas',
    crumbs: [{ label: 'Finanzas', path: '/finance' }, { label: 'Facturas' }],
  },
  '/finance/cobrar': {
    title: 'Cuentas x Cobrar',
    crumbs: [{ label: 'Finanzas', path: '/finance' }, { label: 'Cuentas x Cobrar' }],
  },
  '/finance/pagar': {
    title: 'Cuentas x Pagar',
    crumbs: [{ label: 'Finanzas', path: '/finance' }, { label: 'Cuentas x Pagar' }],
  },
  '/inventory': {
    title: 'Inventario',
    crumbs: [{ label: 'Inventario' }],
  },
  '/projects': {
    title: 'Proyectos',
    crumbs: [{ label: 'Proyectos' }],
  },
  '/hr': {
    title: 'Recursos Humanos',
    crumbs: [{ label: 'Recursos Humanos' }],
  },
  '/ai': {
    title: 'IA & Analytics',
    crumbs: [{ label: 'IA & Analytics' }],
  },
  '/settings': {
    title: 'Configuración',
    crumbs: [{ label: 'Configuración' }],
  },
};

/* ── Resolve route meta from current pathname ───────────────── */
function useRouteMeta() {
  const location = useLocation();
  const pathname = location.pathname;

  // Exact match first, then longest-prefix match
  if (ROUTE_META[pathname]) return ROUTE_META[pathname];

  let bestMatch = '';
  for (const route of Object.keys(ROUTE_META)) {
    if (pathname.startsWith(route) && route.length > bestMatch.length && route !== '/') {
      bestMatch = route;
    }
  }
  return (
    ROUTE_META[bestMatch] ?? {
      title: 'Ether666',
      crumbs: [{ label: 'Inicio' }],
    }
  );
}

/* ── Live clock ─────────────────────────────────────────────── */
function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/* ── Notification type badge color ─────────────────────────── */
const NOTIF_TYPE_COLOR: Record<string, string> = {
  info: 'var(--color-info)',
  success: 'var(--color-success)',
  warning: 'var(--color-warning)',
  error: 'var(--color-error)',
};

/* ── Notifications Panel ────────────────────────────────────── */
interface NotificationsPanelProps {
  onClose: () => void;
}

function NotificationsPanel({ onClose }: NotificationsPanelProps) {
  const { notifications, unreadCount, markAllRead } = useApp();
  const panelRef = useRef<HTMLDivElement>(null);

  /* Close on outside click */
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  function timeAgo(date: Date) {
    const diff = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diff < 60) return 'hace un momento';
    if (diff < 3600) return `hace ${Math.floor(diff / 60)} min`;
    if (diff < 86400) return `hace ${Math.floor(diff / 3600)} h`;
    return `hace ${Math.floor(diff / 86400)} d`;
  }

  return (
    <div
      ref={panelRef}
      className="dropdown-menu animate-slide-up"
      style={{ width: '360px', right: 0, top: 'calc(100% + 8px)' }}
      role="dialog"
      aria-label="Notificaciones"
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 'var(--space-4)',
          borderBottom: '1px solid var(--color-border-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontWeight: 'var(--font-semibold)', fontSize: 'var(--text-base)' }}>
            Notificaciones
          </span>
          {unreadCount > 0 && (
            <span
              className="badge badge-primary"
              style={{ fontSize: 'var(--text-xs)' }}
            >
              {unreadCount} nuevas
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
          {unreadCount > 0 && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={markAllRead}
              title="Marcar todas como leídas"
              style={{ gap: 'var(--space-1)', fontSize: 'var(--text-xs)' }}
            >
              <CheckCheck size={13} />
              Leer todas
            </button>
          )}
          <button
            type="button"
            className="btn btn-ghost btn-icon btn-icon-sm"
            onClick={onClose}
            aria-label="Cerrar notificaciones"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* List */}
      <div style={{ maxHeight: '380px', overflowY: 'auto' }}>
        {notifications.length === 0 ? (
          <div style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            No hay notificaciones
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className="dropdown-item"
              style={{
                alignItems: 'flex-start',
                gap: 'var(--space-3)',
                padding: 'var(--space-3) var(--space-4)',
                background: notif.read ? 'transparent' : 'var(--color-primary-muted)',
                borderLeft: `3px solid ${NOTIF_TYPE_COLOR[notif.type] ?? 'var(--color-primary)'}`,
                cursor: 'default',
              }}
            >
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: 'var(--radius-full)',
                  background: notif.read ? 'transparent' : NOTIF_TYPE_COLOR[notif.type],
                  flexShrink: 0,
                  marginTop: '5px',
                }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 'var(--text-sm)',
                    fontWeight: notif.read ? 'var(--font-regular)' : 'var(--font-semibold)',
                    color: 'var(--color-text-primary)',
                    marginBottom: '2px',
                  }}
                >
                  {notif.title}
                </div>
                <div
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-text-secondary)',
                    marginBottom: '4px',
                  }}
                >
                  {notif.message}
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                  {timeAgo(notif.createdAt)}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: 'var(--space-3) var(--space-4)',
          borderTop: '1px solid var(--color-border-subtle)',
          textAlign: 'center',
        }}
      >
        <NavLink
          to="/notifications"
          onClick={onClose}
          style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-primary-light)',
            fontWeight: 'var(--font-medium)',
          }}
        >
          Ver todas las notificaciones
        </NavLink>
      </div>
    </div>
  );
}

/* ── User Dropdown ──────────────────────────────────────────── */
interface UserDropdownProps {
  onClose: () => void;
}

function UserDropdown({ onClose }: UserDropdownProps) {
  const { currentUser } = useApp();
  const dropdownRef = useRef<HTMLDivElement>(null);

  /* Close on outside click */
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  return (
    <div
      ref={dropdownRef}
      className="dropdown-menu animate-slide-up"
      style={{ width: '220px', right: 0, top: 'calc(100% + 8px)' }}
      role="menu"
      aria-label="Menú de usuario"
    >
      {/* Profile summary */}
      <div
        style={{
          padding: 'var(--space-4)',
          borderBottom: '1px solid var(--color-border-subtle)',
        }}
      >
        <div style={{ fontWeight: 'var(--font-semibold)', fontSize: 'var(--text-base)', color: 'var(--color-text-primary)' }}>
          {currentUser.name}
        </div>
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }}>
          {currentUser.email}
        </div>
        <div
          style={{
            display: 'inline-flex',
            marginTop: 'var(--space-2)',
            fontSize: 'var(--text-xs)',
            background: 'var(--color-primary-muted)',
            color: 'var(--color-primary-light)',
            padding: '2px 8px',
            borderRadius: 'var(--radius-full)',
            fontWeight: 'var(--font-medium)',
          }}
        >
          {currentUser.role}
        </div>
      </div>

      {/* Actions */}
      <NavLink
        to="/profile"
        className="dropdown-item"
        onClick={onClose}
        role="menuitem"
      >
        <User size={15} />
        Mi Perfil
      </NavLink>
      <NavLink
        to="/settings"
        className="dropdown-item"
        onClick={onClose}
        role="menuitem"
      >
        <Settings size={15} />
        Configuración
      </NavLink>

      <div className="dropdown-divider" />

      <button
        type="button"
        className="dropdown-item dropdown-item-danger"
        role="menuitem"
        onClick={() => {
          onClose();
          /* TODO: wire to auth logout */
        }}
      >
        <LogOut size={15} />
        Cerrar sesión
      </button>
    </div>
  );
}

/* ── Global Search Bar ──────────────────────────────────────── */
function SearchBar() {
  const { openSearch } = useApp();

  return (
    <button
      type="button"
      onClick={openSearch}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-2)',
        padding: 'var(--space-2) var(--space-3)',
        background: 'var(--color-bg-elevated)',
        border: '1px solid var(--color-border-default)',
        borderRadius: 'var(--radius-md)',
        color: 'var(--color-text-muted)',
        cursor: 'pointer',
        fontSize: 'var(--text-sm)',
        minWidth: '220px',
        transition: 'all var(--transition-fast)',
        fontFamily: 'var(--font-sans)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-border-strong)';
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-secondary)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-border-default)';
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-muted)';
      }}
      aria-label="Buscar (Ctrl+K)"
    >
      <Search size={14} style={{ flexShrink: 0 }} />
      <span style={{ flex: 1, textAlign: 'left' }}>Buscar…</span>
      <kbd
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '2px',
          padding: '1px 5px',
          fontSize: '10px',
          fontFamily: 'var(--font-mono)',
          background: 'var(--color-bg-overlay)',
          border: '1px solid var(--color-border-default)',
          borderRadius: 'var(--radius-xs)',
          color: 'var(--color-text-muted)',
          lineHeight: 1.6,
          flexShrink: 0,
        }}
      >
        Ctrl K
      </kbd>
    </button>
  );
}

/* ── Breadcrumb ─────────────────────────────────────────────── */
function Breadcrumb({
  crumbs,
}: {
  crumbs: Array<{ label: string; path?: string }>;
}) {
  return (
    <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
      {crumbs.map((crumb, i) => {
        const isLast = i === crumbs.length - 1;
        return (
          <React.Fragment key={crumb.label}>
            {i > 0 && (
              <ChevronRight
                size={12}
                style={{ color: 'var(--color-text-muted)', flexShrink: 0 }}
              />
            )}
            {crumb.path && !isLast ? (
              <NavLink
                to={crumb.path}
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-text-muted)',
                  transition: 'color var(--transition-fast)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-secondary)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)';
                }}
              >
                {crumb.label}
              </NavLink>
            ) : (
              <span
                style={{
                  fontSize: 'var(--text-sm)',
                  color: isLast ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                  fontWeight: isLast ? 'var(--font-medium)' : undefined,
                }}
              >
                {crumb.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

/* ── Topbar Component ───────────────────────────────────────── */
export default function Topbar() {
  const { toggleSidebar, unreadCount, currentUser } = useApp();
  const routeMeta = useRouteMeta();
  const now = useClock();

  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  /* Keyboard shortcut: Ctrl+K → open search */
  const { openSearch } = useApp();
  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openSearch();
      }
    }
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [openSearch]);

  const closeNotif = useCallback(() => setNotifOpen(false), []);
  const closeUser = useCallback(() => setUserMenuOpen(false), []);

  const formattedDate = now.toLocaleDateString('es-MX', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
  const formattedTime = now.toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <header className="topbar" role="banner">
      {/* Left: hamburger + breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flex: '0 0 auto' }}>
        <button
          type="button"
          className="btn btn-ghost btn-icon"
          onClick={toggleSidebar}
          aria-label="Alternar sidebar"
          title="Alternar sidebar"
        >
          <Menu size={18} />
        </button>

        <div className="divider-vertical" style={{ height: '20px' }} />

        <Breadcrumb crumbs={routeMeta.crumbs} />
      </div>

      {/* Center: search */}
      <div style={{ flex: '1 1 auto', display: 'flex', justifyContent: 'center', padding: '0 var(--space-4)' }}>
        <SearchBar />
      </div>

      {/* Right: actions */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
          flex: '0 0 auto',
        }}
      >
        {/* Clock */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-muted)',
            whiteSpace: 'nowrap',
            padding: '0 var(--space-2)',
          }}
        >
          <Clock size={12} />
          <span>{formattedDate}</span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              color: 'var(--color-text-secondary)',
              fontWeight: 'var(--font-medium)',
            }}
          >
            {formattedTime}
          </span>
        </div>

        <div className="divider-vertical" style={{ height: '20px' }} />

        {/* + New quick action */}
        <button
          type="button"
          className="btn btn-primary btn-sm"
          aria-label="Crear nuevo registro"
          style={{ gap: 'var(--space-1)' }}
        >
          <Plus size={14} />
          Nuevo
        </button>

        {/* AI Assistant */}
        <NavLink
          to="/ai"
          className="btn btn-ghost btn-icon"
          title="IA & Analytics"
          aria-label="Abrir IA & Analytics"
          style={({ isActive }) => ({
            color: isActive ? 'var(--color-primary-light)' : undefined,
            background: isActive ? 'var(--color-primary-muted)' : undefined,
          })}
        >
          <Sparkles
            size={17}
            style={{
              filter: 'drop-shadow(0 0 5px rgba(108,99,255,0.6))',
              color: 'var(--color-primary-light)',
            }}
          />
        </NavLink>

        {/* Notifications */}
        <div className="dropdown" style={{ position: 'relative' }}>
          <button
            type="button"
            className="btn btn-ghost btn-icon"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setUserMenuOpen(false);
            }}
            aria-label={`Notificaciones${unreadCount > 0 ? ` (${unreadCount} sin leer)` : ''}`}
            aria-haspopup="dialog"
            aria-expanded={notifOpen}
            style={{ position: 'relative' }}
          >
            <Bell size={17} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  minWidth: '16px',
                  height: '16px',
                  background: 'var(--color-error)',
                  color: '#fff',
                  fontSize: '10px',
                  fontWeight: 'var(--font-bold)',
                  borderRadius: 'var(--radius-full)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 3px',
                  lineHeight: 1,
                  border: '1.5px solid var(--color-bg-surface)',
                }}
              >
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
          {notifOpen && <NotificationsPanel onClose={closeNotif} />}
        </div>

        {/* User menu */}
        <div className="dropdown" style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => {
              setUserMenuOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            aria-haspopup="menu"
            aria-expanded={userMenuOpen}
            aria-label="Menú de usuario"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 'var(--space-1) var(--space-2)',
              borderRadius: 'var(--radius-md)',
              transition: 'background var(--transition-fast)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-bg-hover)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'none';
            }}
          >
            <div className="avatar avatar-sm">{currentUser.initials}</div>
            <span
              style={{
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--font-medium)',
                color: 'var(--color-text-primary)',
                maxWidth: '120px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {currentUser.name.split(' ')[0]}
            </span>
          </button>
          {userMenuOpen && <UserDropdown onClose={closeUser} />}
        </div>
      </div>
    </header>
  );
}
