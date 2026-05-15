import { useState } from 'react'
import { UserCheck, Plus, Users, Star, Calendar, BarChart3, Mail, Phone, Briefcase } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { KPICard, Badge, Button, DataTable, SearchBar, Tabs, Avatar, StatusBadge, Modal, FormField, formatCurrency, formatDate } from '@/components/ui'
import { mockEmployees } from '@/data/mockData'

const deptData = [
  { name: 'Ventas', count: 9, color: '#6C63FF' },
  { name: 'Tecnología', count: 8, color: '#00D4AA' },
  { name: 'Marketing', count: 6, color: '#EC4899' },
  { name: 'Finanzas', count: 5, color: '#22C55E' },
  { name: 'Proyectos', count: 5, color: '#F59E0B' },
  { name: 'RH', count: 4, color: '#A855F7' },
  { name: 'Operaciones', count: 5, color: '#F97316' },
]

const performanceData = [
  { dept: 'Ventas', score: 87 },
  { dept: 'Tecnología', score: 91 },
  { dept: 'Marketing', score: 78 },
  { dept: 'Finanzas', score: 94 },
  { dept: 'Proyectos', score: 73 },
  { dept: 'RH', score: 88 },
]

export default function HRModule() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [search, setSearch] = useState('')
  const [deptFilter, setDeptFilter] = useState('all')
  const [showNewEmployee, setShowNewEmployee] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<typeof mockEmployees[0] | null>(null)

  const totalEmployees = 42
  const depts = ['all', ...Array.from(new Set(mockEmployees.map(e => e.department)))]

  const filtered = mockEmployees.filter(e => {
    const ms = search === '' || e.fullName.toLowerCase().includes(search.toLowerCase()) || e.position.toLowerCase().includes(search.toLowerCase())
    const md = deptFilter === 'all' || e.department === deptFilter
    return ms && md
  })

  const tabs = [
    { id: 'dashboard', label: 'Dashboard RH', icon: <BarChart3 size={14} /> },
    { id: 'employees', label: 'Directorio', icon: <Users size={14} /> },
    { id: 'performance', label: 'Performance', icon: <Star size={14} /> },
  ]

  return (
    <div>
      <div className="page-header">
        <div className="page-title-block">
          <div className="flex items-center gap-3">
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'rgba(168,85,247,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UserCheck size={20} color="var(--color-purple)" />
            </div>
            <div>
              <h1 className="page-title">Recursos Humanos</h1>
              <p className="page-subtitle">Directorio, performance y gestión de talento</p>
            </div>
          </div>
        </div>
        <div className="page-actions">
          <Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowNewEmployee(true)}>Nuevo Empleado</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="stat-row stat-row-4" style={{ marginBottom: 'var(--space-6)' }}>
        <KPICard title="Empleados Activos" value={totalEmployees} change="+3 este mes" changeType="up" icon={<Users size={18} />} color="purple" />
        <KPICard title="Rotación Mensual" value="2.1%" change="-0.4%" changeType="up" icon={<UserCheck size={18} />} color="success" />
        <KPICard title="Ausentismo" value="1.8%" change="+0.2%" changeType="down" icon={<Calendar size={18} />} color="warning" />
        <KPICard title="Vacantes Abiertas" value="3" change="+1" changeType="neutral" icon={<Briefcase size={18} />} color="accent" />
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab}>
        {/* ── DASHBOARD ── */}
        {activeTab === 'dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-6)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <div className="card">
                <div className="card-header"><h3 style={{ fontWeight: 600 }}>Performance por Departamento</h3></div>
                <div className="card-body">
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={performanceData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" horizontal={false} />
                      <XAxis type="number" domain={[0, 100]} tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis dataKey="dept" type="category" width={80} tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 8 }} formatter={(v: number) => [`${v}/100`, 'Score']} />
                      <Bar dataKey="score" fill="var(--color-primary)" radius={[0,4,4,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recent hires */}
              <div className="card">
                <div className="card-header"><h3 style={{ fontWeight: 600 }}>Incorporaciones Recientes</h3></div>
                <div style={{ padding: 'var(--space-3)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  {mockEmployees.filter(e => {
                    const d = new Date(e.hireDate)
                    return (Date.now() - d.getTime()) < 90 * 86400000
                  }).map(e => (
                    <div key={e.id} className="flex items-center gap-3" style={{ padding: 'var(--space-3)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                      <Avatar name={e.fullName} size="sm" color={e.avatarColor} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{e.fullName}</div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{e.position} · {e.department}</div>
                      </div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-accent)' }}>
                        Ingreso: {formatDate(e.hireDate)}
                      </div>
                    </div>
                  ))}
                  {mockEmployees.filter(e => (Date.now() - new Date(e.hireDate).getTime()) < 90 * 86400000).length === 0 && (
                    <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', padding: 'var(--space-4)' }}>Sin incorporaciones recientes</p>
                  )}
                </div>
              </div>
            </div>

            {/* Right panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div className="card">
                <div className="card-header"><h3 style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>Headcount por Depto.</h3></div>
                <div className="card-body">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={deptData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={45} paddingAngle={2}>
                        {deptData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 8 }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-1)', marginTop: 'var(--space-2)' }}>
                    {deptData.map(d => (
                      <div key={d.name} className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                        {d.name}: <span style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginLeft: 2 }}>{d.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="card" style={{ padding: 'var(--space-4)' }}>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-3)' }}>Métricas Clave</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  {[
                    { label: 'Salario Promedio', value: '$58,200 MXN', sub: 'mensual bruto' },
                    { label: 'Antigüedad Promedio', value: '2.8 años' },
                    { label: 'Score NPS Interno', value: '7.4/10', sub: 'eNPS trimestral' },
                    { label: 'Capacitaciones/año', value: '3.2', sub: 'por empleado' },
                  ].map((m, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-2)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                      <div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{m.label}</div>
                        {m.sub && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{m.sub}</div>}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--color-purple)' }}>{m.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── DIRECTORY ── */}
        {activeTab === 'employees' && (
          <div>
            <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
              <SearchBar value={search} onChange={setSearch} placeholder="Buscar empleado..." />
              <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                {depts.map(d => (
                  <button key={d} onClick={() => setDeptFilter(d)} className={`chip ${deptFilter === d ? 'active' : ''}`} style={{ fontSize: 'var(--text-xs)' }}>
                    {d === 'all' ? 'Todos' : d}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
              {filtered.map(emp => (
                <div key={emp.id} className="card" style={{ padding: 'var(--space-4)', cursor: 'pointer' }} onClick={() => setSelectedEmployee(emp)}>
                  <div className="flex items-start gap-3" style={{ marginBottom: 'var(--space-3)' }}>
                    <Avatar name={emp.fullName} size="lg" color={emp.avatarColor} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 'var(--text-base)' }} className="truncate">{emp.fullName}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }} className="truncate">{emp.position}</div>
                      <Badge variant="muted">{emp.department}</Badge>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                    <div className="flex items-center gap-2" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                      <Mail size={11} /><span className="truncate">{emp.email}</span>
                    </div>
                    <div className="flex items-center gap-2" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                      <Calendar size={11} /><span>Desde {formatDate(emp.hireDate)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── PERFORMANCE ── */}
        {activeTab === 'performance' && (
          <div>
            <div className="card">
              <div className="card-header">
                <h3 style={{ fontWeight: 600 }}>Evaluaciones de Performance — Q2 2025</h3>
                <Badge variant="warning">En curso</Badge>
              </div>
              <DataTable
                columns={[
                  { key: 'fullName', label: 'Empleado', render: r => (
                    <div className="flex items-center gap-2">
                      <Avatar name={r.fullName} size="sm" color={r.avatarColor} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{r.fullName}</div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{r.position}</div>
                      </div>
                    </div>
                  )},
                  { key: 'department', label: 'Departamento', render: r => <Badge variant="muted">{r.department}</Badge> },
                  { key: 'score', label: 'Score', render: (r, i) => {
                    const score = [92, 88, 76, 95, 82, 91, 87, 79, 83, 88][Number(i) % 10]
                    return (
                      <div className="flex items-center gap-2">
                        <div style={{ width: 60 }}>
                          <div className="progress progress-sm">
                            <div className="progress-bar" style={{ width: `${score}%`, background: score >= 90 ? 'var(--color-success)' : score >= 75 ? 'var(--color-warning)' : 'var(--color-error)' }} />
                          </div>
                        </div>
                        <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{score}/100</span>
                      </div>
                    )
                  }},
                  { key: 'stars', label: 'Rating', render: (r, i) => {
                    const stars = Math.round(([4.6, 4.4, 3.8, 4.8, 4.1, 4.6, 4.4, 3.9, 4.2, 4.4][Number(i) % 10]) || 4)
                    return (
                      <div className="flex gap-1">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} size={13} fill={s <= stars ? 'var(--color-warning)' : 'none'} color="var(--color-warning)" />
                        ))}
                      </div>
                    )
                  }},
                  { key: 'goals', label: 'Metas cumplidas', render: (r, i) => {
                    const pct = [85, 78, 60, 95, 72, 88, 82, 65, 75, 80][Number(i) % 10]
                    return <Badge variant={pct >= 80 ? 'success' : pct >= 60 ? 'warning' : 'error'}>{pct}%</Badge>
                  }},
                  { key: 'status', label: 'Estado', render: () => (
                    <Badge variant="info">En evaluación</Badge>
                  )},
                ]}
                data={mockEmployees}
                keyField="id"
              />
            </div>
          </div>
        )}
      </Tabs>

      {/* Employee Detail Modal */}
      <Modal open={!!selectedEmployee} onClose={() => setSelectedEmployee(null)} title="Perfil del Empleado" size="md"
        footer={<><Button variant="ghost" onClick={() => setSelectedEmployee(null)}>Cerrar</Button><Button variant="primary">Editar</Button></>}
      >
        {selectedEmployee && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
            <div className="flex items-center gap-4">
              <Avatar name={selectedEmployee.fullName} size="xl" color={selectedEmployee.avatarColor} />
              <div>
                <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>{selectedEmployee.fullName}</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-base)' }}>{selectedEmployee.position}</div>
                <Badge variant="muted">{selectedEmployee.department}</Badge>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
              {[
                { icon: <Mail size={14} />, label: 'Email', value: selectedEmployee.email },
                { icon: <Phone size={14} />, label: 'Teléfono', value: selectedEmployee.phone || '—' },
                { icon: <Calendar size={14} />, label: 'Fecha de ingreso', value: formatDate(selectedEmployee.hireDate) },
                { icon: <Briefcase size={14} />, label: 'Salario mensual', value: formatCurrency(selectedEmployee.salary, selectedEmployee.currency) },
              ].map((f, i) => (
                <div key={i} style={{ padding: 'var(--space-3)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                  <div className="flex items-center gap-2" style={{ marginBottom: 4, color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}>
                    {f.icon}{f.label}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{f.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* New Employee Modal */}
      <Modal open={showNewEmployee} onClose={() => setShowNewEmployee(false)} title="Nuevo Empleado" size="lg"
        footer={<><Button variant="ghost" onClick={() => setShowNewEmployee(false)}>Cancelar</Button><Button variant="primary">Guardar Empleado</Button></>}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
          <FormField label="Nombre(s)" required><input className="input" placeholder="Nombre(s)" /></FormField>
          <FormField label="Apellido(s)" required><input className="input" placeholder="Apellido(s)" /></FormField>
          <FormField label="Email corporativo" required><input className="input" type="email" placeholder="usuario@empresa.com" /></FormField>
          <FormField label="Teléfono"><input className="input" type="tel" placeholder="+52 55 0000 0000" /></FormField>
          <FormField label="Puesto" required><input className="input" placeholder="Ej: Ejecutivo de Ventas" /></FormField>
          <FormField label="Departamento" required>
            <select className="input">
              <option>Ventas</option><option>Marketing</option><option>Tecnología</option>
              <option>Finanzas</option><option>Proyectos</option><option>RH</option><option>Operaciones</option>
            </select>
          </FormField>
          <FormField label="Fecha de ingreso" required><input className="input" type="date" /></FormField>
          <FormField label="Tipo de contrato">
            <select className="input"><option>Indefinido</option><option>Determinado</option><option>Honorarios</option><option>Por obra</option></select>
          </FormField>
          <FormField label="Salario mensual bruto"><input className="input" type="number" placeholder="0.00" /></FormField>
          <FormField label="RFC"><input className="input" placeholder="XXXX000000XXX" /></FormField>
          <div style={{ gridColumn: 'span 2' }}>
            <FormField label="CURP"><input className="input" placeholder="XXXX000000XXXXXXXX" /></FormField>
          </div>
        </div>
      </Modal>
    </div>
  )
}
