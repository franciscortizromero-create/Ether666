import { useState } from 'react'
import { FolderOpen, Plus, AlertCircle, CheckCircle2, Clock, BarChart3, Users, DollarSign } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { KPICard, Badge, Button, SearchBar, Tabs, Avatar, ProgressBar, StatusBadge, Modal, FormField, formatCurrency, formatDate } from '@/components/ui'
import { mockProjects, mockEmployees } from '@/data/mockData'

const tasksMock = [
  { id: 'T-001', title: 'Reunión de kickoff con cliente', project: 'ERP GIN', assignee: 'Carlos Ramírez', priority: 'high', dueDate: '2025-05-20', status: 'todo' },
  { id: 'T-002', title: 'Mapeo de procesos AS-IS', project: 'ERP GIN', assignee: 'Isabella Díaz', priority: 'high', dueDate: '2025-05-25', status: 'in_progress' },
  { id: 'T-003', title: 'Migración de datos históricos', project: 'CRM TSM', assignee: 'Eduardo Ríos', priority: 'high', dueDate: '2025-06-01', status: 'in_progress' },
  { id: 'T-004', title: 'Configuración módulo inventario', project: 'ERP GIN', assignee: 'Eduardo Ríos', priority: 'medium', dueDate: '2025-06-10', status: 'todo' },
  { id: 'T-005', title: 'UAT con usuarios clave', project: 'CRM TSM', assignee: 'Ana Martínez', priority: 'high', dueDate: '2025-06-15', status: 'review' },
  { id: 'T-006', title: 'Capacitación usuarios finales Módulo Ventas', project: 'ERP GIN', assignee: 'Carlos Ramírez', priority: 'medium', dueDate: '2025-07-01', status: 'todo' },
  { id: 'T-007', title: 'Integración con PAC para timbrado', project: 'CFDI FB', assignee: 'Valentina Cruz', priority: 'critical', dueDate: '2025-05-22', status: 'in_progress' },
  { id: 'T-008', title: 'Pruebas de facturación CFDI 4.0', project: 'CFDI FB', assignee: 'Eduardo Ríos', priority: 'critical', dueDate: '2025-05-28', status: 'review' },
  { id: 'T-009', title: 'Go-live Portal B2B', project: 'Portal DC', assignee: 'Eduardo Ríos', priority: 'high', dueDate: '2025-05-05', status: 'done' },
  { id: 'T-010', title: 'Documentación técnica final', project: 'Portal DC', assignee: 'Isabella Díaz', priority: 'low', dueDate: '2025-05-08', status: 'done' },
]

const kanbanCols = [
  { id: 'todo',        label: 'Por Hacer',   color: '#5C6285' },
  { id: 'in_progress', label: 'En Progreso', color: '#6C63FF' },
  { id: 'review',      label: 'Revisión',    color: '#F59E0B' },
  { id: 'done',        label: 'Completado',  color: '#22C55E' },
]

const priorityCfg: Record<string, { label: string; color: string }> = {
  critical: { label: 'Crítica', color: 'var(--color-error)' },
  high:     { label: 'Alta',    color: 'var(--color-warning)' },
  medium:   { label: 'Media',   color: 'var(--color-info)' },
  low:      { label: 'Baja',    color: 'var(--color-text-muted)' },
}

const statusCfg: Record<string, { color: string }> = {
  in_progress: { color: '#6C63FF' },
  completed:   { color: '#22C55E' },
  at_risk:     { color: '#EF4444' },
  planning:    { color: '#F59E0B' },
}

const budgetData = mockProjects.map(p => ({
  name: p.name.split(' — ')[1] || p.name.split(' ').slice(0, 3).join(' '),
  presupuesto: p.budget,
  gastado: p.spent,
}))

export default function ProjectsModule() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [search, setSearch] = useState('')
  const [showNewProject, setShowNewProject] = useState(false)
  const [selectedProject, setSelectedProject] = useState<typeof mockProjects[0] | null>(null)

  const activeProjects = mockProjects.filter(p => p.status === 'in_progress' || p.status === 'at_risk')
  const atRisk = mockProjects.filter(p => p.status === 'at_risk')
  const totalBudget = mockProjects.reduce((s, p) => s + p.budget, 0)
  const totalSpent = mockProjects.reduce((s, p) => s + p.spent, 0)

  const filteredTasks = tasksMock.filter(t =>
    search === '' || t.title.toLowerCase().includes(search.toLowerCase()) || t.project.toLowerCase().includes(search.toLowerCase())
  )

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 size={14} /> },
    { id: 'projects',  label: 'Proyectos', icon: <FolderOpen size={14} /> },
    { id: 'kanban',    label: 'Tablero Kanban', icon: <CheckCircle2 size={14} /> },
  ]

  return (
    <div>
      <div className="page-header">
        <div className="page-title-block">
          <div className="flex items-center gap-3">
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'rgba(249,115,22,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FolderOpen size={20} color="var(--color-orange)" />
            </div>
            <div>
              <h1 className="page-title">Proyectos</h1>
              <p className="page-subtitle">Gestión de proyectos, tareas y presupuestos</p>
            </div>
          </div>
        </div>
        <div className="page-actions">
          <Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowNewProject(true)}>Nuevo Proyecto</Button>
        </div>
      </div>

      <div className="stat-row stat-row-4" style={{ marginBottom: 'var(--space-6)' }}>
        <KPICard title="Proyectos Activos" value={activeProjects.length} change="+2" changeType="up" icon={<FolderOpen size={18} />} color="orange" />
        <KPICard title="En Riesgo" value={atRisk.length} change="+1" changeType="down" icon={<AlertCircle size={18} />} color="error" />
        <KPICard title="Budget Total" value={formatCurrency(totalBudget)} change="+15%" changeType="up" icon={<DollarSign size={18} />} color="accent" />
        <KPICard title="% Avance Global" value={`${Math.round(mockProjects.reduce((s,p) => s+p.completion, 0) / mockProjects.length)}%`} change="+8pts" changeType="up" icon={<BarChart3 size={18} />} color="success" />
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab}>
        {/* ── DASHBOARD ── */}
        {activeTab === 'dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-6)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <div className="card">
                <div className="card-header"><h3 style={{ fontWeight: 600 }}>Presupuesto vs Gasto por Proyecto</h3></div>
                <div className="card-body">
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={budgetData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" />
                      <XAxis dataKey="name" tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                      <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 8 }} formatter={(v: number) => formatCurrency(v)} />
                      <Bar dataKey="presupuesto" name="Presupuesto" fill="var(--color-primary)" radius={[3,3,0,0]} />
                      <Bar dataKey="gastado" name="Gastado" fill="var(--color-accent)" radius={[3,3,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Health cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
                {mockProjects.map(p => (
                  <div key={p.id} className="card" style={{ padding: 'var(--space-4)', cursor: 'pointer' }} onClick={() => setSelectedProject(p)}>
                    <div className="flex items-start justify-between" style={{ marginBottom: 'var(--space-3)' }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }} className="truncate">{p.name}</div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{p.client}</div>
                      </div>
                      <StatusBadge status={p.status} />
                    </div>
                    <ProgressBar value={p.completion} label={`${p.completion}% completado`} />
                    <div className="flex items-center justify-between" style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                      <span>Gasto: {formatCurrency(p.spent)} / {formatCurrency(p.budget)}</span>
                      <span style={{ color: p.spent > p.budget ? 'var(--color-error)' : 'var(--color-success)', fontWeight: 600 }}>
                        {Math.round((p.spent / p.budget) * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div className="card" style={{ padding: 'var(--space-4)' }}>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-base)', marginBottom: 'var(--space-3)' }}>Resumen de Presupuesto</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  {[
                    { label: 'Budget total', value: formatCurrency(totalBudget), color: 'var(--color-primary)' },
                    { label: 'Gastado', value: formatCurrency(totalSpent), color: 'var(--color-warning)' },
                    { label: 'Disponible', value: formatCurrency(Math.max(0, totalBudget - totalSpent)), color: 'var(--color-success)' },
                    { label: 'Consumo', value: `${Math.round((totalSpent / totalBudget) * 100)}%`, color: totalSpent > totalBudget * 0.9 ? 'var(--color-error)' : 'var(--color-accent)' },
                  ].map((m, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-2)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>{m.label}</span>
                      <span style={{ fontWeight: 700, color: m.color }}>{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: 'var(--space-4)' }}>
                <div style={{ fontWeight: 600, marginBottom: 'var(--space-3)' }}>Tareas Urgentes</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  {tasksMock.filter(t => t.priority === 'critical' || t.priority === 'high').slice(0, 5).map(t => (
                    <div key={t.id} style={{ padding: 'var(--space-2)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                      <div style={{ fontWeight: 500, fontSize: 'var(--text-xs)' }}>{t.title}</div>
                      <div className="flex items-center justify-between" style={{ marginTop: 3 }}>
                        <span style={{ fontSize: 'var(--text-xs)', color: priorityCfg[t.priority]?.color }}>{priorityCfg[t.priority]?.label}</span>
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{t.dueDate}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── PROJECTS LIST ── */}
        {activeTab === 'projects' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {mockProjects.map(p => (
              <div key={p.id} className="card" style={{ padding: 'var(--space-5)', cursor: 'pointer' }} onClick={() => setSelectedProject(p)}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 'var(--space-4)', alignItems: 'start', marginBottom: 'var(--space-4)' }}>
                  <div>
                    <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-1)' }}>
                      <span style={{ fontWeight: 700, fontSize: 'var(--text-lg)' }}>{p.name}</span>
                      <StatusBadge status={p.status} />
                      <span style={{
                        fontSize: 'var(--text-xs)', padding: '2px 6px', borderRadius: 'var(--radius-full)',
                        background: priorityCfg[p.priority]?.color + '18',
                        color: priorityCfg[p.priority]?.color,
                        fontWeight: 600,
                      }}>{priorityCfg[p.priority]?.label}</span>
                    </div>
                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                      Cliente: <span style={{ color: 'var(--color-text-primary)' }}>{p.client}</span> · Manager: {p.managerName}
                    </div>
                    {p.description && <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginTop: 4 }}>{p.description}</div>}
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: statusCfg[p.status]?.color || 'var(--color-text-primary)' }}>{p.completion}%</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>completado</div>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                  {[
                    { label: 'Inicio', value: formatDate(p.startDate), icon: <Clock size={12} /> },
                    { label: 'Entrega', value: formatDate(p.endDate), icon: <Clock size={12} /> },
                    { label: 'Budget', value: formatCurrency(p.budget), icon: <DollarSign size={12} /> },
                    { label: 'Gastado', value: formatCurrency(p.spent), icon: <DollarSign size={12} />, alert: p.spent > p.budget },
                  ].map((m, i) => (
                    <div key={i} style={{ padding: 'var(--space-2)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                      <div className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 2 }}>{m.icon}{m.label}</div>
                      <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: (m as any).alert ? 'var(--color-error)' : 'var(--color-text-primary)' }}>{m.value}</div>
                    </div>
                  ))}
                </div>
                <ProgressBar value={p.completion} />
                <div className="flex items-center justify-between" style={{ marginTop: 'var(--space-3)' }}>
                  <div className="flex items-center gap-2">
                    <Users size={12} color="var(--color-text-muted)" />
                    <div className="flex" style={{ gap: 2 }}>
                      {p.team.slice(0, 4).map((uid, i) => {
                        const emp = mockEmployees.find(e => e.id === uid)
                        return emp ? <Avatar key={i} name={emp.fullName} size="xs" color={emp.avatarColor} /> : null
                      })}
                      {p.team.length > 4 && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginLeft: 4 }}>+{p.team.length - 4}</span>}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Ver detalles →</Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── KANBAN ── */}
        {activeTab === 'kanban' && (
          <div>
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <SearchBar value={search} onChange={setSearch} placeholder="Buscar tarea o proyecto..." />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', overflowX: 'auto' }}>
              {kanbanCols.map(col => {
                const colTasks = filteredTasks.filter(t => t.status === col.id)
                return (
                  <div key={col.id} style={{ background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border-subtle)', display: 'flex', flexDirection: 'column', minHeight: 400 }}>
                    <div style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div className="flex items-center gap-2">
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: col.color }} />
                        <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{col.label}</span>
                      </div>
                      <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, background: `${col.color}20`, color: col.color, padding: '1px 7px', borderRadius: 'var(--radius-full)' }}>{colTasks.length}</span>
                    </div>
                    <div style={{ flex: 1, padding: 'var(--space-3)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', overflowY: 'auto' }}>
                      {colTasks.map(task => (
                        <div key={task.id} style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-3)', cursor: 'pointer' }}>
                          <div style={{ fontWeight: 500, fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)', lineHeight: 1.4 }}>{task.title}</div>
                          <div className="flex items-center justify-between">
                            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-primary-light)', background: 'var(--color-primary-muted)', padding: '1px 5px', borderRadius: 'var(--radius-full)' }}>{task.project}</span>
                            <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: priorityCfg[task.priority]?.color }}>{priorityCfg[task.priority]?.label}</span>
                          </div>
                          <div className="flex items-center justify-between" style={{ marginTop: 'var(--space-2)' }}>
                            <div className="flex items-center gap-1">
                              <Avatar name={task.assignee} size="xs" />
                              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{task.assignee.split(' ')[0]}</span>
                            </div>
                            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                              <Clock size={10} style={{ display: 'inline', marginRight: 2 }} />{task.dueDate}
                            </span>
                          </div>
                        </div>
                      ))}
                      {colTasks.length === 0 && (
                        <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}>
                          Sin tareas en esta columna
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </Tabs>

      {/* Project Detail Modal */}
      <Modal open={!!selectedProject} onClose={() => setSelectedProject(null)} title="Detalle del Proyecto" size="lg"
        footer={<><Button variant="ghost" onClick={() => setSelectedProject(null)}>Cerrar</Button><Button variant="primary">Editar Proyecto</Button></>}
      >
        {selectedProject && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div className="flex items-center justify-between">
              <div>
                <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>{selectedProject.name}</div>
                <div style={{ color: 'var(--color-text-muted)' }}>{selectedProject.client}</div>
              </div>
              <StatusBadge status={selectedProject.status} />
            </div>
            <ProgressBar value={selectedProject.completion} label={`Avance: ${selectedProject.completion}%`} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)' }}>
              {[
                { label: 'Inicio', value: formatDate(selectedProject.startDate) },
                { label: 'Entrega', value: formatDate(selectedProject.endDate) },
                { label: 'Manager', value: selectedProject.managerName },
                { label: 'Budget', value: formatCurrency(selectedProject.budget) },
                { label: 'Gastado', value: formatCurrency(selectedProject.spent) },
                { label: 'Consumo', value: `${Math.round((selectedProject.spent / selectedProject.budget) * 100)}%` },
              ].map((f, i) => (
                <div key={i} style={{ padding: 'var(--space-3)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{f.label}</div>
                  <div style={{ fontWeight: 600 }}>{f.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      <Modal open={showNewProject} onClose={() => setShowNewProject(false)} title="Nuevo Proyecto" size="md"
        footer={<><Button variant="ghost" onClick={() => setShowNewProject(false)}>Cancelar</Button><Button variant="primary">Crear Proyecto</Button></>}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
          <div style={{ gridColumn: 'span 2' }}><FormField label="Nombre del Proyecto" required><input className="input" placeholder="Ej: Implementación ERP — Cliente X" /></FormField></div>
          <FormField label="Cliente" required><input className="input" placeholder="Nombre del cliente" /></FormField>
          <FormField label="Manager">
            <select className="input">
              {mockEmployees.map(e => <option key={e.id} value={e.id}>{e.fullName}</option>)}
            </select>
          </FormField>
          <FormField label="Fecha de inicio"><input className="input" type="date" /></FormField>
          <FormField label="Fecha de entrega"><input className="input" type="date" /></FormField>
          <FormField label="Presupuesto"><input className="input" type="number" placeholder="0.00" /></FormField>
          <FormField label="Prioridad">
            <select className="input"><option value="low">Baja</option><option value="medium">Media</option><option value="high">Alta</option><option value="critical">Crítica</option></select>
          </FormField>
          <div style={{ gridColumn: 'span 2' }}><FormField label="Descripción"><textarea className="input" rows={3} placeholder="Descripción del proyecto..." /></FormField></div>
        </div>
      </Modal>
    </div>
  )
}
