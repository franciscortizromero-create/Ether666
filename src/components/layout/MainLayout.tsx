import React from 'react';
import { useApp } from '@/context/AppContext';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

/* ── Props ──────────────────────────────────────────────────── */
interface MainLayoutProps {
  children: React.ReactNode;
}

/* ── MainLayout ─────────────────────────────────────────────── */
export default function MainLayout({ children }: MainLayoutProps) {
  const { sidebarCollapsed } = useApp();

  return (
    <div className="app-layout">
      {/* Fixed sidebar */}
      <Sidebar />

      {/* Main content area — shifts left/right with sidebar state */}
      <div
        className={[
          'main-content',
          sidebarCollapsed ? 'sidebar-collapsed' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {/* Sticky topbar */}
        <Topbar />

        {/* Scrollable page content */}
        <main className="page-content" id="main-content" tabIndex={-1}>
          {children}
        </main>
      </div>
    </div>
  );
}
