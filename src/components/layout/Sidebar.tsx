import React, { useState, useCallback } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Globe,
  Users,
  TrendingUp,
  Calculator,
  Megaphone,
  DollarSign,
  Package,
  FolderOpen,
  UserCheck,
  Sparkles,
  Settings,
  Wrench,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

/* ── Types ─────────────────────────────────────────────────── */
interface SubItem {
  label: string;
  path: string;
}

interface NavItemConfig {
  id: string;
  label: string;
  path: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: React.ComponentType<any>;
  badge?: string | number;
  subItems?: SubItem[];
  isAI?: boolean;
}

/* ── Navigation Structure ───────────────────────────────────── */
const NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    id: 'vista360',
    label: 'Vista 360',
    path: '/360',
    icon: Globe,
  },
  {
    id: 'crm',
    label: 'CRM',
    path: '/crm',
    icon: Users,
    badge: 3,
    subItems: [
      { label: 'Cuentas', path: '/crm/cuentas' },
      { label: 'Contactos', path: '/crm/contactos' },
      { label: 'Oportunidades', path: '/crm/oportunidades' },
    ],
  },
  {
    id: 'ventas',
    label: 'Ventas',
    path: '/sales',
    icon: TrendingUp,
    subItems: [
      { label: 'Pipeline', path: '/sales/pipeline' },
      { label: 'Órdenes', path: '/sales/ordenes' },
      { label: 'Pronóstico', path: '/sales/pronostico' },
    ],
  },
  {
    id: 'cpq',
    label: 'CPQ',
    path: '/cpq',
    icon: Calculator,
    subItems: [
      { label: 'Catálogo', path: '/cpq/catalogo' },
      { label: 'Configurador', path: '/cpq/configurador' },
      { label: 'Cotizaciones', path: '/cpq/cotizaciones' },
      { label: 'Aprobaciones', path: '/cpq/aprobaciones' },
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing',
    path: '/marketing',
    icon: Megaphone,
    subItems: [
      { label: 'Campañas', path: '/marketing/campanas' },
      { label: 'Leads', path: '/marketing/leads' },
      { label: 'Automatización', path: '/marketing/automatizacion' },
    ],
  },
  {
    id: 'finanzas',
    label: 'Finanzas',
    path: '/finance',
    icon: DollarSign,
    badge: 2,
    subItems: [
      { label: 'Facturas', path: '/finance/facturas' },
      { label: 'Cuentas x Cobrar', path: '/finance/cobrar' },
      { label: 'Cuentas x Pagar', path: '/finance/pagar' },
    ],
  },
  {
    id: 'inventario',
    label: 'Inventario',
    path: '/inventory',
    icon: Package,
  },
  {
    id: 'proyectos',
    label: 'Proyectos',
    path: '/projects',
    icon: FolderOpen,
  },
  {
    id: 'rrhh',
    label: 'Recursos Humanos',
    path: '/hr',
    icon: UserCheck,
  },
  {
    id: 'ai',
    label: 'IA & Analytics',
    path: '/ai',
    icon: Sparkles,
    badge: 'NEW',
    isAI: true,
  },
  {
    id: 'settings',
    label: 'Configuración',
    path: '/settings',
    icon: Settings,
  },
  {
    id: 'builder',
    label: 'App Composer',
    path: '/builder',
    icon: Wrench,
    badge: 'DEV',
  },
];

/* ── Sub-nav Item ───────────────────────────────────────────── */
function SubNavItem({ sub, collapsed }: { sub: SubItem; collapsed: boolean }) {
  if (collapsed) return null;
  return (
    <NavLink
      to={sub.path}
      className={({ isActive }) =>
        ['nav-item', isActive ? 'active' : ''].filter(Boolean).join(' ')
      }
      style={{ paddingLeft: '3.25rem', fontSize: 'var(--text-sm)' }}
    >
      <span
        className="nav-item-label"
        style={{ color: 'inherit' }}
      >
        {sub.label}
      </span>
    </NavLink>
  );
}

/* ── Single Nav Item ────────────────────────────────────────── */
interface NavItemProps {
  item: NavItemConfig;
  collapsed: boolean;
}

function SidebarNavItem({ item, collapsed }: NavItemProps) {
  const location = useLocation();
  const Icon = item.icon;

  /* Determine if this section is active (exact for root, prefix for rest) */
  const isActive =
    item.path === '/'
      ? location.pathname === '/'
      : location.pathname === item.path ||
        location.pathname.startsWith(item.path + '/');

  /* Expand sub-items automatically when section is active */
  const [expanded, setExpanded] = useState<boolean>(isActive);

  const hasSubItems = Boolean(item.subItems?.length);

  const handleToggle = useCallback(
    (e: React.MouseEvent) => {
      if (hasSubItems) {
        e.preventDefault();
        setExpanded((prev) => !prev);
      }
    },
    [hasSubItems],
  );

  /* AI glow styling */
  const aiStyle: React.CSSProperties = item.isAI
    ? {
        background: 'linear-gradient(90deg, rgba(108,99,255,0.12), rgba(0,212,170,0.08))',
        borderRadius: 'var(--radius-md)',
      }
    : {};

  /* Collapsed: render icon-only button with tooltip */
  if (collapsed) {
    return (
      <div style={{ position: 'relative' }}>
        <NavLink
          to={hasSubItems ? item.subItems![0].path : item.path}
          className={({ isActive: navActive }) =>
            ['nav-item', navActive || isActive ? 'active' : ''].filter(Boolean).join(' ')
          }
          data-tooltip={item.label}
          style={{
            justifyContent: 'center',
            padding: 'var(--space-2) 0',
            ...aiStyle,
          }}
          title={item.label}
        >
          <Icon
            size={20}
            className="nav-item-icon"
            style={
              item.isAI
                ? { color: 'var(--color-primary-light)', filter: 'drop-shadow(0 0 6px rgba(108,99,255,0.7))' }
                : undefined
            }
          />
          {item.badge !== undefined && (
            <span
              className="nav-badge"
              style={{
                position: 'absolute',
                top: '6px',
                right: '6px',
                minWidth: '16px',
                height: '16px',
                fontSize: '10px',
                padding: '0 4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background:
                  typeof item.badge === 'string'
                    ? 'var(--color-accent)'
                    : 'var(--color-primary)',
                color: '#fff',
              }}
            >
              {item.badge}
            </span>
          )}
        </NavLink>
      </div>
    );
  }

  /* Expanded sidebar */
  return (
    <div>
      {hasSubItems ? (
        /* Expandable group header */
        <button
          type="button"
          onClick={handleToggle}
          className={['nav-item', isActive ? 'active' : ''].filter(Boolean).join(' ')}
          style={aiStyle}
          aria-expanded={expanded}
        >
          <Icon
            size={20}
            className="nav-item-icon"
            style={
              item.isAI
                ? { color: 'var(--color-primary-light)', filter: 'drop-shadow(0 0 6px rgba(108,99,255,0.7))' }
                : undefined
            }
          />
          <span className="nav-item-label">{item.label}</span>
          {item.badge !== undefined && (
            <span
              className="nav-badge"
              style={{
                background:
                  typeof item.badge === 'string'
                    ? 'var(--color-accent)'
                    : 'var(--color-primary)',
                color: '#fff',
              }}
            >
              {item.badge}
            </span>
          )}
          {expanded ? (
            <ChevronUp size={14} style={{ flexShrink: 0, color: 'var(--color-text-muted)' }} />
          ) : (
            <ChevronDown size={14} style={{ flexShrink: 0, color: 'var(--color-text-muted)' }} />
          )}
        </button>
      ) : (
        /* Plain nav link */
        <NavLink
          to={item.path}
          end={item.path === '/'}
          className={({ isActive: navActive }) =>
            ['nav-item', navActive ? 'active' : ''].filter(Boolean).join(' ')
          }
          style={aiStyle}
        >
          <Icon
            size={20}
            className="nav-item-icon"
            style={
              item.isAI
                ? { color: 'var(--color-primary-light)', filter: 'drop-shadow(0 0 6px rgba(108,99,255,0.7))' }
                : undefined
            }
          />
          <span className="nav-item-label">{item.label}</span>
          {item.badge !== undefined && (
            <span
              className="nav-badge"
              style={{
                background:
                  typeof item.badge === 'string'
                    ? 'var(--color-accent)'
                    : 'var(--color-primary)',
                color: '#fff',
              }}
            >
              {item.badge}
            </span>
          )}
        </NavLink>
      )}

      {/* Sub-items */}
      {hasSubItems && expanded && (
        <div
          style={{
            overflow: 'hidden',
            animation: 'slideDown var(--transition-base)',
          }}
        >
          {item.subItems!.map((sub) => (
            <SubNavItem key={sub.path} sub={sub} collapsed={collapsed} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Sidebar Component ──────────────────────────────────────── */
export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, currentUser } = useApp();

  return (
    <aside className={['sidebar', sidebarCollapsed ? 'collapsed' : ''].filter(Boolean).join(' ')}>
      {/* ── Header / Logo ──────────────────────────────────────── */}
      <div className="sidebar-header">
        {!sidebarCollapsed && (
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              overflow: 'hidden',
            }}
          >
            {/* Logo mark */}
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: 'var(--shadow-glow-primary)',
              }}
            >
              <Sparkles size={14} color="#fff" />
            </div>
            {/* Wordmark */}
            <span
              className="gradient-text"
              style={{
                fontSize: 'var(--text-xl)',
                fontWeight: 'var(--font-bold)',
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
              }}
            >
              Ether666
            </span>
          </div>
        )}

        {/* Collapsed: show only logo mark */}
        {sidebarCollapsed && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-glow-primary)',
              }}
            >
              <Sparkles size={14} color="#fff" />
            </div>
          </div>
        )}

        {/* Collapse toggle — always visible */}
        {!sidebarCollapsed && (
          <button
            type="button"
            onClick={toggleSidebar}
            className="btn btn-ghost btn-icon btn-icon-sm"
            title={sidebarCollapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
            aria-label={sidebarCollapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
          >
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

      {/* ── Navigation ─────────────────────────────────────────── */}
      <nav className="sidebar-nav" aria-label="Navegación principal">
        <div className="sidebar-section">
          {!sidebarCollapsed && (
            <div className="sidebar-section-label">Módulos</div>
          )}
          {NAV_ITEMS.map((item) => (
            <SidebarNavItem key={item.id} item={item} collapsed={sidebarCollapsed} />
          ))}
        </div>
      </nav>

      {/* ── Footer / User Profile ───────────────────────────────── */}
      <div className="sidebar-footer">
        {sidebarCollapsed ? (
          /* Collapsed: avatar only */
          <div
            style={{ display: 'flex', justifyContent: 'center' }}
            data-tooltip={currentUser.name}
          >
            <button
              type="button"
              onClick={toggleSidebar}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
              }}
              title="Expandir sidebar"
              aria-label="Expandir sidebar"
            >
              <div
                className="avatar avatar-sm"
                style={{ cursor: 'pointer' }}
                title={currentUser.name}
              >
                {currentUser.initials}
              </div>
            </button>
          </div>
        ) : (
          /* Expanded: full profile card */
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
              padding: 'var(--space-3)',
              background: 'var(--color-bg-elevated)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border-subtle)',
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--color-border-strong)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--color-border-subtle)';
            }}
          >
            <div className="avatar avatar-sm">{currentUser.initials}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 'var(--text-sm)',
                  fontWeight: 'var(--font-medium)',
                  color: 'var(--color-text-primary)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {currentUser.name}
              </div>
              <div
                style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-text-muted)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {currentUser.role}
              </div>
            </div>
            <ChevronRight size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
          </div>
        )}
      </div>
    </aside>
  );
}
