// ============================================================
//  ETHER666 ENTERPRISE — REUSABLE UI COMPONENTS
// ============================================================

import React, { useState, useEffect, useRef } from 'react'
import { Search, X, ArrowUpRight, ArrowDownRight, Minus, Sparkles, AlertCircle, TrendingUp, Zap, ChevronRight, CheckCircle2, Loader2 } from 'lucide-react'
import clsx from 'clsx'

// ── KPI Card ─────────────────────────────────────────────────
interface KPICardProps {
  title: string
  value: string | number
  change?: string
  changeType?: 'up' | 'down' | 'neutral'
  icon?: React.ReactNode
  color?: 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'orange' | 'purple' | 'cyan'
  subtitle?: string
  onClick?: () => void
}

const colorMap = {
  primary: { accent: 'var(--color-primary-light)', bg: 'var(--color-primary-muted)' },
  accent:  { accent: 'var(--color-accent)',        bg: 'var(--color-accent-muted)' },
  success: { accent: 'var(--color-success)',        bg: 'var(--color-success-muted)' },
  warning: { accent: 'var(--color-warning)',        bg: 'var(--color-warning-muted)' },
  error:   { accent: 'var(--color-error)',          bg: 'var(--color-error-muted)' },
  orange:  { accent: 'var(--color-orange)',         bg: 'var(--color-orange-muted)' },
  purple:  { accent: 'var(--color-purple)',         bg: 'var(--color-purple-muted)' },
  cyan:    { accent: 'var(--color-cyan)',            bg: 'var(--color-cyan-muted)' },
}

export function KPICard({ title, value, change, changeType = 'neutral', icon, color = 'primary', subtitle, onClick }: KPICardProps) {
  const c = colorMap[color]
  return (
    <div
      className="kpi-card"
      style={{ '--kpi-accent-color': c.accent, '--kpi-bg-color': c.bg, cursor: onClick ? 'pointer' : 'default' } as React.CSSProperties}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        {icon && <div className="kpi-icon-wrapper">{icon}</div>}
        {change && (
          <span className={clsx('kpi-change', {
            'kpi-change-up': changeType === 'up',
            'kpi-change-down': changeType === 'down',
            'kpi-change-neutral': changeType === 'neutral',
          })}>
            {changeType === 'up' && <ArrowUpRight size={11} />}
            {changeType === 'down' && <ArrowDownRight size={11} />}
            {changeType === 'neutral' && <Minus size={11} />}
            {change}
          </span>
        )}
      </div>
      <div>
        <div className="kpi-value num">{value}</div>
        <div className="kpi-label">{title}</div>
        {subtitle && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 4 }}>{subtitle}</div>}
      </div>
    </div>
  )
}

// ── Badge ─────────────────────────────────────────────────────
type BadgeVariant = 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'info' | 'muted' | 'orange' | 'purple'

export function Badge({ children, variant = 'muted' }: { children: React.ReactNode; variant?: BadgeVariant }) {
  return <span className={`badge badge-${variant}`}>{children}</span>
}

// ── Status Badge ──────────────────────────────────────────────
const statusConfig: Record<string, { label: string; variant: BadgeVariant }> = {
  active:      { label: 'Activo',           variant: 'success' },
  inactive:    { label: 'Inactivo',         variant: 'muted' },
  prospect:    { label: 'Prospecto',        variant: 'info' },
  suspended:   { label: 'Suspendido',       variant: 'error' },
  pending:     { label: 'Pendiente',        variant: 'warning' },
  draft:       { label: 'Borrador',         variant: 'muted' },
  sent:        { label: 'Enviada',          variant: 'info' },
  approved:    { label: 'Aprobada',         variant: 'success' },
  rejected:    { label: 'Rechazada',        variant: 'error' },
  won:         { label: 'Ganada',           variant: 'success' },
  lost:        { label: 'Perdida',          variant: 'error' },
  expired:     { label: 'Vencida',          variant: 'warning' },
  paid:        { label: 'Pagada',           variant: 'success' },
  overdue:     { label: 'Vencida',          variant: 'error' },
  cancelled:   { label: 'Cancelada',        variant: 'muted' },
  new:         { label: 'Nuevo',            variant: 'info' },
  contacted:   { label: 'Contactado',       variant: 'primary' },
  qualified:   { label: 'Calificado',       variant: 'accent' },
  converted:   { label: 'Convertido',       variant: 'success' },
  in_progress: { label: 'En progreso',      variant: 'primary' },
  completed:   { label: 'Completado',       variant: 'success' },
  at_risk:     { label: 'En riesgo',        variant: 'error' },
  planning:    { label: 'Planificación',    variant: 'warning' },
  paused:      { label: 'Pausada',          variant: 'warning' },
  in_stock:    { label: 'En stock',         variant: 'success' },
  low_stock:   { label: 'Stock bajo',       variant: 'warning' },
  out_of_stock:{ label: 'Sin stock',        variant: 'error' },
  'Cerrado Ganado': { label: 'Cerrado Ganado', variant: 'success' },
  'Cerrado Perdido':{ label: 'Cerrado Perdido', variant: 'error' },
}

export function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || { label: status, variant: 'muted' as BadgeVariant }
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>
}

// ── Button ────────────────────────────────────────────────────
interface ButtonProps {
  children?: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent' | 'danger'
  size?: 'sm' | 'md' | 'lg' | 'icon'
  icon?: React.ReactNode
  loading?: boolean
  onClick?: (e: React.MouseEvent) => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  className?: string
  style?: React.CSSProperties
  title?: string
}

export function Button({ children, variant = 'secondary', size = 'md', icon, loading, onClick, type = 'button', disabled, className, style, title }: ButtonProps) {
  return (
    <button
      type={type}
      className={clsx('btn', `btn-${variant}`, { 'btn-sm': size === 'sm', 'btn-lg': size === 'lg', 'btn-icon': size === 'icon' }, className)}
      onClick={onClick}
      disabled={disabled || loading}
      style={style}
      title={title}
    >
      {loading ? <Loader2 size={14} className="animate-spin" /> : icon}
      {children}
    </button>
  )
}

// ── Data Table ────────────────────────────────────────────────
interface Column<T> {
  key: keyof T | string
  label: string
  render?: (row: T, index: number) => React.ReactNode
  width?: string
  align?: 'left' | 'right' | 'center'
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  onRowClick?: (row: T) => void
  loading?: boolean
  emptyText?: string
  size?: 'sm' | 'md'
  keyField?: keyof T
}

export function DataTable<T extends Record<string, unknown>>({ columns, data, onRowClick, loading, emptyText = 'No hay datos', size, keyField = 'id' as keyof T }: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="table-wrapper">
        <table className={clsx('table', { 'table-sm': size === 'sm' })}>
          <thead><tr>{columns.map(c => <th key={String(c.key)}>{c.label}</th>)}</tr></thead>
          <tbody>
            {[1,2,3,4,5].map(i => (
              <tr key={i}>
                {columns.map(c => <td key={String(c.key)}><div className="skeleton" style={{ height: 16, width: '80%', borderRadius: 4 }} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (!data.length) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon"><Search size={28} /></div>
        <p className="empty-state-title">{emptyText}</p>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <table className={clsx('table', { 'table-sm': size === 'sm' })}>
        <thead>
          <tr>
            {columns.map(c => (
              <th key={String(c.key)} style={{ width: c.width, textAlign: c.align || 'left' }}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={String(row[keyField] ?? i)} onClick={onRowClick ? () => onRowClick(row) : undefined} style={{ cursor: onRowClick ? 'pointer' : 'default' }}>
              {columns.map(c => (
                <td key={String(c.key)} style={{ textAlign: c.align || 'left' }}>
                  {c.render ? c.render(row, i) : String(row[c.key as keyof T] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── Modal ─────────────────────────────────────────────────────
interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
  footer?: React.ReactNode
}

export function Modal({ open, onClose, title, children, size = 'md', footer }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className={`modal modal-${size}`}>
        <div className="modal-header">
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600 }}>{title}</h3>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  )
}

// ── Search Bar ────────────────────────────────────────────────
export function SearchBar({ value, onChange, placeholder = 'Buscar...', className }: {
  value: string; onChange: (v: string) => void; placeholder?: string; className?: string
}) {
  return (
    <div className={clsx('input-with-icon', className)}>
      <Search size={15} className="input-icon" />
      <input className="input input-sm" style={{ paddingLeft: '2.25rem' }} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  )
}

// ── Tabs ──────────────────────────────────────────────────────
interface TabItem { id: string; label: string; icon?: React.ReactNode; badge?: number }

export function Tabs({ tabs, activeTab, onChange, children }: {
  tabs: TabItem[]; activeTab: string; onChange: (id: string) => void; children?: React.ReactNode
}) {
  return (
    <div className="tabs">
      <div className="tab-list">
        {tabs.map(tab => (
          <button key={tab.id} className={clsx('tab-trigger', { active: activeTab === tab.id })} onClick={() => onChange(tab.id)}>
            {tab.icon}{tab.label}
            {tab.badge != null && tab.badge > 0 && (
              <span style={{ background: 'var(--color-primary)', color: '#fff', fontSize: 'var(--text-xs)', fontWeight: 700, padding: '1px 5px', borderRadius: 'var(--radius-full)' }}>{tab.badge}</span>
            )}
          </button>
        ))}
      </div>
      {children}
    </div>
  )
}

// ── Avatar ────────────────────────────────────────────────────
export function Avatar({ name, size = 'md', color }: { name: string; size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'; color?: string }) {
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
  const colors = ['#6C63FF', '#00D4AA', '#F59E0B', '#EC4899', '#22C55E', '#06B6D4', '#A855F7', '#EF4444']
  const bg = color || colors[name.charCodeAt(0) % colors.length]
  return (
    <div className={`avatar avatar-${size}`} style={{ background: `${bg}25`, color: bg }} title={name}>
      {initials}
    </div>
  )
}

// ── Progress Bar ──────────────────────────────────────────────
export function ProgressBar({ value, color, size, label }: { value: number; color?: string; size?: 'sm' | 'md' | 'lg'; label?: string }) {
  const pct = Math.min(100, Math.max(0, value))
  const barColor = color || (pct >= 80 ? 'var(--color-success)' : pct >= 50 ? 'var(--color-warning)' : 'var(--color-error)')
  return (
    <div>
      {label != null && (
        <div className="flex justify-between" style={{ marginBottom: 4, fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
          <span>{label}</span><span style={{ fontWeight: 600 }}>{pct}%</span>
        </div>
      )}
      <div className={clsx('progress', { 'progress-sm': size === 'sm', 'progress-lg': size === 'lg' })}>
        <div className="progress-bar" style={{ width: `${pct}%`, background: barColor }} />
      </div>
    </div>
  )
}

// ── AI Insight Card ───────────────────────────────────────────
type AIInsightType = 'recommendation' | 'alert' | 'prediction' | 'automation'

const aiTypeConfig: Record<AIInsightType, { icon: React.ReactNode; label: string; color: string }> = {
  recommendation: { icon: <TrendingUp size={16} />, label: 'Recomendación', color: 'var(--color-primary-light)' },
  alert:          { icon: <AlertCircle size={16} />, label: 'Alerta',        color: 'var(--color-warning)' },
  prediction:     { icon: <Sparkles size={16} />,    label: 'Predicción',    color: 'var(--color-accent)' },
  automation:     { icon: <Zap size={16} />,         label: 'Automatización',color: 'var(--color-purple)' },
}

export function AIInsightCard({ title, text, type = 'recommendation', action, onAction, confidence }: {
  title: string; text: string; type?: AIInsightType; action?: string; onAction?: () => void; confidence?: number
}) {
  const cfg = aiTypeConfig[type]
  return (
    <div className="ai-insight">
      <div className="ai-insight-icon" style={{ color: cfg.color, background: `${cfg.color}18` }}>
        {cfg.icon}
      </div>
      <div className="ai-insight-content">
        <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
          <span className="ai-insight-title">{title}</span>
          {confidence != null && (
            <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: cfg.color, background: `${cfg.color}18`, padding: '1px 6px', borderRadius: 'var(--radius-full)' }}>{confidence}%</span>
          )}
        </div>
        <p className="ai-insight-text">{text}</p>
        {action && (
          <button onClick={onAction} className="btn btn-ghost" style={{ marginTop: 8, fontSize: 'var(--text-xs)', padding: '2px 8px', color: cfg.color }}>
            {action} <ChevronRight size={10} />
          </button>
        )}
      </div>
    </div>
  )
}

// ── Page Header ───────────────────────────────────────────────
export function PageHeader({ title, subtitle, actions, icon, iconColor }: {
  title: string; subtitle?: string; actions?: React.ReactNode; icon?: React.ReactNode; iconColor?: string
}) {
  return (
    <div className="page-header">
      <div className="page-title-block">
        {icon ? (
          <div className="flex items-center gap-3">
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: iconColor ? `${iconColor}18` : 'var(--color-primary-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: iconColor || 'var(--color-primary-light)', flexShrink: 0 }}>
              {icon}
            </div>
            <div>
              <h1 className="page-title">{title}</h1>
              {subtitle && <p className="page-subtitle">{subtitle}</p>}
            </div>
          </div>
        ) : (
          <>
            <h1 className="page-title">{title}</h1>
            {subtitle && <p className="page-subtitle">{subtitle}</p>}
          </>
        )}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  )
}

// ── Empty State ───────────────────────────────────────────────
export function EmptyState({ title, text, action, icon }: {
  title: string; text?: string; action?: React.ReactNode; icon?: React.ReactNode
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon || <Search size={28} />}</div>
      <p className="empty-state-title">{title}</p>
      {text && <p className="empty-state-text">{text}</p>}
      {action}
    </div>
  )
}

// ── Toast Container ───────────────────────────────────────────
interface Toast { id: string; type: 'success' | 'error' | 'warning' | 'info'; message: string }

export function ToastContainer({ toasts, onRemove }: { toasts: Toast[]; onRemove: (id: string) => void }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          {t.type === 'success' && <CheckCircle2 size={16} color="var(--color-success)" />}
          {t.type === 'error' && <AlertCircle size={16} color="var(--color-error)" />}
          {t.type === 'warning' && <AlertCircle size={16} color="var(--color-warning)" />}
          <span style={{ flex: 1, fontSize: 'var(--text-sm)' }}>{t.message}</span>
          <button className="btn btn-ghost btn-icon" onClick={() => onRemove(t.id)} style={{ width: 24, height: 24 }}><X size={14} /></button>
        </div>
      ))}
    </div>
  )
}

// ── Form Field ────────────────────────────────────────────────
export function FormField({ label, children, error, required }: {
  label: string; children: React.ReactNode; error?: string; required?: boolean
}) {
  return (
    <div className="input-wrapper">
      <label className="input-label">
        {label}{required && <span style={{ color: 'var(--color-error)', marginLeft: 2 }}>*</span>}
      </label>
      {children}
      {error && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-error)' }}>{error}</span>}
    </div>
  )
}

// ── Select ────────────────────────────────────────────────────
export function Select({ value, onChange, options, placeholder }: {
  value: string; onChange: (v: string) => void
  options: { value: string; label: string }[]
  placeholder?: string
}) {
  return (
    <select className="input" value={value} onChange={e => onChange(e.target.value)}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  )
}

// ── Stat Card (mini) ──────────────────────────────────────────
export function StatCard({ label, value, sub, color }: { label: string; value: string | number; sub?: string; color?: string }) {
  return (
    <div style={{ padding: 'var(--space-4)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border-subtle)' }}>
      <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: color || 'var(--color-text-primary)', lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginTop: 4 }}>{label}</div>
      {sub && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>{sub}</div>}
    </div>
  )
}

// ── Timeline Item ─────────────────────────────────────────────
export function TimelineItem({ icon, title, subtitle, time, color }: {
  icon?: React.ReactNode; title: string; subtitle?: string; time: string; color?: string
}) {
  return (
    <div className="flex gap-3">
      <div style={{ width: 30, height: 30, borderRadius: '50%', flexShrink: 0, background: `${color || '#6C63FF'}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: color || 'var(--color-primary-light)' }}>
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', fontWeight: 500 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: 1 }}>{subtitle}</div>}
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>{time}</div>
      </div>
    </div>
  )
}

// ── Currency formatter ────────────────────────────────────────
export function formatCurrency(amount: number, currency = 'MXN'): string {
  return new Intl.NumberFormat('es-MX', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('es-MX').format(n)
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })
}
