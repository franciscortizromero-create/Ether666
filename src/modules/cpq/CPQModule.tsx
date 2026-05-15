import { useState, useMemo } from 'react'
import {
  Calculator, Plus, Package, Settings2, FileText,
  CheckCircle2, Clock, AlertCircle, DollarSign, Sparkles,
  ChevronRight, ChevronDown, Filter, Download, Send, Copy,
  ToggleLeft, ToggleRight, Star, ArrowUpRight, Tag, Zap, BarChart3
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { KPICard, Badge, Button, DataTable, SearchBar, Tabs, Avatar, ProgressBar, StatusBadge, Modal, FormField, formatCurrency, formatDate, AIInsightCard } from '@/components/ui'
import { mockProducts, mockQuotes, mockAccounts } from '@/data/mockData'

// ─────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────
interface ConfigOption {
  id: string; label: string; type: 'boolean' | 'select' | 'quantity'
  options?: string[]; selected?: string; checked?: boolean; qty?: number
  price: number; description?: string; requires?: string; excludes?: string
}
interface ConfigStep {
  step: number; title: string
}

const CPQ_STEPS: ConfigStep[] = [
  { step: 1, title: 'Producto Base' },
  { step: 2, title: 'Opciones' },
  { step: 3, title: 'Precios' },
  { step: 4, title: 'Resumen' },
]

const productOptions: Record<string, ConfigOption[]> = {
  'PRD-001': [
    { id: 'users',   label: 'Usuarios adicionales (pack 10)', type: 'quantity', qty: 0,     price: 24000, description: 'Cada pack incluye 10 usuarios extra' },
    { id: 'ai',      label: 'IA Analytics Premium',           type: 'boolean', checked: false, price: 60000, description: 'Predicciones, asistente GPT, anomalías' },
    { id: 'cfdi',    label: 'Módulo CFDI / Facturación MX',   type: 'boolean', checked: false, price: 24000, description: 'Facturación electrónica CFDI 4.0' },
    { id: 'support', label: 'Soporte Premium 24/7',           type: 'boolean', checked: false, price: 48000, description: 'SLA 4h, gestor de cuenta dedicado' },
    { id: 'impl',    label: 'Implementación Express',         type: 'select',  options: ['Básica (1 jornada)', 'Estándar (3 jornadas)', 'Completa (5 jornadas)'], selected: 'Básica (1 jornada)', price: 0 },
    { id: 'multi',   label: 'Multi-empresa',                  type: 'boolean', checked: false, price: 36000, description: 'Gestionar múltiples razones sociales' },
  ],
  'PRD-002': [
    { id: 'users',   label: 'Usuarios adicionales (pack 10)', type: 'quantity', qty: 0,     price: 24000 },
    { id: 'cfdi',    label: 'Módulo CFDI / Facturación MX',   type: 'boolean', checked: false, price: 24000 },
    { id: 'api',     label: 'Integración API REST',           type: 'boolean', checked: false, price: 18000 },
    { id: 'support', label: 'Soporte Premium 24/7',           type: 'boolean', checked: false, price: 48000 },
  ],
  'PRD-003': [
    { id: 'extra',   label: 'Usuario adicional',              type: 'quantity', qty: 0,     price: 3600 },
    { id: 'cfdi',    label: 'Módulo CFDI Básico',             type: 'boolean', checked: false, price: 12000 },
  ],
}

const implPrices: Record<string, number> = {
  'Básica (1 jornada)': 8000,
  'Estándar (3 jornadas)': 24000,
  'Completa (5 jornadas)': 40000,
}

const pricingRulesMock = [
  { id: 'PR-001', name: 'Descuento por Volumen Usuarios', type: 'volume', description: 'Pack 1-3: 0%, Pack 4-7: 5%, Pack 8+: 10%', status: true, priority: 1 },
  { id: 'PR-002', name: 'Descuento Enterprise',           type: 'customer', description: 'Clientes tipo Enterprise: 15% en suite base', status: true, priority: 2 },
  { id: 'PR-003', name: 'Promo Q2 2025 — ERP',           type: 'promotion', description: 'Hasta 31 May 2025: 10% descuento Suite Business', status: true, priority: 3, endDate: '2025-05-31' },
  { id: 'PR-004', name: 'Bundle CPQ + CRM',               type: 'bundle', description: '20% si se contratan CPQ Avanzado + Suite juntos', status: true, priority: 4 },
  { id: 'PR-005', name: 'Precio Especial USD',            type: 'geography', description: 'Clientes USA/Canada: precios en USD con tipo fijo 17.2', status: true, priority: 5 },
  { id: 'PR-006', name: 'Descuento Educación / Gobierno', type: 'customer', description: 'Sector edu/gov: 20% sobre precio base', status: false, priority: 6 },
]

const approvalsMock = [
  { id: 'AP-001', quoteId: 'COT-2025-091', customer: 'Agropecuaria Sonora', amount: 284000, discount: 25, requestedBy: 'Luis Torres', requestedAt: '2025-05-14T10:30', level: 2, status: 'pending', slaHours: 24, elapsedHours: 18 },
  { id: 'AP-002', quoteId: 'COT-2025-088', customer: 'FinTech Avanza', amount: 156000, discount: 18, requestedBy: 'Ana Martínez', requestedAt: '2025-05-13T14:00', level: 1, status: 'pending', slaHours: 8, elapsedHours: 7 },
  { id: 'AP-003', quoteId: 'COT-2025-085', customer: 'Farmacéutica del Bajío', amount: 198120, discount: 5, requestedBy: 'Luis Torres', requestedAt: '2025-05-11T09:00', level: 1, status: 'approved', slaHours: 8, elapsedHours: 3 },
]

const quoteChartData = [
  { mes: 'Ene', creadas: 12, aprobadas: 9, ganadas: 6 },
  { mes: 'Feb', creadas: 15, aprobadas: 11, ganadas: 8 },
  { mes: 'Mar', creadas: 18, aprobadas: 14, ganadas: 10 },
  { mes: 'Abr', creadas: 14, aprobadas: 10, ganadas: 7 },
  { mes: 'May', creadas: 17, aprobadas: 12, ganadas: 0 },
]

// ─────────────────────────────────────────────────────────────
// Configurator Component
// ─────────────────────────────────────────────────────────────
function Configurator({ onAddToQuote }: { onAddToQuote: (config: Record<string, unknown>) => void }) {
  const [step, setStep] = useState(1)
  const [selectedProduct, setSelectedProduct] = useState<typeof mockProducts[0] | null>(null)
  const [options, setOptions] = useState<ConfigOption[]>([])
  const [quantity, setQuantity] = useState(1)
  const [manualDiscount, setManualDiscount] = useState(0)
  const [errors, setErrors] = useState<string[]>([])

  const initOptions = (product: typeof mockProducts[0]) => {
    const opts = productOptions[product.id] || []
    setOptions(opts.map(o => ({ ...o })))
    setStep(2)
    setSelectedProduct(product)
  }

  const updateOption = (id: string, update: Partial<ConfigOption>) => {
    setOptions(prev => prev.map(o => o.id === id ? { ...o, ...update } : o))
  }

  const basePrice = useMemo(() => selectedProduct ? selectedProduct.basePrice * quantity : 0, [selectedProduct, quantity])

  const addOnsTotal = useMemo(() => {
    if (!options.length) return 0
    return options.reduce((sum, opt) => {
      if (opt.type === 'boolean' && opt.checked) return sum + opt.price
      if (opt.type === 'quantity' && opt.qty) return sum + opt.price * opt.qty
      if (opt.type === 'select' && opt.selected) {
        const implPrice = implPrices[opt.selected] || 0
        return sum + implPrice
      }
      return sum
    }, 0)
  }, [options])

  const subtotal = basePrice + addOnsTotal
  const discountAmount = manualDiscount > 0 ? subtotal * (manualDiscount / 100) : 0
  const taxable = subtotal - discountAmount
  const tax = taxable * 0.16
  const total = taxable + tax

  const aiRecommendedDiscount = useMemo(() => {
    if (!selectedProduct) return null
    if (subtotal > 400000) return { discount: 12, reason: 'Deal alto valor — descuento recomendado para acelerar cierre' }
    if (subtotal > 200000) return { discount: 8, reason: 'Descuento moderado mejora tasa de conversión 34%' }
    return null
  }, [subtotal, selectedProduct])

  const validateConfig = () => {
    const errs: string[] = []
    if (!selectedProduct) errs.push('Selecciona un producto base')
    setErrors(errs)
    return errs.length === 0
  }

  return (
    <div>
      {/* Step indicators */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-6)', gap: 0 }}>
        {CPQ_STEPS.map((s, i) => (
          <div key={s.step} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: 'var(--text-sm)',
                background: step > s.step ? 'var(--color-success)' : step === s.step ? 'var(--color-primary)' : 'var(--color-bg-overlay)',
                color: step >= s.step ? '#fff' : 'var(--color-text-muted)',
                border: step === s.step ? '2px solid var(--color-primary-light)' : '2px solid transparent',
                transition: 'all 0.2s',
              }}>
                {step > s.step ? <CheckCircle2 size={16} /> : s.step}
              </div>
              <span style={{ fontSize: 'var(--text-xs)', color: step === s.step ? 'var(--color-primary-light)' : 'var(--color-text-muted)', whiteSpace: 'nowrap', fontWeight: step === s.step ? 600 : 400 }}>
                {s.title}
              </span>
            </div>
            {i < CPQ_STEPS.length - 1 && (
              <div style={{ flex: 1, height: 1, background: step > s.step ? 'var(--color-success)' : 'var(--color-border-default)', margin: '0 var(--space-2)', marginBottom: 20 }} />
            )}
          </div>
        ))}
      </div>

      {/* STEP 1: Select product */}
      {step === 1 && (
        <div>
          <h3 style={{ fontWeight: 600, marginBottom: 'var(--space-4)' }}>Selecciona el Producto Base</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
            {mockProducts.filter(p => p.category === 'Software' || p.category === 'Módulo').map(prod => (
              <div key={prod.id} onClick={() => initOptions(prod)} style={{
                padding: 'var(--space-4)', background: 'var(--color-bg-elevated)',
                border: `1px solid ${selectedProduct?.id === prod.id ? 'var(--color-primary)' : 'var(--color-border-default)'}`,
                borderRadius: 'var(--radius-xl)', cursor: 'pointer', transition: 'all 0.15s',
              }}>
                <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'var(--color-primary-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-3)' }}>
                  <Package size={20} color="var(--color-primary-light)" />
                </div>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-base)', marginBottom: 4 }}>{prod.name}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-3)', lineHeight: 1.5 }}>{prod.description?.slice(0, 80)}...</div>
                <div style={{ fontWeight: 700, fontSize: 'var(--text-lg)', color: 'var(--color-accent)' }}>{formatCurrency(prod.basePrice, prod.currency)}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>por {prod.unit}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 'var(--space-2)' }}>
                  {prod.tags.map(t => <Badge key={t} variant="muted">{t}</Badge>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2: Configure options */}
      {step === 2 && selectedProduct && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 'var(--space-6)' }}>
          <div>
            <h3 style={{ fontWeight: 600, marginBottom: 4 }}>Configurar: {selectedProduct.name}</h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-5)' }}>Selecciona las opciones y add-ons para personalizar tu solución</p>

            {/* Quantity */}
            <div style={{ marginBottom: 'var(--space-5)', padding: 'var(--space-4)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border-default)' }}>
              <div style={{ fontWeight: 600, marginBottom: 'var(--space-2)' }}>Cantidad de licencias base</div>
              <div className="flex items-center gap-3">
                <button className="btn btn-secondary" onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ width: 32, height: 32, padding: 0, justifyContent: 'center' }}>−</button>
                <span style={{ fontWeight: 700, fontSize: 'var(--text-xl)', minWidth: 32, textAlign: 'center' }}>{quantity}</span>
                <button className="btn btn-secondary" onClick={() => setQuantity(quantity + 1)} style={{ width: 32, height: 32, padding: 0, justifyContent: 'center' }}>+</button>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>× {formatCurrency(selectedProduct.basePrice)}</span>
                <span style={{ fontWeight: 700, color: 'var(--color-accent)', marginLeft: 'auto' }}>{formatCurrency(basePrice)}</span>
              </div>
            </div>

            {/* Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {options.map(opt => (
                <div key={opt.id} style={{
                  padding: 'var(--space-4)',
                  border: `1px solid ${(opt.checked || (opt.type === 'quantity' && opt.qty)) ? 'var(--color-primary)' : 'var(--color-border-default)'}`,
                  borderRadius: 'var(--radius-xl)', transition: 'all 0.15s',
                  background: (opt.checked || (opt.type === 'quantity' && opt.qty)) ? 'linear-gradient(135deg, rgba(108,99,255,0.05), rgba(0,212,170,0.03))' : 'var(--color-bg-elevated)',
                }}>
                  <div className="flex items-start justify-between gap-4">
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{opt.label}</div>
                      {opt.description && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>{opt.description}</div>}
                    </div>
                    <div className="flex items-center gap-3" style={{ flexShrink: 0 }}>
                      {opt.type !== 'select' && <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--color-accent)' }}>{formatCurrency(opt.price)}</span>}
                      {opt.type === 'boolean' && (
                        <button onClick={() => updateOption(opt.id, { checked: !opt.checked })} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                          {opt.checked ? <ToggleRight size={26} color="var(--color-primary)" /> : <ToggleLeft size={26} color="var(--color-text-muted)" />}
                        </button>
                      )}
                      {opt.type === 'quantity' && (
                        <div className="flex items-center gap-2">
                          <button className="btn btn-secondary" onClick={() => updateOption(opt.id, { qty: Math.max(0, (opt.qty || 0) - 1) })} style={{ width: 26, height: 26, padding: 0, justifyContent: 'center', fontSize: 16 }}>−</button>
                          <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{opt.qty || 0}</span>
                          <button className="btn btn-secondary" onClick={() => updateOption(opt.id, { qty: (opt.qty || 0) + 1 })} style={{ width: 26, height: 26, padding: 0, justifyContent: 'center', fontSize: 16 }}>+</button>
                        </div>
                      )}
                    </div>
                  </div>
                  {opt.type === 'select' && (
                    <div style={{ marginTop: 'var(--space-3)' }}>
                      <select className="input input-sm" value={opt.selected} onChange={e => updateOption(opt.id, { selected: e.target.value })}>
                        {opt.options!.map(o => <option key={o} value={o}>{o} — {formatCurrency(implPrices[o] || 0)}</option>)}
                      </select>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Live price summary */}
          <div>
            <div className="card" style={{ padding: 'var(--space-4)', position: 'sticky', top: 'calc(var(--topbar-height) + 80px)' }}>
              <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', marginBottom: 'var(--space-4)' }}>Resumen de Precio</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                <div className="flex justify-between" style={{ fontSize: 'var(--text-sm)' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>{selectedProduct.name} × {quantity}</span>
                  <span>{formatCurrency(basePrice)}</span>
                </div>
                {options.filter(o => (o.type === 'boolean' && o.checked) || (o.type === 'quantity' && o.qty) || (o.type === 'select' && implPrices[o.selected || ''])).map(o => {
                  const lineTotal = o.type === 'quantity' ? o.price * (o.qty || 0) : o.type === 'select' ? implPrices[o.selected || ''] || 0 : o.price
                  if (!lineTotal) return null
                  return (
                    <div key={o.id} className="flex justify-between" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
                      <span>+ {o.label}{o.type === 'quantity' ? ` ×${o.qty}` : ''}</span>
                      <span>{formatCurrency(lineTotal)}</span>
                    </div>
                  )
                })}
              </div>
              <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
                <div className="flex justify-between" style={{ fontWeight: 600 }}>
                  <span>Subtotal</span><span>{formatCurrency(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-success)' }}>
                    <span>Descuento ({manualDiscount}%)</span><span>- {formatCurrency(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                  <span>IVA 16%</span><span>{formatCurrency(tax)}</span>
                </div>
              </div>
              <div className="flex justify-between" style={{ fontWeight: 800, fontSize: 'var(--text-xl)', color: 'var(--color-accent)', marginBottom: 'var(--space-4)' }}>
                <span>TOTAL</span><span>{formatCurrency(total)}</span>
              </div>
              {aiRecommendedDiscount && (
                <div style={{ padding: 'var(--space-3)', background: 'linear-gradient(135deg, rgba(108,99,255,0.08), rgba(0,212,170,0.06))', border: '1px solid rgba(108,99,255,0.2)', borderRadius: 'var(--radius-lg)', marginBottom: 'var(--space-3)' }}>
                  <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
                    <Sparkles size={13} color="var(--color-primary-light)" />
                    <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-primary-light)' }}>IA recomienda {aiRecommendedDiscount.discount}% descuento</span>
                  </div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{aiRecommendedDiscount.reason}</p>
                  <button className="btn btn-ghost" style={{ fontSize: 'var(--text-xs)', padding: '2px 6px', marginTop: 4, color: 'var(--color-primary-light)' }} onClick={() => setManualDiscount(aiRecommendedDiscount.discount)}>
                    Aplicar →
                  </button>
                </div>
              )}
              <Button variant="primary" style={{ width: '100%' }} onClick={() => setStep(3)}>
                Revisar Precios <ChevronRight size={14} />
              </Button>
              <Button variant="ghost" style={{ width: '100%', marginTop: 8 }} onClick={() => { setStep(1); setSelectedProduct(null) }}>
                ← Cambiar producto
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: Pricing review */}
      {step === 3 && selectedProduct && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-6)' }}>
          <div>
            <h3 style={{ fontWeight: 600, marginBottom: 'var(--space-4)' }}>Aplicación de Reglas de Precios</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
              {pricingRulesMock.filter(r => r.status).slice(0, 3).map(rule => (
                <div key={rule.id} style={{ padding: 'var(--space-3)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border-subtle)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <div style={{ width: 28, height: 28, borderRadius: 'var(--radius-md)', background: 'var(--color-success-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <CheckCircle2 size={14} color="var(--color-success)" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{rule.name}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{rule.description}</div>
                  </div>
                  <Badge variant="muted">{rule.type}</Badge>
                </div>
              ))}
            </div>

            <div style={{ padding: 'var(--space-4)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border-default)' }}>
              <div style={{ fontWeight: 600, marginBottom: 'var(--space-3)' }}>Descuento Manual Adicional</div>
              <div className="flex items-center gap-3">
                <input className="input" type="number" min={0} max={35} value={manualDiscount} onChange={e => setManualDiscount(Number(e.target.value))} style={{ width: 100 }} />
                <span>%</span>
                {manualDiscount > 20 && (
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-warning)', background: 'var(--color-warning-muted)', padding: '2px 8px', borderRadius: 'var(--radius-full)' }}>
                    ⚠ Requiere aprobación nivel 2
                  </span>
                )}
                {manualDiscount > 30 && (
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-error)', background: 'var(--color-error-muted)', padding: '2px 8px', borderRadius: 'var(--radius-full)' }}>
                    🔴 Requiere aprobación CEO/CFO
                  </span>
                )}
              </div>
            </div>
          </div>

          <div>
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ fontWeight: 700, marginBottom: 'var(--space-4)' }}>Desglose Final</div>
              {[
                { label: 'Precio base', value: formatCurrency(basePrice), muted: false },
                { label: 'Add-ons', value: formatCurrency(addOnsTotal), muted: false },
                { label: 'Subtotal', value: formatCurrency(subtotal), muted: false, bold: true },
                { label: `Descuento ${manualDiscount}%`, value: `- ${formatCurrency(discountAmount)}`, muted: false, color: 'var(--color-success)' },
                { label: 'Base gravable', value: formatCurrency(subtotal - discountAmount), muted: true },
                { label: 'IVA 16%', value: formatCurrency(tax), muted: true },
              ].map((row, i) => (
                <div key={i} className="flex justify-between" style={{ padding: 'var(--space-2) 0', borderBottom: i < 5 ? '1px solid var(--color-border-subtle)' : 'none', fontSize: 'var(--text-sm)', fontWeight: row.bold ? 700 : 400, color: row.color || (row.muted ? 'var(--color-text-muted)' : 'var(--color-text-primary)') }}>
                  <span>{row.label}</span><span>{row.value}</span>
                </div>
              ))}
              <div className="flex justify-between" style={{ padding: 'var(--space-3) 0', fontWeight: 800, fontSize: 'var(--text-xl)', color: 'var(--color-accent)', borderTop: '2px solid var(--color-border-default)', marginTop: 8 }}>
                <span>TOTAL</span><span>{formatCurrency(total)}</span>
              </div>
              <Button variant="primary" style={{ width: '100%', marginTop: 'var(--space-4)' }} onClick={() => setStep(4)}>
                Ver Resumen <ChevronRight size={14} />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: Summary */}
      {step === 4 && selectedProduct && (
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--color-success-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-3)' }}>
              <CheckCircle2 size={28} color="var(--color-success)" />
            </div>
            <h3 style={{ fontWeight: 700, fontSize: 'var(--text-2xl)' }}>Configuración Lista</h3>
            <p style={{ color: 'var(--color-text-muted)' }}>Revisa el resumen y agrega a una cotización</p>
          </div>

          <div className="card" style={{ padding: 'var(--space-6)', marginBottom: 'var(--space-4)' }}>
            <div style={{ fontWeight: 700, marginBottom: 'var(--space-4)', fontSize: 'var(--text-lg)' }}>{selectedProduct.name}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
              <div className="flex justify-between" style={{ fontSize: 'var(--text-sm)', padding: 'var(--space-2)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Cantidad</span>
                <span style={{ fontWeight: 600 }}>{quantity} licencia(s)</span>
              </div>
              {options.filter(o => (o.type === 'boolean' && o.checked) || (o.type === 'quantity' && o.qty)).map(o => (
                <div key={o.id} className="flex justify-between" style={{ fontSize: 'var(--text-sm)', padding: 'var(--space-2)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>{o.label}{o.type === 'quantity' ? ` ×${o.qty}` : ''}</span>
                  <span style={{ fontWeight: 600, color: 'var(--color-accent)' }}>✓ Incluido</span>
                </div>
              ))}
              <div className="flex justify-between" style={{ fontWeight: 800, fontSize: 'var(--text-2xl)', color: 'var(--color-accent)', padding: 'var(--space-3)', background: 'rgba(0,212,170,0.05)', borderRadius: 'var(--radius-lg)', marginTop: 'var(--space-2)' }}>
                <span>Total</span><span>{formatCurrency(total)}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="primary" style={{ flex: 1 }} icon={<FileText size={15} />} onClick={() => onAddToQuote({ product: selectedProduct, options, total, subtotal, tax, discount: manualDiscount })}>
                Agregar a Cotización
              </Button>
              <Button variant="secondary" onClick={() => { setStep(1); setSelectedProduct(null) }}>
                Nueva Config.
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Main CPQ Module
// ─────────────────────────────────────────────────────────────
export default function CPQModule() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [selectedQuote, setSelectedQuote] = useState<typeof mockQuotes[0] | null>(null)
  const [showNewQuote, setShowNewQuote] = useState(false)
  const [showApproveModal, setShowApproveModal] = useState<typeof approvalsMock[0] | null>(null)
  const [approvalComment, setApprovalComment] = useState('')
  const [quoteSearch, setQuoteSearch] = useState('')
  const [ruleToggles, setRuleToggles] = useState<Record<string, boolean>>({})

  const totalQuoteValue = mockQuotes.reduce((s, q) => s + q.total, 0)
  const pendingApprovals = approvalsMock.filter(a => a.status === 'pending').length

  const toggleRule = (id: string, current: boolean) => setRuleToggles(prev => ({ ...prev, [id]: !current }))
  const isRuleActive = (rule: typeof pricingRulesMock[0]) => ruleToggles[rule.id] !== undefined ? ruleToggles[rule.id] : rule.status

  const filteredQuotes = mockQuotes.filter(q =>
    quoteSearch === '' || q.quoteNumber.toLowerCase().includes(quoteSearch.toLowerCase()) || q.accountName.toLowerCase().includes(quoteSearch.toLowerCase())
  )

  const typeCfg: Record<string, string> = {
    volume: '#6C63FF', customer: '#00D4AA', promotion: '#F59E0B', bundle: '#EC4899', geography: '#06B6D4',
  }

  const tabs = [
    { id: 'dashboard',  label: 'Dashboard',   icon: <BarChart3 size={14} /> },
    { id: 'catalog',    label: 'Catálogo',     icon: <Package size={14} /> },
    { id: 'configurator',label: 'Configurador',icon: <Settings2 size={14} /> },
    { id: 'quotes',     label: 'Cotizaciones', icon: <FileText size={14} />, badge: mockQuotes.length },
    { id: 'rules',      label: 'Reglas de Precio', icon: <Tag size={14} /> },
    { id: 'approvals',  label: 'Aprobaciones', icon: <CheckCircle2 size={14} />, badge: pendingApprovals },
  ]

  return (
    <div>
      <div className="page-header">
        <div className="page-title-block">
          <div className="flex items-center gap-3">
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'rgba(245,158,11,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Calculator size={20} color="var(--color-warning)" />
            </div>
            <div>
              <h1 className="page-title">CPQ — Configure, Price, Quote</h1>
              <p className="page-subtitle">Catálogo, configurador, cotizaciones, reglas de precio y aprobaciones</p>
            </div>
          </div>
        </div>
        <div className="page-actions">
          <Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowNewQuote(true)}>Nueva Cotización</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="stat-row stat-row-4" style={{ marginBottom: 'var(--space-6)' }}>
        <KPICard title="Cotizaciones Activas" value={mockQuotes.filter(q => q.status !== 'won' && q.status !== 'lost').length} change="+3" changeType="up" icon={<FileText size={18} />} color="warning" />
        <KPICard title="Valor Total Cotizado" value={formatCurrency(totalQuoteValue)} change="+22.7%" changeType="up" icon={<DollarSign size={18} />} color="accent" />
        <KPICard title="Tasa Conversión" value="47%" change="+8pts" changeType="up" icon={<ArrowUpRight size={18} />} color="success" />
        <KPICard title="Pendientes Aprobación" value={pendingApprovals} change="2 urgentes" changeType="down" icon={<Clock size={18} />} color="error" />
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab}>
        {/* ── DASHBOARD ── */}
        {activeTab === 'dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 'var(--space-6)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <div className="card">
                <div className="card-header"><h3 style={{ fontWeight: 600 }}>Cotizaciones por Mes</h3></div>
                <div className="card-body">
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={quoteChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" />
                      <XAxis dataKey="mes" tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)', borderRadius: 8 }} />
                      <Bar dataKey="creadas"  name="Creadas"  fill="var(--color-primary)" radius={[3,3,0,0]} />
                      <Bar dataKey="aprobadas"name="Aprobadas"fill="var(--color-warning)" radius={[3,3,0,0]} />
                      <Bar dataKey="ganadas"  name="Ganadas"  fill="var(--color-success)" radius={[3,3,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="card">
                <div className="card-header"><h3 style={{ fontWeight: 600 }}>Cotizaciones Recientes</h3></div>
                <DataTable
                  columns={[
                    { key: 'quoteNumber', label: 'N° Cotización', render: r => <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 'var(--text-xs)' }}>{r.quoteNumber}</span> },
                    { key: 'accountName', label: 'Cliente' },
                    { key: 'total', label: 'Total', align: 'right', render: r => <span style={{ fontWeight: 700 }}>{formatCurrency(r.total, r.currency)}</span> },
                    { key: 'status', label: 'Estado', render: r => <StatusBadge status={r.status} /> },
                    { key: 'validUntil', label: 'Válida hasta', render: r => formatDate(r.validUntil) },
                  ]}
                  data={mockQuotes}
                  onRowClick={setSelectedQuote}
                  size="sm"
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div className="card" style={{ padding: 'var(--space-4)' }}>
                <div style={{ fontWeight: 600, marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Clock size={15} color="var(--color-warning)" /> Cola de Aprobaciones
                </div>
                {approvalsMock.filter(a => a.status === 'pending').map(ap => {
                  const slaUsed = (ap.elapsedHours / ap.slaHours) * 100
                  return (
                    <div key={ap.id} style={{ padding: 'var(--space-3)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-lg)', marginBottom: 'var(--space-2)', border: slaUsed > 80 ? '1px solid var(--color-warning)' : '1px solid var(--color-border-subtle)' }}>
                      <div className="flex justify-between" style={{ marginBottom: 4 }}>
                        <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)', fontFamily: 'var(--font-mono)' }}>{ap.quoteId}</span>
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-warning)', fontWeight: 700 }}>Desc {ap.discount}%</span>
                      </div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 6 }}>{ap.customer} · {formatCurrency(ap.amount)}</div>
                      <ProgressBar value={slaUsed} color={slaUsed > 80 ? 'var(--color-error)' : 'var(--color-warning)'} size="sm" />
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 4 }}>{ap.elapsedHours}h/{ap.slaHours}h SLA</div>
                      <div className="flex gap-2" style={{ marginTop: 'var(--space-2)' }}>
                        <button className="btn btn-accent btn-sm" style={{ flex: 1, fontSize: 'var(--text-xs)' }} onClick={() => setShowApproveModal(ap)}>Aprobar</button>
                        <button className="btn btn-danger btn-sm" style={{ flex: 1, fontSize: 'var(--text-xs)' }}>Rechazar</button>
                      </div>
                    </div>
                  )
                })}
              </div>

              <AIInsightCard
                type="prediction"
                title="Cotización COT-2025-089 — Alta probabilidad"
                text="El cliente Grupo Industrial del Norte tiene score de intención de compra 87/100. Descuento del 12% es el punto óptimo para cierre en <5 días."
                confidence={87}
                action="Ver cotización"
              />
            </div>
          </div>
        )}

        {/* ── CATALOG ── */}
        {activeTab === 'catalog' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
              {mockProducts.map(prod => (
                <div key={prod.id} className="card" style={{ padding: 'var(--space-4)' }}>
                  <div className="flex items-start justify-between" style={{ marginBottom: 'var(--space-3)' }}>
                    <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: prod.category === 'Software' ? 'var(--color-primary-muted)' : prod.category === 'Módulo' ? 'var(--color-accent-muted)' : prod.category === 'Servicios' ? 'var(--color-orange-muted)' : 'var(--color-info-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Package size={20} color={prod.category === 'Software' ? 'var(--color-primary-light)' : prod.category === 'Módulo' ? 'var(--color-accent)' : prod.category === 'Servicios' ? 'var(--color-orange)' : 'var(--color-info)'} />
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge variant={prod.category === 'Software' ? 'primary' : prod.category === 'Módulo' ? 'accent' : prod.category === 'Servicios' ? 'orange' : 'info'}>{prod.category}</Badge>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{prod.sku}</span>
                    </div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', marginBottom: 4 }}>{prod.name}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', lineHeight: 1.5, marginBottom: 'var(--space-3)' }}>{prod.description}</div>
                  <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: 'var(--space-3)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--color-accent)' }}>{formatCurrency(prod.basePrice, prod.currency)}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>por {prod.unit}</div>
                    </div>
                    <Button variant="primary" size="sm" onClick={() => { setActiveTab('configurator') }}>
                      Configurar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── CONFIGURATOR ── */}
        {activeTab === 'configurator' && (
          <Configurator onAddToQuote={(config) => {
            setShowNewQuote(true)
            setActiveTab('quotes')
          }} />
        )}

        {/* ── QUOTES ── */}
        {activeTab === 'quotes' && (
          <div>
            <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-4)' }}>
              <SearchBar value={quoteSearch} onChange={setQuoteSearch} placeholder="Buscar cotización..." />
              <Button variant="primary" icon={<Plus size={14} />} onClick={() => setShowNewQuote(true)}>Nueva</Button>
            </div>
            <div className="card">
              <DataTable
                columns={[
                  { key: 'quoteNumber', label: 'N° Cotización', render: r => <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 'var(--text-sm)' }}>{r.quoteNumber}</span> },
                  { key: 'accountName', label: 'Cliente', render: r => (
                    <div><div style={{ fontWeight: 600 }}>{r.accountName}</div><div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{r.contactName}</div></div>
                  )},
                  { key: 'createdAt', label: 'Fecha', render: r => formatDate(r.createdAt) },
                  { key: 'validUntil', label: 'Válida hasta', render: r => formatDate(r.validUntil) },
                  { key: 'total', label: 'Total', align: 'right', render: r => <span style={{ fontWeight: 800, color: 'var(--color-accent)' }}>{formatCurrency(r.total, r.currency)}</span> },
                  { key: 'status', label: 'Estado', render: r => <StatusBadge status={r.status} /> },
                  { key: 'actions', label: '', render: r => (
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => setSelectedQuote(r)}>Ver</Button>
                      {r.status === 'draft' && <Button variant="primary" size="sm">Enviar</Button>}
                      {r.status === 'approved' && <Button variant="accent" size="sm" icon={<Send size={12} />}>Enviar cliente</Button>}
                    </div>
                  )},
                ]}
                data={filteredQuotes}
                onRowClick={setSelectedQuote}
                keyField="id"
              />
            </div>
          </div>
        )}

        {/* ── PRICING RULES ── */}
        {activeTab === 'rules' && (
          <div>
            <div className="flex justify-between" style={{ marginBottom: 'var(--space-4)' }}>
              <h3 style={{ fontWeight: 600 }}>Reglas de Precios</h3>
              <Button variant="primary" icon={<Plus size={14} />} size="sm">Nueva Regla</Button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {pricingRulesMock.map(rule => {
                const active = isRuleActive(rule)
                return (
                  <div key={rule.id} className="card" style={{ padding: 'var(--space-4)', opacity: active ? 1 : 0.6, transition: 'opacity 0.2s' }}>
                    <div className="flex items-center gap-4">
                      <div style={{ width: 6, height: 40, borderRadius: 'var(--radius-full)', background: typeCfg[rule.type] || 'var(--color-text-muted)', flexShrink: 0 }} />
                      <div style={{ flex: 1 }}>
                        <div className="flex items-center gap-3" style={{ marginBottom: 4 }}>
                          <span style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{rule.name}</span>
                          <Badge variant="muted">{rule.type}</Badge>
                          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Prioridad #{rule.priority}</span>
                          {rule.endDate && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-warning)', background: 'var(--color-warning-muted)', padding: '1px 6px', borderRadius: 'var(--radius-full)' }}>Vence {formatDate(rule.endDate)}</span>}
                        </div>
                        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>{rule.description}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span style={{ fontSize: 'var(--text-xs)', color: active ? 'var(--color-success)' : 'var(--color-text-muted)' }}>{active ? 'Activa' : 'Inactiva'}</span>
                        <button onClick={() => toggleRule(rule.id, active)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                          {active ? <ToggleRight size={28} color="var(--color-primary)" /> : <ToggleLeft size={28} color="var(--color-text-muted)" />}
                        </button>
                        <Button variant="ghost" size="sm">Editar</Button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* ── APPROVALS ── */}
        {activeTab === 'approvals' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
              {[
                { label: 'Pendientes', value: approvalsMock.filter(a => a.status === 'pending').length, color: 'var(--color-warning)' },
                { label: 'Aprobadas hoy', value: approvalsMock.filter(a => a.status === 'approved').length, color: 'var(--color-success)' },
              ].map((s, i) => (
                <div key={i} className="card" style={{ padding: 'var(--space-4)', textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ color: 'var(--color-text-muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>

            <h3 style={{ fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cola de Aprobaciones</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {approvalsMock.map(ap => {
                const slaUsed = (ap.elapsedHours / ap.slaHours) * 100
                const slaColor = slaUsed > 80 ? 'var(--color-error)' : slaUsed > 50 ? 'var(--color-warning)' : 'var(--color-success)'
                return (
                  <div key={ap.id} className="card" style={{ padding: 'var(--space-5)', borderLeft: `4px solid ${ap.status === 'pending' ? slaColor : 'var(--color-success)'}` }}>
                    <div className="flex items-start justify-between" style={{ marginBottom: 'var(--space-4)' }}>
                      <div>
                        <div className="flex items-center gap-3">
                          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 'var(--text-base)' }}>{ap.quoteId}</span>
                          <StatusBadge status={ap.status} />
                          <Badge variant="warning">Nivel {ap.level}</Badge>
                        </div>
                        <div style={{ marginTop: 4, color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                          {ap.customer} · Descuento <strong style={{ color: ap.discount > 20 ? 'var(--color-error)' : 'var(--color-warning)' }}>{ap.discount}%</strong>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 800, fontSize: 'var(--text-xl)', color: 'var(--color-accent)' }}>{formatCurrency(ap.amount)}</div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Solicitado por {ap.requestedBy}</div>
                      </div>
                    </div>
                    <div style={{ marginBottom: 'var(--space-3)' }}>
                      <div className="flex justify-between" style={{ marginBottom: 4, fontSize: 'var(--text-xs)' }}>
                        <span style={{ color: 'var(--color-text-muted)' }}>SLA de aprobación</span>
                        <span style={{ color: slaColor, fontWeight: 600 }}>{ap.elapsedHours}h / {ap.slaHours}h</span>
                      </div>
                      <ProgressBar value={slaUsed} color={slaColor} size="sm" />
                    </div>
                    {ap.status === 'pending' && (
                      <div className="flex gap-3">
                        <Button variant="accent" icon={<CheckCircle2 size={14} />} onClick={() => setShowApproveModal(ap)}>Aprobar</Button>
                        <Button variant="danger" icon={<AlertCircle size={14} />}>Rechazar</Button>
                        <Button variant="ghost">Escalar</Button>
                        <Button variant="ghost">Ver cotización</Button>
                      </div>
                    )}
                    {ap.status === 'approved' && (
                      <div className="flex items-center gap-2" style={{ color: 'var(--color-success)' }}>
                        <CheckCircle2 size={16} />
                        <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>Aprobada</span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </Tabs>

      {/* Quote Detail Modal */}
      <Modal open={!!selectedQuote} onClose={() => setSelectedQuote(null)} title={`Cotización ${selectedQuote?.quoteNumber || ''}`} size="xl"
        footer={
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setSelectedQuote(null)}>Cerrar</Button>
            <Button variant="secondary" icon={<Copy size={14} />}>Clonar</Button>
            <Button variant="secondary" icon={<Download size={14} />}>PDF</Button>
            {selectedQuote?.status === 'approved' && <Button variant="accent" icon={<Send size={14} />}>Enviar a Cliente</Button>}
            {selectedQuote?.status === 'draft' && <Button variant="primary">Solicitar Aprobación</Button>}
          </div>
        }
      >
        {selectedQuote && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
              {[
                { label: 'Cliente', value: selectedQuote.accountName },
                { label: 'Contacto', value: selectedQuote.contactName || '—' },
                { label: 'Estado', value: <StatusBadge status={selectedQuote.status} /> },
                { label: 'Válida hasta', value: formatDate(selectedQuote.validUntil) },
                { label: 'Creada', value: formatDate(selectedQuote.createdAt) },
                { label: 'Ejecutivo', value: selectedQuote.ownerName },
              ].map((f, i) => (
                <div key={i} style={{ padding: 'var(--space-3)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 2 }}>{f.label}</div>
                  <div style={{ fontWeight: 600 }}>{f.value}</div>
                </div>
              ))}
            </div>

            <div>
              <div style={{ fontWeight: 600, marginBottom: 'var(--space-3)' }}>Líneas de la Cotización</div>
              <div className="table-wrapper">
                <table className="table">
                  <thead><tr><th>Producto</th><th>SKU</th><th style={{ textAlign: 'right' }}>Cant.</th><th style={{ textAlign: 'right' }}>Precio Unit.</th><th style={{ textAlign: 'right' }}>Desc.</th><th style={{ textAlign: 'right' }}>Total</th></tr></thead>
                  <tbody>
                    {selectedQuote.lineItems.map(li => (
                      <tr key={li.id}>
                        <td style={{ fontWeight: 600 }}>{li.productName}</td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{li.sku}</td>
                        <td style={{ textAlign: 'right' }}>{li.quantity}</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(li.unitPrice)}</td>
                        <td style={{ textAlign: 'right', color: 'var(--color-success)' }}>{li.discount > 0 ? `${li.discount}%` : '—'}</td>
                        <td style={{ textAlign: 'right', fontWeight: 700 }}>{formatCurrency(li.lineTotal)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <div style={{ minWidth: 280, padding: 'var(--space-4)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border-default)' }}>
                {[
                  { label: 'Subtotal', value: formatCurrency(selectedQuote.subtotal) },
                  { label: 'Descuentos', value: `- ${formatCurrency(selectedQuote.discountAmount)}`, color: 'var(--color-success)' },
                  { label: 'IVA 16%', value: formatCurrency(selectedQuote.taxAmount), muted: true },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between" style={{ padding: 'var(--space-1) 0', fontSize: 'var(--text-sm)', color: row.color || (row.muted ? 'var(--color-text-muted)' : 'var(--color-text-primary)') }}>
                    <span>{row.label}</span><span>{row.value}</span>
                  </div>
                ))}
                <div className="flex justify-between" style={{ fontWeight: 800, fontSize: 'var(--text-xl)', color: 'var(--color-accent)', borderTop: '2px solid var(--color-border-default)', paddingTop: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
                  <span>TOTAL</span><span>{formatCurrency(selectedQuote.total)}</span>
                </div>
              </div>
            </div>

            {selectedQuote.notes && (
              <div style={{ padding: 'var(--space-3)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 4 }}>Notas</div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{selectedQuote.notes}</p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Approve Modal */}
      <Modal open={!!showApproveModal} onClose={() => setShowApproveModal(null)} title="Aprobar Cotización" size="sm"
        footer={
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setShowApproveModal(null)}>Cancelar</Button>
            <Button variant="accent" icon={<CheckCircle2 size={14} />} onClick={() => setShowApproveModal(null)}>Confirmar Aprobación</Button>
          </div>
        }
      >
        {showApproveModal && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ padding: 'var(--space-3)', background: 'var(--color-success-muted)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(34,197,94,0.2)' }}>
              <div style={{ fontWeight: 600 }}>{showApproveModal.quoteId} — {showApproveModal.customer}</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>Descuento: {showApproveModal.discount}% · Total: {formatCurrency(showApproveModal.amount)}</div>
            </div>
            <FormField label="Comentario de aprobación">
              <textarea className="input" rows={3} placeholder="Justificación o condiciones de aprobación..." value={approvalComment} onChange={e => setApprovalComment(e.target.value)} />
            </FormField>
          </div>
        )}
      </Modal>
    </div>
  )
}
