import React, { createContext, useContext, useState, useCallback } from 'react';

/* ── Types ─────────────────────────────────────────────────── */
export interface AppUser {
  name: string;
  role: string;
  email: string;
  initials: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: Date;
}

export interface AppContextValue {
  /* Sidebar */
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;

  /* User */
  currentUser: AppUser;

  /* Notifications */
  notifications: AppNotification[];
  unreadCount: number;
  markAllRead: () => void;

  /* Global search */
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
}

/* ── Defaults ───────────────────────────────────────────────── */
const DEFAULT_USER: AppUser = {
  name: 'Alejandro Ruiz',
  role: 'Administrador',
  email: 'a.ruiz@ether666.com',
  initials: 'AR',
};

const SAMPLE_NOTIFICATIONS: AppNotification[] = [
  {
    id: '1',
    title: 'Nueva oportunidad',
    message: 'Tecnogroup S.A. — $120,000 asignada a ti',
    type: 'info',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 5),
  },
  {
    id: '2',
    title: 'Factura vencida',
    message: 'FV-2024-0312 lleva 3 días sin pago',
    type: 'warning',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: '3',
    title: 'Cotización aprobada',
    message: 'CPQ-2024-0089 fue aprobada por Gerencia',
    type: 'success',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 90),
  },
  {
    id: '4',
    title: 'IA: Insight disponible',
    message: 'Nuevo análisis de pipeline listo para revisar',
    type: 'info',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 240),
  },
];

/* ── Context ────────────────────────────────────────────────── */
const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>(SAMPLE_NOTIFICATIONS);
  const [searchOpen, setSearchOpen] = useState(false);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        sidebarCollapsed,
        toggleSidebar,
        setSidebarCollapsed,
        currentUser: DEFAULT_USER,
        notifications,
        unreadCount,
        markAllRead,
        searchOpen,
        openSearch,
        closeSearch,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside <AppProvider>');
  }
  return ctx;
}
