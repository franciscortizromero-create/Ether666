// ============================================================
//  ETHER666 ENTERPRISE — AI & Analytics Module
// ============================================================
import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Sparkles,
  Send,
  Bot,
  User,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Zap,
  Play,
  Pause,
  Plus,
  Download,
  FileText,
  BarChart2,
  PieChart,
  Activity,
  RefreshCw,
  X,
  ChevronRight,
  Lightbulb,
  Target,
  Package,
  DollarSign,
  Users,
  Clock,
  Shield,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart as RechartsPie,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

// ── Types ────────────────────────────────────────────────────
interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
  tableData?: { headers: string[]; rows: string[][] };
  bullets?: string[];
}

interface AIInsightCard {
  id: string;
  title: string;
  description: string;
  category: 'risk' | 'opportunity' | 'forecast' | 'alert' | 'efficiency';
  confidence: number;
  action: string;
  icon: React.ReactNode;
  color: string;
  impact: string;
}

interface Automation {
  id: string;
  name: string;
  description: string;
  trigger: string;
  lastRun: string;
  runsPerWeek: number;
  active: boolean;
  category: string;
}

// ── Mock Data ────────────────────────────────────────────────
const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    role: 'ai',
    content: 'Hola Alejandro, soy tu asistente de IA de Ether666. Tengo acceso en tiempo real a todos tus módulos: CRM, Ventas, Finanzas, Inventario y más. ¿En qué puedo ayudarte hoy?',
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    id: '2',
    role: 'user',
    content: '¿Cuál es mi pipeline actual?',
    timestamp: new Date(Date.now() - 1000 * 60 * 14),
  },
  {
    id: '3',
    role: 'ai',
    content: 'Aquí está el resumen de tu pipeline de ventas actualizado a hoy:',
    timestamp: new Date(Date.now() - 1000 * 60 * 14),
    tableData: {
      headers: ['Etapa', 'Deals', 'Valor MXN', 'Prob. Cierre'],
      rows: [
        ['Prospección', '12', '$1,200,000', '15%'],
        ['Calificación', '8', '$980,000', '30%'],
        ['Propuesta', '6', '$2,100,000', '55%'],
        ['Negociación', '4', '$1,650,000', '75%'],
        ['Cierre', '2', '$840,000', '90%'],
      ],
    },
    bullets: [
      'Pipeline total: $6,770,000 MXN en 32 oportunidades activas',
      '3 deals en riesgo de vencimiento esta semana',
      'Tasa de conversión actual: 22% (industria: 18%)',
    ],
  },
  {
    id: '4',
    role: 'user',
    content: 'Muestra el top 5 clientes',
    timestamp: new Date(Date.now() - 1000 * 60 * 10),
  },
  {
    id: '5',
    role: 'ai',
    content: 'Tus 5 clientes con mayor valor generado en los últimos 12 meses:',
    timestamp: new Date(Date.now() - 1000 * 60 * 10),
    tableData: {
      headers: ['Cliente', 'Facturado MXN', 'Contratos', 'NPS', 'Estado'],
      rows: [
        ['Tecnogroup S.A.', '$3,200,000', '4', '92', 'Activo'],
        ['Grupo Bimex', '$2,850,000', '3', '88', 'Activo'],
        ['Innova Corp', '$1,940,000', '2', '76', 'En riesgo'],
        ['Soluciones MX', '$1,620,000', '3', '91', 'Activo'],
        ['Digital Factory', '$1,380,000', '2', '84', 'Activo'],
      ],
    },
    bullets: [
      'Innova Corp muestra señales de churn: 45% menos actividad vs. mes anterior',
      'Tecnogroup tiene potencial de upsell evaluado en $800K',
    ],
  },
  {
    id: '6',
    role: 'user',
    content: '¿Qué oportunidades están en riesgo?',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
  },
  {
    id: '7',
    role: 'ai',
    content: 'Identifiqué 4 oportunidades en riesgo basándome en inactividad, fecha de cierre y señales de competencia:',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    bullets: [
      '🔴 Innova Corp — $420,000 — Sin contacto en 18 días. Fecha cierre: 20 mayo.',
      '🟡 Mex Logistics — $310,000 — Competidor Oracle presentó propuesta el lunes.',
      '🟡 RetailPro — $280,000 — Decisor de compra cambió de puesto hace 2 semanas.',
      '🟡 StartupXYZ — $95,000 — Presupuesto en revisión por corte fiscal.',
    ],
  },
];

const AI_INSIGHTS: AIInsightCard[] = [
  {
    id: '1',
    title: 'Riesgo de Churn Detectado',
    description: '3 clientes muestran reducción de actividad mayor al 40% en los últimos 30 días. Innova Corp, RetailMax y SaasPro están en zona de riesgo crítico.',
    category: 'risk',
    confidence: 87,
    action: 'Ver clientes en riesgo',
    icon: <AlertTriangle size={18} />,
    color: 'var(--color-error)',
    impact: 'Riesgo de perder $1.2M MXN en ARR',
  },
  {
    id: '2',
    title: 'Oportunidad de Upsell',
    description: 'Tecnogroup S.A. lleva 8 meses en plan Pro y su uso ha llegado al 92% del límite. Es el momento ideal para ofrecer el plan Enterprise.',
    category: 'opportunity',
    confidence: 91,
    action: 'Generar propuesta',
    icon: <TrendingUp size={18} />,
    color: 'var(--color-success)',
    impact: 'Potencial: +$800,000 MXN',
  },
  {
    id: '3',
    title: 'Forecast del Mes',
    description: 'Con base en el pipeline actual y la tasa de conversión histórica, el modelo proyecta cerrar entre $2.1M y $2.5M MXN este mes de mayo.',
    category: 'forecast',
    confidence: 78,
    action: 'Ver detalles de forecast',
    icon: <Target size={18} />,
    color: 'var(--color-primary)',
    impact: 'Cierre esperado: $2.3M MXN',
  },
  {
    id: '4',
    title: 'Alerta de Inventario Crítico',
    description: '5 SKUs están por debajo del punto de reorden mínimo. SKU-4421, SKU-2209, SKU-0817, SKU-1104 y SKU-3340 necesitan acción inmediata.',
    category: 'alert',
    confidence: 99,
    action: 'Ver inventario',
    icon: <Package size={18} />,
    color: 'var(--color-warning)',
    impact: 'Riesgo de quiebre de stock en 3 días',
  },
  {
    id: '5',
    title: 'Optimización de Asignación',
    description: 'El rep. Mario García tiene 3 leads sin atender de alta prioridad. Reasignar a Ana Torres podría aumentar la tasa de conversión en un 15%.',
    category: 'efficiency',
    confidence: 73,
    action: 'Reasignar leads',
    icon: <Users size={18} />,
    color: 'var(--color-accent)',
    impact: 'Mejora estimada: +15% conversión',
  },
  {
    id: '6',
    title: 'Anomalía en Facturación',
    description: 'Se detectaron 2 facturas con patrones inusuales: montos fraccionados que podrían indicar un error de captura. FV-2024-0891 y FV-2024-0892.',
    category: 'risk',
    confidence: 82,
    action: 'Revisar facturas',
    icon: <Shield size={18} />,
    color: 'var(--color-error)',
    impact: 'Posible discrepancia: $47,500 MXN',
  },
  {
    id: '7',
    title: 'Campaña de Alto Rendimiento',
    description: 'La campaña "Enterprise Q2 2024" tiene un ROI del 340% después de 3 semanas. Se recomienda aumentar el presupuesto asignado.',
    category: 'opportunity',
    confidence: 88,
    action: 'Escalar campaña',
    icon: <Zap size={18} />,
    color: 'var(--color-success)',
    impact: 'ROI actual: 340%',
  },
  {
    id: '8',
    title: 'Vencimiento de Cartera',
    description: '$890,000 MXN en cuentas por cobrar vencen en los próximos 7 días. 8 clientes requieren seguimiento prioritario antes del corte de mes.',
    category: 'alert',
    confidence: 100,
    action: 'Ver cartera',
    icon: <DollarSign size={18} />,
    color: 'var(--color-warning)',
    impact: '$890K MXN en riesgo de vencimiento',
  },
];

const AUTOMATIONS: Automation[] = [
  {
    id: '1',
    name: 'Auto-asignación de leads por región',
    description: 'Distribuye nuevos leads automáticamente al representante de ventas de la región correspondiente según el código postal.',
    trigger: 'Nuevo lead creado',
    lastRun: 'Hace 12 min',
    runsPerWeek: 47,
    active: true,
    category: 'CRM',
  },
  {
    id: '2',
    name: 'Scoring automático de oportunidades',
    description: 'Evalúa y califica cada oportunidad usando 18 señales: actividad, tamaño, industria, historial y comportamiento del contacto.',
    trigger: 'Oportunidad actualizada',
    lastRun: 'Hace 3 min',
    runsPerWeek: 183,
    active: true,
    category: 'Ventas',
  },
  {
    id: '3',
    name: 'Recordatorios de seguimiento (CRM)',
    description: 'Envía recordatorio al rep. de ventas si una oportunidad lleva más de 7 días sin actividad registrada.',
    trigger: 'Inactividad > 7 días',
    lastRun: 'Hace 2 horas',
    runsPerWeek: 28,
    active: true,
    category: 'CRM',
  },
  {
    id: '4',
    name: 'Alerta de stock mínimo',
    description: 'Notifica al equipo de compras cuando un SKU cae por debajo del punto de reorden y genera una orden de compra sugerida.',
    trigger: 'Stock < punto de reorden',
    lastRun: 'Hace 45 min',
    runsPerWeek: 12,
    active: true,
    category: 'Inventario',
  },
  {
    id: '5',
    name: 'Reporte ejecutivo semanal',
    description: 'Genera y envía automáticamente el reporte ejecutivo consolidado todos los lunes a las 7:00 AM al CEO y directores.',
    trigger: 'Lunes 07:00 AM',
    lastRun: 'Hace 2 días',
    runsPerWeek: 1,
    active: true,
    category: 'Reportes',
  },
  {
    id: '6',
    name: 'Detección de anomalías en facturación',
    description: 'Analiza patrones en facturas emitidas y detecta inconsistencias usando modelos de ML entrenados con datos históricos.',
    trigger: 'Factura creada/modificada',
    lastRun: 'Hace 1 hora',
    runsPerWeek: 94,
    active: false,
    category: 'Finanzas',
  },
  {
    id: '7',
    name: 'Enriquecimiento de datos de contactos',
    description: 'Busca y actualiza automáticamente información pública de contactos: LinkedIn, empresa, cargo y teléfono.',
    trigger: 'Contacto creado',
    lastRun: 'Hace 20 min',
    runsPerWeek: 35,
    active: true,
    category: 'CRM',
  },
];

const REPORTS = [
  { id: '1', name: 'Reporte ejecutivo mensual', description: 'KPIs, revenue, pipeline y métricas clave del mes', icon: <FileText size={18} />, pages: 12, lastGenerated: 'May 10, 2024' },
  { id: '2', name: 'Análisis de pipeline', description: 'Estado detallado por etapa, rep. y región', icon: <BarChart2 size={18} />, pages: 8, lastGenerated: 'May 13, 2024' },
  { id: '3', name: 'Performance de campañas', description: 'ROI, CTR, conversiones y costo por lead', icon: <Activity size={18} />, pages: 6, lastGenerated: 'May 12, 2024' },
  { id: '4', name: 'Estado de cartera (AR)', description: 'Vencimientos, cobros pendientes y aging report', icon: <DollarSign size={18} />, pages: 5, lastGenerated: 'May 14, 2024' },
  { id: '5', name: 'Reporte de RRHH', description: 'Headcount, asistencia, performance y nómina', icon: <Users size={18} />, pages: 9, lastGenerated: 'May 8, 2024' },
];

// ── Chart data ───────────────────────────────────────────────
const revenueData = [
  { month: 'Ene', real: 1800, forecast: 1700 },
  { month: 'Feb', real: 2100, forecast: 2000 },
  { month: 'Mar', real: 1950, forecast: 2100 },
  { month: 'Abr', real: 2400, forecast: 2200 },
  { month: 'May', real: 2300, forecast: 2500 },
  { month: 'Jun', real: null, forecast: 2700 },
  { month: 'Jul', real: null, forecast: 2900 },
];

const conversionData = [
  { stage: 'Prosp.', value: 100 },
  { stage: 'Calif.', value: 68 },
  { stage: 'Prop.', value: 42 },
  { stage: 'Neg.', value: 28 },
  { stage: 'Cierre', value: 22 },
];

const categoryData = [
  { name: 'Software', value: 38, color: '#6C63FF' },
  { name: 'Servicios', value: 27, color: '#00D4AA' },
  { name: 'Hardware', value: 18, color: '#F59E0B' },
  { name: 'Consultoría', value: 17, color: '#A855F7' },
];

const performanceData = [
  { rep: 'Ana T.', actual: 92, meta: 100 },
  { rep: 'Mario G.', actual: 67, meta: 100 },
  { rep: 'Luis R.', actual: 115, meta: 100 },
  { rep: 'Diana P.', actual: 88, meta: 100 },
  { rep: 'Carlos M.', actual: 74, meta: 100 },
];

// ── AI keyword-based response simulation ─────────────────────
function generateAIResponse(input: string): Partial<ChatMessage> {
  const q = input.toLowerCase();

  if (q.includes('pipeline') || q.includes('oportunidad')) {
    return {
      content: 'Tu pipeline actual tiene 32 oportunidades activas por un valor total de $6.77M MXN. La etapa con mayor valor es Propuesta con $2.1M. Te recomiendo priorizar las 4 oportunidades que vencen esta semana.',
      tableData: {
        headers: ['Etapa', 'Deals', 'Valor MXN'],
        rows: [
          ['Prospección', '12', '$1,200,000'],
          ['Calificación', '8', '$980,000'],
          ['Propuesta', '6', '$2,100,000'],
          ['Negociación', '4', '$1,650,000'],
          ['Cierre', '2', '$840,000'],
        ],
      },
    };
  }

  if (q.includes('cliente') || q.includes('top') || q.includes('cuentas')) {
    return {
      content: 'Aquí están tus clientes más valiosos este trimestre:',
      tableData: {
        headers: ['Cliente', 'Facturado MXN', 'Estado'],
        rows: [
          ['Tecnogroup S.A.', '$3,200,000', 'Activo'],
          ['Grupo Bimex', '$2,850,000', 'Activo'],
          ['Innova Corp', '$1,940,000', 'En riesgo'],
          ['Soluciones MX', '$1,620,000', 'Activo'],
          ['Digital Factory', '$1,380,000', 'Activo'],
        ],
      },
    };
  }

  if (q.includes('riesgo') || q.includes('churn') || q.includes('perder')) {
    return {
      content: 'Detecté señales de riesgo en los siguientes clientes y oportunidades:',
      bullets: [
        '🔴 Innova Corp — NPS bajó de 76 a 58 en 30 días. Sin reunión en 3 semanas.',
        '🔴 RetailMax — Cancelaron la renovación automática sin notificación.',
        '🟡 SaasPro — Uso del producto cayó 45% vs. mes anterior.',
        '🟡 Mex Logistics — Competidor Oracle presentó propuesta esta semana.',
        'Recomiendo agendar llamadas de rescate esta semana para los casos críticos.',
      ],
    };
  }

  if (q.includes('reporte') || q.includes('informe') || q.includes('analiz')) {
    return {
      content: 'Generando análisis de ventas para mayo 2024...',
      bullets: [
        'Revenue MTD: $1,840,000 MXN (73% de la cuota mensual)',
        'Deals cerrados: 8 ganados, 2 perdidos',
        'Tasa de conversión: 22% (vs 18% promedio histórico)',
        'Deal más grande: Tecnogroup Enterprise — $640,000 MXN',
        'Ciclo promedio de ventas: 34 días (mejor que los 41 días de abril)',
        'El reporte completo está listo para exportar.',
      ],
    };
  }

  if (q.includes('forecast') || q.includes('pronóstico') || q.includes('predicci')) {
    return {
      content: 'Basándome en el pipeline actual, conversiones históricas y tendencias del mercado, mi forecast para los próximos 3 meses es:',
      tableData: {
        headers: ['Mes', 'Forecast MXN', 'Probabilidad', 'Rango'],
        rows: [
          ['Mayo 2024', '$2,300,000', '78%', '$2.1M – $2.5M'],
          ['Junio 2024', '$2,700,000', '65%', '$2.4M – $3.0M'],
          ['Julio 2024', '$2,950,000', '52%', '$2.5M – $3.4M'],
        ],
      },
    };
  }

  if (q.includes('inventario') || q.includes('stock') || q.includes('sku')) {
    return {
      content: 'Estado crítico de inventario detectado:',
      bullets: [
        '🔴 SKU-4421 (Cable HDMI 4K): 12 unidades (mínimo: 50)',
        '🔴 SKU-2209 (Router WiFi 6): 3 unidades (mínimo: 20)',
        '🟡 SKU-0817 (Teclado inalámbrico): 18 unidades (mínimo: 30)',
        '🟡 SKU-1104 (Monitor 27"): 5 unidades (mínimo: 15)',
        '🟡 SKU-3340 (Webcam HD): 8 unidades (mínimo: 25)',
        'Se generaron órdenes de compra sugeridas para revisión.',
      ],
    };
  }

  if (q.includes('factura') || q.includes('cobrar') || q.includes('cartera')) {
    return {
      content: 'Estado de tu cartera de cuentas por cobrar:',
      tableData: {
        headers: ['Vencimiento', 'Monto MXN', 'Facturas', 'Acción'],
        rows: [
          ['Vencidas hoy', '$124,500', '3', 'Urgente'],
          ['Próximos 7 días', '$765,300', '8', 'Seguimiento'],
          ['8-30 días', '$1,240,000', '14', 'Monitorear'],
          ['30+ días', '$890,000', '11', 'Normal'],
        ],
      },
    };
  }

  // Default response
  return {
    content: `Entendido. Procesando tu consulta: "${input}". Basándome en los datos actuales de Ether666, puedo ayudarte con análisis de pipeline, estado de clientes, forecasting de ventas, inventario, cartera de cobros y mucho más. ¿Puedes ser más específico sobre qué información necesitas?`,
    bullets: [
      'Prueba: "¿Cuál es mi pipeline?" para ver tus oportunidades',
      'Prueba: "Genera reporte de ventas" para obtener métricas',
      'Prueba: "¿Qué oportunidades están en riesgo?" para alertas',
    ],
  };
}

// ── Sub-components ───────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-center gap-3" style={{ padding: 'var(--space-3) 0' }}>
      <div style={{
        width: 32, height: 32, borderRadius: 'var(--radius-full)',
        background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <Bot size={14} color="#fff" />
      </div>
      <div style={{
        background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-subtle)',
        borderRadius: '0 var(--radius-lg) var(--radius-lg) var(--radius-lg)',
        padding: 'var(--space-3) var(--space-4)',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        {[0, 1, 2].map((i) => (
          <span key={i} style={{
            width: 7, height: 7, borderRadius: '50%',
            background: 'var(--color-primary)',
            display: 'inline-block',
            animation: `typingDot 1.2s ${i * 0.2}s infinite ease-in-out`,
          }} />
        ))}
      </div>
      <style>{`
        @keyframes typingDot {
          0%, 80%, 100% { opacity: 0.3; transform: translateY(0); }
          40% { opacity: 1; transform: translateY(-4px); }
        }
      `}</style>
    </div>
  );
}

function MessageBubble({ msg }: { msg: ChatMessage }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'items-start'} gap-3`}
      style={{ marginBottom: 'var(--space-4)' }}>
      {!isUser && (
        <div style={{
          width: 32, height: 32, borderRadius: 'var(--radius-full)', flexShrink: 0,
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
          display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 2,
        }}>
          <Bot size={14} color="#fff" />
        </div>
      )}
      <div style={{ maxWidth: '75%', minWidth: 0 }}>
        <div style={{
          background: isUser ? 'var(--color-primary)' : 'var(--color-bg-elevated)',
          border: `1px solid ${isUser ? 'var(--color-primary)' : 'var(--color-border-subtle)'}`,
          borderRadius: isUser
            ? 'var(--radius-lg) var(--radius-lg) 0 var(--radius-lg)'
            : '0 var(--radius-lg) var(--radius-lg) var(--radius-lg)',
          padding: 'var(--space-3) var(--space-4)',
          color: isUser ? '#fff' : 'var(--color-text-primary)',
          fontSize: 'var(--text-base)',
          lineHeight: 'var(--leading-relaxed)',
        }}>
          {msg.content}
        </div>

        {msg.tableData && (
          <div style={{ marginTop: 'var(--space-2)', overflowX: 'auto' }}>
            <table className="table" style={{ fontSize: 'var(--text-sm)' }}>
              <thead>
                <tr>
                  {msg.tableData.headers.map((h) => (
                    <th key={h} style={{
                      padding: '6px 10px', background: 'var(--color-bg-overlay)',
                      color: 'var(--color-text-secondary)', fontWeight: 600,
                      borderBottom: '1px solid var(--color-border-subtle)', textAlign: 'left',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {msg.tableData.rows.map((row, ri) => (
                  <tr key={ri} style={{ borderBottom: '1px solid var(--color-border-subtle)' }}>
                    {row.map((cell, ci) => (
                      <td key={ci} style={{
                        padding: '6px 10px', color: 'var(--color-text-primary)',
                        background: ri % 2 === 0 ? 'var(--color-bg-elevated)' : 'var(--color-bg-surface)',
                      }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {msg.bullets && (
          <div style={{
            marginTop: 'var(--space-2)',
            background: 'var(--color-bg-elevated)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--space-3) var(--space-4)',
          }}>
            {msg.bullets.map((b, i) => (
              <div key={i} style={{
                fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)',
                marginBottom: i < msg.bullets!.length - 1 ? 'var(--space-2)' : 0,
                lineHeight: 'var(--leading-relaxed)',
              }}>{b}</div>
            ))}
          </div>
        )}

        <div style={{
          fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)',
          marginTop: 'var(--space-1)', textAlign: isUser ? 'right' : 'left',
        }}>
          {msg.timestamp.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
      {isUser && (
        <div style={{
          width: 32, height: 32, borderRadius: 'var(--radius-full)', flexShrink: 0,
          background: 'var(--color-bg-overlay)',
          border: '1px solid var(--color-border-default)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 2,
        }}>
          <User size={14} color="var(--color-text-secondary)" />
        </div>
      )}
    </div>
  );
}

// ── Tab 1: Chat ───────────────────────────────────────────────
const SUGGESTIONS = [
  '¿Cuál es mi pipeline actual?',
  'Muestra el top 5 clientes',
  '¿Qué oportunidades están en riesgo?',
  'Genera reporte de ventas',
  'Analiza mi forecast',
];

function ChatTab() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = useCallback((text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const resp = generateAIResponse(text);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: '',
        timestamp: new Date(),
        ...resp,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1400 + Math.random() * 600);
  }, []);

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 200px)', minHeight: 500 }}>
      {/* Chat header */}
      <div className="flex items-center gap-3" style={{
        padding: 'var(--space-4) var(--space-6)',
        borderBottom: '1px solid var(--color-border-subtle)',
        background: 'var(--color-bg-surface)',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 'var(--radius-full)',
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-glow-primary)',
        }}>
          <Sparkles size={18} color="#fff" />
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>Ether AI</div>
          <div className="flex items-center gap-2">
            <span style={{ width: 7, height: 7, background: 'var(--color-success)', borderRadius: '50%', display: 'inline-block' }} />
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>En línea · Acceso a todos los módulos</span>
          </div>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto" style={{
        padding: 'var(--space-6)',
        background: 'var(--color-bg-base)',
      }}>
        {messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)}
        {isTyping && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      <div className="flex flex-wrap gap-2" style={{
        padding: 'var(--space-3) var(--space-6)',
        borderTop: '1px solid var(--color-border-subtle)',
        background: 'var(--color-bg-surface)',
      }}>
        {SUGGESTIONS.map((s) => (
          <button key={s} className="btn btn-secondary btn-sm"
            style={{ fontSize: 'var(--text-xs)' }}
            onClick={() => sendMessage(s)}>
            {s}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="flex items-center gap-3" style={{
        padding: 'var(--space-4) var(--space-6)',
        borderTop: '1px solid var(--color-border-subtle)',
        background: 'var(--color-bg-surface)',
      }}>
        <input
          className="input flex-1"
          placeholder="Escribe tu pregunta aquí... (ej. ¿Cuál es mi tasa de conversión?)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
          disabled={isTyping}
        />
        <button
          className="btn btn-primary"
          style={{ flexShrink: 0 }}
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || isTyping}
        >
          <Send size={16} />
          Enviar
        </button>
      </div>
    </div>
  );
}

// ── Tab 2: Insights ───────────────────────────────────────────
const PREDICTIONS = [
  { label: 'Probabilidad de cerrar Tecnogroup Enterprise', value: 91, color: 'var(--color-success)' },
  { label: 'Riesgo de churn en Innova Corp (30 días)', value: 73, color: 'var(--color-error)' },
  { label: 'Upsell Grupo Bimex → Enterprise', value: 68, color: 'var(--color-primary)' },
  { label: 'Cierre del mes vs cuota ($2.5M)', value: 82, color: 'var(--color-accent)' },
  { label: 'Campaña Q2 alcanzará meta de leads', value: 88, color: 'var(--color-success)' },
];

const categoryColors: Record<AIInsightCard['category'], string> = {
  risk: 'var(--color-error)',
  opportunity: 'var(--color-success)',
  forecast: 'var(--color-primary)',
  alert: 'var(--color-warning)',
  efficiency: 'var(--color-accent)',
};

const categoryLabels: Record<AIInsightCard['category'], string> = {
  risk: 'Riesgo',
  opportunity: 'Oportunidad',
  forecast: 'Forecast',
  alert: 'Alerta',
  efficiency: 'Eficiencia',
};

function InsightsTab() {
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());
  const visible = AI_INSIGHTS.filter((i) => !dismissedIds.has(i.id));

  return (
    <div style={{ padding: 'var(--space-6)' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-6)' }}>
        <div>
          <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>Insights generados por IA</h3>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 2 }}>
            Actualizado hace 4 minutos · {visible.length} insights activos
          </p>
        </div>
        <button className="btn btn-secondary btn-sm" style={{ gap: 6 }}>
          <RefreshCw size={14} />
          Actualizar
        </button>
      </div>

      {/* Insight cards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        {visible.map((insight) => (
          <div key={insight.id} className="card" style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Category stripe */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: 3,
              background: categoryColors[insight.category],
            }} />
            <div className="card-body" style={{ paddingTop: 'var(--space-5)' }}>
              <div className="flex items-start justify-between gap-3" style={{ marginBottom: 'var(--space-3)' }}>
                <div className="flex items-center gap-3">
                  <div style={{
                    width: 38, height: 38, borderRadius: 'var(--radius-md)',
                    background: `${categoryColors[insight.category]}20`,
                    border: `1px solid ${categoryColors[insight.category]}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: categoryColors[insight.category], flexShrink: 0,
                  }}>
                    {insight.icon}
                  </div>
                  <div>
                    <span className="badge" style={{
                      background: `${categoryColors[insight.category]}20`,
                      color: categoryColors[insight.category],
                      marginBottom: 4,
                    }}>
                      {categoryLabels[insight.category]}
                    </span>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-base)', lineHeight: 1.3 }}>
                      {insight.title}
                    </div>
                  </div>
                </div>
                <button
                  className="btn btn-ghost btn-icon btn-icon-sm"
                  style={{ flexShrink: 0 }}
                  onClick={() => setDismissedIds((s) => new Set([...s, insight.id]))}>
                  <X size={14} />
                </button>
              </div>

              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 'var(--leading-relaxed)' }}>
                {insight.description}
              </p>

              <div style={{ marginBottom: 'var(--space-4)' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: 4 }}>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                    Confianza del modelo
                  </span>
                  <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: categoryColors[insight.category] }}>
                    {insight.confidence}%
                  </span>
                </div>
                <div style={{ height: 6, background: 'var(--color-bg-overlay)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${insight.confidence}%`,
                    background: categoryColors[insight.category],
                    borderRadius: 'var(--radius-full)',
                    transition: 'width 0.8s ease',
                  }} />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                  {insight.impact}
                </span>
                <button className="btn btn-sm" style={{
                  background: `${categoryColors[insight.category]}15`,
                  color: categoryColors[insight.category],
                  border: `1px solid ${categoryColors[insight.category]}30`,
                  fontSize: 'var(--text-xs)',
                }}>
                  {insight.action}
                  <ChevronRight size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Prediction probabilities */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center gap-2">
            <Target size={18} style={{ color: 'var(--color-primary)' }} />
            <h4>Predicciones de probabilidad</h4>
          </div>
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {PREDICTIONS.map((p) => (
              <div key={p.label}>
                <div className="flex items-center justify-between" style={{ marginBottom: 6 }}>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{p.label}</span>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: p.color }}>{p.value}%</span>
                </div>
                <div style={{ height: 8, background: 'var(--color-bg-overlay)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${p.value}%`,
                    background: p.color,
                    borderRadius: 'var(--radius-full)',
                    transition: 'width 1s ease',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Tab 3: Automations ────────────────────────────────────────
function AutomationsTab() {
  const [automations, setAutomations] = useState<Automation[]>(AUTOMATIONS);
  const [showModal, setShowModal] = useState(false);
  const [newAuto, setNewAuto] = useState({ name: '', description: '', trigger: '', category: 'CRM' });

  const toggleAutomation = (id: string) => {
    setAutomations((prev) => prev.map((a) => a.id === id ? { ...a, active: !a.active } : a));
  };

  const categoryColors: Record<string, string> = {
    CRM: 'var(--color-primary)',
    Ventas: 'var(--color-success)',
    Inventario: 'var(--color-warning)',
    Finanzas: 'var(--color-error)',
    Reportes: 'var(--color-accent)',
  };

  const active = automations.filter((a) => a.active).length;

  return (
    <div style={{ padding: 'var(--space-6)' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-6)' }}>
        <div>
          <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>Automatizaciones IA</h3>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 2 }}>
            {active} de {automations.length} automatizaciones activas
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} />
          Nueva automatización
        </button>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Activas', value: active, color: 'var(--color-success)' },
          { label: 'Pausadas', value: automations.length - active, color: 'var(--color-warning)' },
          { label: 'Ejecuciones hoy', value: '847', color: 'var(--color-primary)' },
          { label: 'Horas ahorradas/sem', value: '23h', color: 'var(--color-accent)' },
        ].map((s) => (
          <div key={s.label} className="card">
            <div className="card-body" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Automations list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {automations.map((auto) => (
          <div key={auto.id} className="card" style={{
            border: auto.active ? '1px solid var(--color-border-default)' : '1px solid var(--color-border-subtle)',
            opacity: auto.active ? 1 : 0.7,
          }}>
            <div className="card-body">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div style={{
                  width: 42, height: 42, borderRadius: 'var(--radius-md)', flexShrink: 0,
                  background: auto.active ? `${categoryColors[auto.category]}20` : 'var(--color-bg-overlay)',
                  border: `1px solid ${auto.active ? categoryColors[auto.category] + '30' : 'var(--color-border-subtle)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: auto.active ? categoryColors[auto.category] : 'var(--color-text-muted)',
                }}>
                  <Zap size={18} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3" style={{ marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>{auto.name}</span>
                    <span className="badge" style={{
                      background: `${categoryColors[auto.category]}20`,
                      color: categoryColors[auto.category],
                    }}>{auto.category}</span>
                    {auto.active
                      ? <span className="badge badge-success">Activa</span>
                      : <span className="badge badge-muted">Pausada</span>}
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-3)' }}>
                    {auto.description}
                  </p>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Zap size={12} style={{ color: 'var(--color-text-muted)' }} />
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                        Disparador: <strong style={{ color: 'var(--color-text-secondary)' }}>{auto.trigger}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={12} style={{ color: 'var(--color-text-muted)' }} />
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                        Última ejecución: <strong style={{ color: 'var(--color-text-secondary)' }}>{auto.lastRun}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity size={12} style={{ color: 'var(--color-text-muted)' }} />
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                        {auto.runsPerWeek} ejecuciones/sem
                      </span>
                    </div>
                  </div>
                </div>

                {/* Toggle */}
                <div className="flex items-center gap-3 flex-shrink-0">
                  <button
                    className="btn btn-ghost btn-icon"
                    style={{ color: auto.active ? 'var(--color-warning)' : 'var(--color-success)' }}
                    title={auto.active ? 'Pausar' : 'Activar'}
                    onClick={() => toggleAutomation(auto.id)}
                  >
                    {auto.active ? <Pause size={16} /> : <Play size={16} />}
                  </button>
                  {/* Toggle switch */}
                  <button
                    onClick={() => toggleAutomation(auto.id)}
                    style={{
                      width: 44, height: 24, borderRadius: 'var(--radius-full)',
                      background: auto.active ? 'var(--color-success)' : 'var(--color-bg-overlay)',
                      border: '1px solid',
                      borderColor: auto.active ? 'var(--color-success)' : 'var(--color-border-default)',
                      cursor: 'pointer', position: 'relative', transition: 'all var(--transition-fast)',
                      flexShrink: 0,
                    }}
                    aria-label={auto.active ? 'Desactivar' : 'Activar'}
                  >
                    <span style={{
                      position: 'absolute', top: 3,
                      left: auto.active ? 'calc(100% - 20px)' : 3,
                      width: 16, height: 16, borderRadius: '50%',
                      background: '#fff', transition: 'left var(--transition-fast)',
                    }} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create automation modal */}
      {showModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
          zIndex: 'var(--z-modal)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div className="card" style={{ width: 520, maxWidth: '95vw' }}>
            <div className="card-header">
              <h4>Nueva Automatización</h4>
              <button className="btn btn-ghost btn-icon btn-icon-sm" onClick={() => setShowModal(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div className="input-wrapper">
                <label className="input-label">Nombre</label>
                <input className="input" placeholder="Ej. Alerta de deals sin actividad" value={newAuto.name}
                  onChange={(e) => setNewAuto((p) => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="input-wrapper">
                <label className="input-label">Descripción</label>
                <textarea className="input" placeholder="¿Qué hace esta automatización?" value={newAuto.description}
                  onChange={(e) => setNewAuto((p) => ({ ...p, description: e.target.value }))} />
              </div>
              <div className="input-wrapper">
                <label className="input-label">Disparador</label>
                <select className="input" value={newAuto.trigger}
                  onChange={(e) => setNewAuto((p) => ({ ...p, trigger: e.target.value }))}>
                  <option value="">Seleccionar...</option>
                  <option>Nuevo registro creado</option>
                  <option>Registro actualizado</option>
                  <option>{'Inactividad > 7 días'}</option>
                  <option>Programado (diario)</option>
                  <option>Programado (semanal)</option>
                  <option>Umbral alcanzado</option>
                </select>
              </div>
              <div className="input-wrapper">
                <label className="input-label">Módulo</label>
                <select className="input" value={newAuto.category}
                  onChange={(e) => setNewAuto((p) => ({ ...p, category: e.target.value }))}>
                  {['CRM', 'Ventas', 'Inventario', 'Finanzas', 'Reportes'].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="card-footer flex justify-end gap-3">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={() => {
                if (newAuto.name && newAuto.trigger) {
                  setAutomations((prev) => [...prev, {
                    id: Date.now().toString(),
                    ...newAuto,
                    lastRun: 'Nunca',
                    runsPerWeek: 0,
                    active: true,
                  }]);
                  setNewAuto({ name: '', description: '', trigger: '', category: 'CRM' });
                  setShowModal(false);
                }
              }}>
                <Zap size={14} />
                Crear automatización
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Tab 4: Reports & Analytics ────────────────────────────────
function ReportsTab() {
  const [generating, setGenerating] = useState<string | null>(null);
  const [generated, setGenerated] = useState<Set<string>>(new Set());

  const handleGenerate = (id: string) => {
    setGenerating(id);
    setTimeout(() => {
      setGenerating(null);
      setGenerated((s) => new Set([...s, id]));
    }, 2000);
  };

  return (
    <div style={{ padding: 'var(--space-6)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
        {/* Reports list */}
        <div>
          <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-4)' }}>
            <FileText size={18} style={{ color: 'var(--color-primary)' }} />
            <h4>Reportes predefinidos</h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {REPORTS.map((r) => (
              <div key={r.id} className="card">
                <div className="card-body">
                  <div className="flex items-start gap-3">
                    <div style={{
                      width: 38, height: 38, borderRadius: 'var(--radius-md)', flexShrink: 0,
                      background: 'var(--color-primary-muted)', display: 'flex',
                      alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)',
                    }}>
                      {r.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>{r.name}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>
                        {r.description} · {r.pages} páginas
                      </div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>
                        Generado: {r.lastGenerated}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {generated.has(r.id) && (
                        <>
                          <button className="btn btn-sm btn-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                            <Download size={12} />
                            PDF
                          </button>
                          <button className="btn btn-sm btn-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                            <Download size={12} />
                            Excel
                          </button>
                        </>
                      )}
                      <button
                        className={`btn btn-sm ${generated.has(r.id) ? 'btn-accent' : 'btn-primary'}`}
                        style={{ fontSize: 'var(--text-xs)' }}
                        onClick={() => handleGenerate(r.id)}
                        disabled={generating === r.id}
                      >
                        {generating === r.id ? (
                          <><RefreshCw size={12} style={{ animation: 'spin 1s linear infinite' }} /> Generando...</>
                        ) : generated.has(r.id) ? (
                          <><CheckCircle size={12} /> Listo</>
                        ) : (
                          <><Sparkles size={12} /> Generar</>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart gallery */}
        <div>
          <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-4)' }}>
            <BarChart2 size={18} style={{ color: 'var(--color-primary)' }} />
            <h4>Analytics en tiempo real</h4>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {/* Revenue vs Forecast */}
            <div className="card">
              <div className="card-header" style={{ padding: 'var(--space-3) var(--space-4)' }}>
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Revenue vs Forecast (MXN K)</span>
                <span className="badge badge-accent">Live</span>
              </div>
              <div style={{ height: 180, padding: 'var(--space-3)' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorReal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00D4AA" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#00D4AA" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" tick={{ fill: '#9BA3C4', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#9BA3C4', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#1A1D2E', border: '1px solid #272B44', borderRadius: 8 }} />
                    <Area type="monotone" dataKey="real" stroke="#6C63FF" fill="url(#colorReal)" strokeWidth={2} name="Real" connectNulls={false} />
                    <Area type="monotone" dataKey="forecast" stroke="#00D4AA" fill="url(#colorForecast)" strokeWidth={2} strokeDasharray="4 4" name="Forecast" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Conversion funnel + Category mix */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div className="card">
                <div className="card-header" style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Embudo de conversión</span>
                </div>
                <div style={{ height: 160, padding: 'var(--space-3)' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={conversionData} layout="vertical">
                      <XAxis type="number" tick={{ fill: '#9BA3C4', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <YAxis dataKey="stage" type="category" tick={{ fill: '#9BA3C4', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: '#1A1D2E', border: '1px solid #272B44', borderRadius: 8 }} />
                      <Bar dataKey="value" fill="#6C63FF" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="card">
                <div className="card-header" style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Mix por categoría</span>
                </div>
                <div style={{ height: 160, padding: 'var(--space-3)', display: 'flex', alignItems: 'center' }}>
                  <ResponsiveContainer width="50%" height="100%">
                    <RechartsPie>
                      <Pie data={categoryData} cx="50%" cy="50%" innerRadius={30} outerRadius={55}
                        dataKey="value" paddingAngle={3}>
                        {categoryData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ background: '#1A1D2E', border: '1px solid #272B44', borderRadius: 8 }} />
                    </RechartsPie>
                  </ResponsiveContainer>
                  <div style={{ flex: 1, paddingLeft: 8 }}>
                    {categoryData.map((d) => (
                      <div key={d.name} className="flex items-center gap-2" style={{ marginBottom: 4 }}>
                        <span style={{ width: 8, height: 8, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>{d.name}</span>
                        <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, marginLeft: 'auto' }}>{d.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Rep performance */}
            <div className="card">
              <div className="card-header" style={{ padding: 'var(--space-3) var(--space-4)' }}>
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Performance por representante (%)</span>
              </div>
              <div style={{ height: 160, padding: 'var(--space-3)' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="rep" tick={{ fill: '#9BA3C4', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#9BA3C4', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#1A1D2E', border: '1px solid #272B44', borderRadius: 8 }} />
                    <Bar dataKey="meta" fill="rgba(255,255,255,0.08)" radius={[4, 4, 0, 0]} name="Meta" />
                    <Bar dataKey="actual" radius={[4, 4, 0, 0]} name="Actual">
                      {performanceData.map((e, i) => (
                        <Cell key={i} fill={e.actual >= 100 ? '#22C55E' : e.actual >= 80 ? '#6C63FF' : '#F59E0B'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

// ── Main AIModule ─────────────────────────────────────────────
const TABS = [
  { id: 'chat', label: 'Asistente IA', icon: <Bot size={15} /> },
  { id: 'insights', label: 'Insights & Predicciones', icon: <Lightbulb size={15} /> },
  { id: 'automations', label: 'Automatizaciones', icon: <Zap size={15} /> },
  { id: 'reports', label: 'Reportes & Analytics', icon: <BarChart2 size={15} /> },
];

export default function AIModule() {
  const [activeTab, setActiveTab] = useState('chat');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Page header */}
      <div className="page-header">
        <div className="page-title-block">
          <div className="flex items-center gap-3">
            <div style={{
              width: 40, height: 40, borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--shadow-glow-primary)',
            }}>
              <Sparkles size={20} color="#fff" />
            </div>
            <div>
              <h1 className="page-title">IA & Analytics</h1>
              <p className="page-subtitle">Centro de inteligencia artificial y análisis empresarial</p>
            </div>
          </div>
        </div>
        <div className="page-actions">
          <span className="badge badge-accent" style={{ padding: '4px 10px' }}>
            <span style={{ width: 7, height: 7, background: 'var(--color-accent)', borderRadius: '50%',
              display: 'inline-block', marginRight: 6, animation: 'pulse 2s infinite' }} />
            IA Activa
          </span>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div className="tab-list" style={{ padding: '0 var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)' }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`tab-trigger flex items-center gap-2 ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'chat' && <ChatTab />}
        {activeTab === 'insights' && <InsightsTab />}
        {activeTab === 'automations' && <AutomationsTab />}
        {activeTab === 'reports' && <ReportsTab />}
      </div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>
    </div>
  );
}
