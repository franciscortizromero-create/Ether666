import { useState } from 'react'
import {
  BookOpen, Code2, Users, TestTube2, ChevronRight,
  CheckCircle2, AlertCircle, FileText, Layers, Globe,
  Shield, Zap, Database, Cpu, Package, Settings, Download
} from 'lucide-react'

type DocSection = 'technical' | 'functional' | 'usecases' | 'api'

const techDocs = {
  architecture: {
    title: 'Arquitectura del Sistema',
    content: `Ether666 Enterprise es una Single Page Application (SPA) construida con React 18 + TypeScript + Vite.

## Stack Tecnológico

| Capa | Tecnología | Versión |
|------|-----------|---------|
| Frontend Framework | React | 18.3.x |
| Lenguaje | TypeScript | 5.5.x |
| Build Tool | Vite | 5.4.x |
| Routing | React Router v6 | 6.26.x |
| Charts | Recharts | 2.12.x |
| Icons | Lucide React | 0.441.x |
| Styling | CSS Custom Properties | Global |
| State | React Context + useState | Nativo |

## Estructura de Directorios

\`\`\`
src/
├── styles/
│   └── globals.css         # Design system completo
├── types/
│   └── index.ts            # TypeScript interfaces
├── data/
│   └── mockData.ts         # Datos demo
├── context/
│   └── AppContext.tsx      # Estado global
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Topbar.tsx
│   │   └── MainLayout.tsx
│   └── ui/
│       └── index.tsx       # Componentes reutilizables
└── modules/
    ├── dashboard/          # Dashboard 360
    ├── view360/            # Vista 360 Empresarial
    ├── crm/                # CRM
    ├── sales/              # Ventas
    ├── cpq/                # Configure Price Quote
    ├── marketing/          # Marketing
    ├── finance/            # Finanzas
    ├── inventory/          # Inventario
    ├── hr/                 # Recursos Humanos
    ├── projects/           # Proyectos
    ├── ai/                 # IA & Analytics
    ├── settings/           # Configuración
    └── docs/               # Documentación
\`\`\``,
  },
  design: {
    title: 'Sistema de Diseño',
    content: `## Filosofía de Diseño

Ether666 sigue un sistema de diseño coherente inspirado en Oracle Redwood con tonos oscuros y neutros, optimizado para sesiones de trabajo prolongadas.

## Variables CSS Principales

### Colores de Fondo
\`\`\`css
--color-bg-base:      #0C0E1A  /* Fondo principal */
--color-bg-surface:   #131625  /* Superficies de tarjetas */
--color-bg-elevated:  #1A1D2E  /* Elementos elevados */
--color-bg-overlay:   #20243A  /* Overlays y modales */
\`\`\`

### Colores de Acento
\`\`\`css
--color-primary:   #6C63FF  /* Indigo — acción principal */
--color-accent:    #00D4AA  /* Teal — acento secundario */
--color-success:   #22C55E
--color-warning:   #F59E0B
--color-error:     #EF4444
\`\`\`

### Tipografía
\`\`\`css
--font-sans: 'Inter'       /* Texto general */
--font-mono: 'JetBrains Mono' /* Código y números */
\`\`\`

## Componentes del Design System

| Componente | Descripción |
|-----------|-------------|
| KPICard | Tarjeta de métrica con tendencia y ícono |
| DataTable | Tabla de datos con ordenamiento |
| Badge | Etiqueta de estado |
| Button | Botón con variantes: primary, secondary, ghost, accent, danger |
| Modal | Ventana modal con tamaños: sm, md, lg, xl |
| Tabs | Navegación por pestañas |
| ProgressBar | Barra de progreso |
| AIInsightCard | Tarjeta de insight de IA |
| Avatar | Avatar con iniciales |
| SearchBar | Barra de búsqueda |`,
  },
  modules: {
    title: 'Descripción de Módulos',
    content: `## Módulos del Sistema

### 1. Dashboard Principal
Punto de entrada con KPIs globales, gráficas de tendencias, actividad reciente e insights de IA.

### 2. Vista 360° Empresarial
Centro de control unificado con visibilidad de todos los módulos. Incluye:
- KPIs consolidados de todos los departamentos
- Estado de salud por módulo (Operativo / Atención / Alerta)
- Radar chart de salud empresarial
- Vista de cliente 360° con métricas cruzadas
- Predicciones e insights de IA globales

### 3. CRM
Gestión de relaciones con clientes:
- Cuentas: empresas cliente con información fiscal, industria, revenue
- Contactos: personas clave con historial de interacciones
- Oportunidades: pipeline de ventas con etapas, montos y probabilidades

### 4. Ventas
- Pipeline visual (Kanban por etapa)
- Órdenes de venta con seguimiento de status
- Pronóstico vs. cuota con análisis de brecha

### 5. CPQ (Configure Price Quote)
Módulo más completo del sistema:
- **Catálogo**: productos con categorías, SKUs, precios y disponibilidad
- **Configurador**: motor de configuración paso a paso con reglas
- **Cotizaciones**: ciclo completo borrador → aprobación → envío → cierre
- **Reglas de precios**: descuentos por volumen, cliente, geografía, bundle
- **Aprobaciones**: workflow multinivel con SLA y escalaciones

### 6. Marketing
- Campañas multicanal (email, social, eventos, paid)
- Gestión y scoring de leads
- Automatizaciones con flujos visuales
- A/B testing y analytics

### 7. Finanzas
- Facturación (compatible con CFDI México)
- Cuentas por cobrar con aging report
- Cuentas por pagar y programación de pagos
- Libro mayor y P&L básico

### 8. Inventario
- Catálogo de productos con SKUs
- Control de stock y alertas de mínimos
- Órdenes de compra a proveedores
- Movimientos y trazabilidad

### 9. Recursos Humanos
- Directorio de empleados
- Control de asistencia
- Performance y evaluaciones básicas

### 10. Proyectos
- Gestión de proyectos con presupuesto
- Tablero Kanban de tareas
- Seguimiento de avance y riesgos

### 11. IA & Analytics
- Asistente conversacional de negocios
- Predicciones y alertas automáticas
- Automatizaciones configurables
- Generación de reportes

### 12. Configuración
- Empresa, usuarios y roles
- Integraciones (WhatsApp, SAT/CFDI, Mercado Pago, etc.)
- Seguridad y auditoría`,
  },
  integrations: {
    title: 'Integraciones Disponibles',
    content: `## Integraciones del Sistema

### Comunicación
| Integración | Propósito |
|-------------|-----------|
| WhatsApp Business API | Comunicación directa con clientes |
| Gmail / Outlook | Sincronización de correo y calendario |
| Slack | Notificaciones de equipos internas |

### Pagos y Facturación
| Integración | Región |
|-------------|--------|
| Stripe | Global |
| Mercado Pago | México / LATAM |
| PayPal | Global |
| SAT / CFDI (PAC) | México — Facturación electrónica |
| DIAN | Colombia |
| SUNAT | Perú |

### Automatización
| Integración | Propósito |
|-------------|-----------|
| Zapier | Conectar con 6,000+ apps |
| Make (Integromat) | Automatizaciones avanzadas |
| n8n | Self-hosted automation |

### Analytics
| Integración | Propósito |
|-------------|-----------|
| Google Analytics | Web analytics |
| Meta Business | Campañas de Facebook/Instagram |
| Google Ads | Campañas de búsqueda |

### API REST
Todos los módulos exponen endpoints REST:
\`\`\`
GET    /api/v1/accounts
POST   /api/v1/accounts
GET    /api/v1/accounts/{id}
PUT    /api/v1/accounts/{id}
DELETE /api/v1/accounts/{id}

GET    /api/v1/quotes
POST   /api/v1/quotes
POST   /api/v1/quotes/{id}/approve
POST   /api/v1/quotes/{id}/send

GET    /api/v1/cpq/configure
POST   /api/v1/cpq/configure
POST   /api/v1/cpq/price-calculate
\`\`\``,
  },
}

const functionalDocs = {
  crm: {
    title: 'CRM — Gestión de Relaciones',
    content: `## Funcionalidad CRM

### Gestión de Cuentas
**Propósito**: Centralizar información de clientes y prospectos.

**Campos clave**:
- Nombre de empresa, RFC/Tax ID
- Industria, tamaño (empleados, revenue)
- Dirección, país, moneda
- Cuenta padre (para grupos empresariales)
- Ejecutivo asignado
- Rating (1-5 estrellas)
- Estado: Prospecto / Activa / Inactiva / Suspendida

**Operaciones disponibles**:
1. Crear cuenta desde formulario o importación CSV
2. Ver timeline de interacciones
3. Ver oportunidades y cotizaciones asociadas
4. Ver facturas y saldo pendiente
5. Asignar/reasignar ejecutivo de cuenta
6. Generar reporte de cuenta

### Gestión de Contactos
**Campos clave**:
- Nombre completo, cargo, departamento
- Email corporativo (validado), teléfono
- Cuenta asociada
- Preferencia de contacto
- Historial de interacciones
- Notas y etiquetas

### Gestión de Oportunidades
**Etapas del pipeline**:
1. Prospección (0%)
2. Calificación (10-20%)
3. Propuesta (30-50%)
4. Negociación (60-80%)
5. Cerrado Ganado (100%) ✓
6. Cerrado Perdido (0%) ✗

**Campos clave**:
- Nombre descriptivo
- Cuenta y contacto principal
- Monto estimado (MXN/USD)
- Fecha de cierre esperada
- Probabilidad de éxito (%)
- Motivo de pérdida (si aplica)
- Fuente del lead

**Cálculos automáticos**:
- Pipeline ponderado = Σ(monto × probabilidad)
- Velocidad de ventas = Pipeline / Ciclo promedio
- Win rate = Ganadas / (Ganadas + Perdidas)`,
  },
  cpq: {
    title: 'CPQ — Configurar, Precio, Cotizar',
    content: `## Funcionalidad CPQ

### Motor de Configuración
El configurador guía al usuario en 4 pasos:

**Paso 1: Selección de Producto Base**
- Filtrar por categoría, precio, disponibilidad
- Ver especificaciones y opciones disponibles
- Seleccionar producto base

**Paso 2: Configuración de Opciones**
- Opciones booleanas (incluir/excluir)
- Opciones de selección única (uno de N)
- Opciones de selección múltiple
- Cantidades con validación de rangos
- Reglas de compatibilidad (si A entonces B)
- Reglas de exclusión (A y B no pueden coexistir)

**Paso 3: Cálculo de Precio**
- Precio base del producto
- + Add-ons seleccionados
- - Descuento por volumen (escalonado)
- - Descuento por tipo de cliente
- - Descuento promocional vigente
- × Impuestos (IVA 16% México, GST, VAT según región)
- = Precio total

**Paso 4: Resumen y Agregar a Cotización**

### Gestión de Cotizaciones

**Ciclo de vida**:
\`\`\`
Borrador → En Revisión → Aprobada → Enviada →
                ↓                       ↓
            Rechazada              Ganada / Perdida / Vencida
\`\`\`

**Flujo de Aprobación por Umbral**:
| Descuento | Nivel de Aprobación |
|-----------|-------------------|
| < 10%     | Sin aprobación requerida |
| 10-20%    | Gerente de Ventas |
| 20-30%    | Director Comercial |
| > 30%     | CEO / CFO |
| Monto > $500K | Director + CFO |

### Reglas de Precios

**Tipos de reglas**:
1. **Descuento por volumen**: rangos de cantidad → % descuento
2. **Descuento por tipo de cliente**: Enterprise 15%, Gobierno 10%, Educación 20%
3. **Promoción temporal**: fecha inicio/fin, % o monto fijo
4. **Bundle**: descuento al combinar productos específicos
5. **Geográfico**: USD, MXN, EUR, COP — con tipo de cambio

**Prioridad de reglas**: Las reglas se aplican en orden de prioridad (1 = mayor). Si dos reglas aplican, se toma el mayor descuento (modo permisivo) o se acumulan (modo acumulativo, configurable).`,
  },
  finance: {
    title: 'Finanzas — Facturación y Control',
    content: `## Funcionalidad Finanzas

### Facturación Electrónica

**Para México (CFDI 4.0)**:
- RFC emisor/receptor validado
- Uso de CFDI (G01 Adquisición de mercancias, G03 Gastos en general, etc.)
- Régimen fiscal del receptor
- Forma y método de pago
- Exportación a PAC para timbrado
- Generación de PDF y XML

**Campos de factura**:
- Número de folio interno
- Cliente (razón social, RFC, dirección fiscal)
- Fecha de emisión y vencimiento
- Líneas: descripción, cantidad, unidad, precio unitario, descuento, importe
- Subtotal, IVA (16%), IEPS si aplica, total
- Moneda y tipo de cambio
- Condiciones de pago (neto 30, neto 60, contado)

### Cuentas por Cobrar — Aging Report

**Categorías de antigüedad**:
- 0-30 días: Normal
- 31-60 días: Atención
- 61-90 días: Urgente
- 90+ días: Crítico / Cartera vencida

**Acciones disponibles**:
- Enviar recordatorio automático por email
- Registrar pago parcial o total
- Aplicar nota de crédito
- Marcar como incobrable (requiere aprobación)
- Generar estado de cuenta

### KPIs Financieros
- DSO (Days Sales Outstanding) = AR / (Revenue / 365)
- DPO (Days Payable Outstanding)
- Quick Ratio
- EBITDA estimado
- Cash Flow proyectado 90 días`,
  },
}

const useCases = [
  {
    id: 'UC-001',
    title: 'Crear nueva cuenta y opportunity desde lead',
    module: 'CRM',
    actor: 'Ejecutivo de Ventas',
    priority: 'Alta',
    steps: [
      'El ejecutivo recibe un lead calificado del módulo de Marketing',
      'Navega a CRM → Cuentas → Nueva Cuenta',
      'Llena datos de la empresa (nombre, RFC, industria, país)',
      'Agrega contacto principal (nombre, cargo, email, teléfono)',
      'Desde la cuenta, crea una Oportunidad relacionada',
      'Asigna monto estimado, fecha de cierre y probabilidad',
      'El sistema actualiza automáticamente el pipeline ponderado',
      'Se generan recordatorios de seguimiento en el calendario',
    ],
    expectedResult: 'Cuenta, contacto y oportunidad creados. Pipeline actualizado. Tarea de seguimiento en 3 días.',
    testData: { company: 'Manufactura Precision SA', rfc: 'MPS2301015T2', amount: '$380,000 MXN', closeDate: '2025-08-30' },
  },
  {
    id: 'UC-002',
    title: 'Configurar producto y generar cotización con descuento',
    module: 'CPQ',
    actor: 'Ejecutivo de Ventas',
    priority: 'Alta',
    steps: [
      'Navegar a CPQ → Configurador',
      'Seleccionar producto base: "Suite Enterprise ERP"',
      'Seleccionar opciones: +Módulo HR, +Módulo Proyectos, +Soporte Premium',
      'Ingresar cantidad: 1 licencia, 50 usuarios',
      'El sistema aplica automáticamente descuento por volumen del 12%',
      'Revisar desglose de precios (base $240,000 + add-ons $48,000 — 12% = $252,960)',
      'Click "Agregar a cotización"',
      'En cotización: agregar datos del cliente, fecha de validez (30 días)',
      'Click "Solicitar Aprobación" (descuento 12% requiere aprobador nivel 1)',
      'Gerente recibe notificación y aprueba en 2h',
      'Enviar cotización al cliente por email',
    ],
    expectedResult: 'Cotización COT-2025-XXX en estado Enviada. Cliente recibe PDF. Oportunidad actualizada con monto.',
    testData: { product: 'Suite Enterprise ERP', users: 50, discount: '12%', total: '$252,960 MXN' },
  },
  {
    id: 'UC-003',
    title: 'Campaña de email con scoring automático de leads',
    module: 'Marketing',
    actor: 'Especialista de Marketing',
    priority: 'Media',
    steps: [
      'Crear campaña: nombre "Q3 2025 Manufacturing", tipo: Email',
      'Definir audiencia: industria Manufactura, país México, contactos sin oportunidad activa',
      'Diseñar secuencia: Email 1 (día 0) → Esperar 3 días → Email 2 si no abrió → Esperar 5 días → Email 3 (oferta)',
      'Configurar scoring: +10 si abrió email, +20 si hizo clic, +30 si llenó formulario',
      'Activar campaña',
      'IA calcula horario óptimo de envío por zona horaria',
      'Al día 8: leads con score ≥ 40 se marcan como MQL automáticamente',
      'Sistema asigna MQLs a ejecutivos de ventas disponibles',
      'Ejecutivos reciben notificación y tienen 24h para primer contacto',
    ],
    expectedResult: 'Campaña activa. Leads generados asignados. Score de leads actualizado. Conversión MQL→SQL rastreable.',
    testData: { audience: '340 contactos', sentEmails: 340, openRate: '28%', mqls: 24 },
  },
  {
    id: 'UC-004',
    title: 'Facturar orden de venta cerrada (CFDI México)',
    module: 'Finanzas',
    actor: 'Contador / Admin Finanzas',
    priority: 'Alta',
    steps: [
      'Desde orden de venta cerrada, click "Generar Factura"',
      'Sistema pre-llena datos del cliente (razón social, RFC, dirección fiscal)',
      'Verificar líneas de factura (concepto, cantidad, precio, descuento)',
      'Seleccionar: Uso CFDI = G03, Método de pago = PPD, Forma = 03 (Transferencia)',
      'Validar RFC contra lista negra SAT automáticamente',
      'Click "Timbrar CFDI" — sistema envía a PAC',
      'PAC devuelve UUID y sello digital en <30 segundos',
      'Sistema genera PDF y XML del CFDI',
      'Enviar factura por email al cliente automáticamente',
      'Factura queda en estado "Enviada" en cuentas por cobrar',
    ],
    expectedResult: 'CFDI timbrado con UUID. PDF y XML generados. Cliente recibe factura. AR actualizado con fecha de vencimiento.',
    testData: { client: 'Grupo Industrial del Norte', rfc: 'GIN9801023GH7', amount: '$174,880 MXN IVA incluido' },
  },
  {
    id: 'UC-005',
    title: 'Monitoreo de inventario y orden de compra automática',
    module: 'Inventario',
    actor: 'Encargado de Almacén / Sistema Automático',
    priority: 'Media',
    steps: [
      'Sistema verifica niveles de stock cada hora (automatización IA)',
      'Detecta: SKU-1047 "Licencia Software Pro" en 5 unidades (mínimo: 20)',
      'Genera alerta en dashboard y notificación al encargado',
      'Sistema sugiere automáticamente crear orden de compra a proveedor preferido',
      'Encargado revisa sugerencia: proveedor, cantidad (50 unidades), precio',
      'Aprueba la orden de compra',
      'Sistema envía PO al proveedor por email automáticamente',
      'Al recibir mercancía: encargado registra recepción (puede ser parcial)',
      'Stock se actualiza automáticamente',
      'Si la PO fue parcial, queda en estado "Recibida Parcial"',
    ],
    expectedResult: 'Alerta disparada. PO creada y enviada al proveedor. Stock actualizado al recibir. Historial de movimiento registrado.',
    testData: { sku: 'SKU-1047', currentStock: 5, reorderQty: 50, supplier: 'Distribuidora Tech del Norte' },
  },
  {
    id: 'UC-006',
    title: 'Vista 360° de cliente estratégico',
    module: 'Vista 360°',
    actor: 'Director Comercial / Gerente de Cuenta',
    priority: 'Alta',
    steps: [
      'Navegar a Vista 360° → Pestaña Clientes',
      'Seleccionar cliente: Grupo Industrial del Norte',
      'Ver panel consolidado:',
      '  - CRM: 4 contactos, 2 oportunidades abiertas por $1.2M',
      '  - Finanzas: 6 facturas pagadas, 1 pendiente por $174K',
      '  - Soporte: 0 tickets abiertos',
      '  - NPS: 8.2/10',
      '  - Health Score: 95%',
      '  - Historial de interacciones últimos 90 días',
      '  - Predicción IA: alta probabilidad de renovación en Q4',
      'Click "Programar QBR" — agenda reunión trimestral con contactos clave',
      'Click "Ver Oportunidades de Upsell" — IA sugiere módulo adicional',
    ],
    expectedResult: 'Vista consolidada 360° del cliente. QBR agendado. Oportunidad de upsell identificada y asignada.',
    testData: { client: 'Grupo Industrial del Norte', revenue: '$2.4M MXN', contacts: 4, opportunities: 2 },
  },
  {
    id: 'UC-007',
    title: 'Onboarding de nuevo empleado',
    module: 'Recursos Humanos',
    actor: 'HRBP / Manager',
    priority: 'Media',
    steps: [
      'RH → Empleados → Nuevo Empleado',
      'Datos personales: nombre, CURP, RFC, NSS, fecha de nacimiento',
      'Datos laborales: puesto, departamento, fecha de inicio, tipo contrato',
      'Asignar manager y equipo',
      'Configurar acceso al sistema (rol y módulos permitidos)',
      'Checklist de onboarding:',
      '  □ Equipo asignado',
      '  □ Acceso a sistemas',
      '  □ Presentación al equipo',
      '  □ Capacitación inicial',
      '  □ Meta del primer mes',
      'Sistema envía email de bienvenida con credenciales',
    ],
    expectedResult: 'Empleado registrado en sistema. Usuario creado. Checklist de onboarding iniciado. Email enviado.',
    testData: { name: 'Ana Martínez López', position: 'Ejecutiva de Ventas LATAM', startDate: '2025-06-01' },
  },
  {
    id: 'UC-008',
    title: 'Asistente IA para análisis de pipeline',
    module: 'IA & Analytics',
    actor: 'Director de Ventas',
    priority: 'Alta',
    steps: [
      'Navegar a IA & Analytics → Asistente IA',
      'Escribir: "Analiza mi pipeline actual y dame el forecast del mes"',
      'IA responde con:',
      '  - Total pipeline: $4.2M MXN (23 oportunidades)',
      '  - Pipeline ponderado: $2.1M MXN',
      '  - 3 oportunidades de alto valor en etapa Negociación',
      '  - Cuota restante: $680K MXN en 8 días hábiles',
      '  - Probabilidad de cierre cuota: 72%',
      '  - Recomendación: priorizar oportunidades #OP-089, #OP-102, #OP-117',
      'Click en "Ver detalle de oportunidades recomendadas"',
      'Sistema navega a vista filtrada de esas 3 oportunidades',
    ],
    expectedResult: 'Análisis de pipeline generado. Recomendaciones accionables. Navegación a módulo de Ventas con filtro aplicado.',
    testData: { query: 'Analiza pipeline y forecast del mes', pipelineTotal: '$4.2M MXN', closeRate: '72%' },
  },
]

function SectionNav({ active, onSelect }: { active: DocSection; onSelect: (s: DocSection) => void }) {
  const sections: { id: DocSection; label: string; icon: React.ReactNode }[] = [
    { id: 'technical', label: 'Documentación Técnica', icon: <Code2 size={16} /> },
    { id: 'functional', label: 'Documentación Funcional', icon: <FileText size={16} /> },
    { id: 'usecases', label: 'Casos de Uso y Pruebas', icon: <TestTube2 size={16} /> },
    { id: 'api', label: 'Guía de Despliegue', icon: <Settings size={16} /> },
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
      {sections.map(s => (
        <button key={s.id} onClick={() => onSelect(s.id)} className={`nav-item ${active === s.id ? 'active' : ''}`} style={{ borderRadius: 'var(--radius-md)' }}>
          {s.icon}
          <span>{s.label}</span>
        </button>
      ))}
    </div>
  )
}

function MarkdownContent({ content }: { content: string }) {
  const lines = content.split('\n')
  return (
    <div style={{ lineHeight: 1.7, color: 'var(--color-text-secondary)' }}>
      {lines.map((line, i) => {
        if (line.startsWith('## ')) return <h2 key={i} style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--color-text-primary)', marginTop: 'var(--space-6)', marginBottom: 'var(--space-3)' }}>{line.slice(3)}</h2>
        if (line.startsWith('### ')) return <h3 key={i} style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--color-text-primary)', marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>{line.slice(4)}</h3>
        if (line.startsWith('**') && line.endsWith('**')) return <p key={i} style={{ fontWeight: 600, color: 'var(--color-text-primary)', margin: 'var(--space-2) 0' }}>{line.slice(2, -2)}</p>
        if (line.startsWith('| ')) {
          const cells = line.split('|').filter(c => c.trim())
          if (cells[0]?.trim() === '---' || cells[0]?.includes('---')) return null
          const isHeader = lines[i + 1]?.includes('---')
          return (
            <tr key={i} style={{ borderBottom: '1px solid var(--color-border-subtle)' }}>
              {cells.map((cell, j) => isHeader
                ? <th key={j} style={{ padding: 'var(--space-2) var(--space-3)', textAlign: 'left', fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', fontWeight: 600, background: 'var(--color-bg-overlay)' }}>{cell.trim()}</th>
                : <td key={j} style={{ padding: 'var(--space-2) var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{cell.trim()}</td>
              )}
            </tr>
          )
        }
        if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} style={{ marginLeft: 'var(--space-4)', marginBottom: 'var(--space-1)', fontSize: 'var(--text-sm)' }}>{line.slice(2)}</li>
        if (line.startsWith('```')) return <div key={i} style={{ display: line === '```' ? 'none' : 'block' }} />
        if (line.trim() === '') return <div key={i} style={{ height: 'var(--space-2)' }} />
        if (line.startsWith('1. ') || line.match(/^\d+\. /)) return <li key={i} style={{ marginLeft: 'var(--space-4)', marginBottom: 'var(--space-1)', fontSize: 'var(--text-sm)', listStyle: 'decimal' }}>{line.replace(/^\d+\. /, '')}</li>
        if (line.includes('|')) return null
        return <p key={i} style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>{line}</p>
      }).filter(Boolean)}
    </div>
  )
}

export default function DocumentationModule() {
  const [activeSection, setActiveSection] = useState<DocSection>('technical')
  const [activeTechDoc, setActiveTechDoc] = useState<keyof typeof techDocs>('architecture')
  const [activeFuncDoc, setActiveFuncDoc] = useState<keyof typeof functionalDocs>('crm')
  const [expandedUC, setExpandedUC] = useState<string | null>(null)

  return (
    <div>
      <div className="page-header">
        <div className="page-title-block">
          <div className="flex items-center gap-3">
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'var(--color-primary-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BookOpen size={20} color="var(--color-primary-light)" />
            </div>
            <div>
              <h1 className="page-title">Documentación del Sistema</h1>
              <p className="page-subtitle">Técnica, funcional, casos de uso y guía de despliegue</p>
            </div>
          </div>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary">
            <Download size={15} />
            Exportar PDF
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 'var(--space-6)' }}>
        {/* Left nav */}
        <div>
          <div className="card" style={{ padding: 'var(--space-4)', position: 'sticky', top: 'calc(var(--topbar-height) + var(--space-4))' }}>
            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--space-3)' }}>
              Secciones
            </div>
            <SectionNav active={activeSection} onSelect={setActiveSection} />

            <div style={{ marginTop: 'var(--space-6)', padding: 'var(--space-3)', background: 'var(--color-primary-muted)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(108,99,255,0.2)' }}>
              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-primary-light)', marginBottom: 4 }}>Ether666 Enterprise</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Versión 1.0.0</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Mayo 2025</div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          {activeSection === 'technical' && (
            <div>
              <div className="flex gap-2" style={{ marginBottom: 'var(--space-5)', flexWrap: 'wrap' }}>
                {(Object.keys(techDocs) as (keyof typeof techDocs)[]).map(key => (
                  <button key={key} onClick={() => setActiveTechDoc(key)}
                    className={`chip ${activeTechDoc === key ? 'active' : ''}`}>
                    {techDocs[key].title}
                  </button>
                ))}
              </div>
              <div className="card">
                <div className="card-header">
                  <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600 }}>{techDocs[activeTechDoc].title}</h2>
                  <span className="badge badge-primary"><Code2 size={11} /> Técnico</span>
                </div>
                <div className="card-body">
                  <MarkdownContent content={techDocs[activeTechDoc].content} />
                </div>
              </div>
            </div>
          )}

          {activeSection === 'functional' && (
            <div>
              <div className="flex gap-2" style={{ marginBottom: 'var(--space-5)', flexWrap: 'wrap' }}>
                {(Object.keys(functionalDocs) as (keyof typeof functionalDocs)[]).map(key => (
                  <button key={key} onClick={() => setActiveFuncDoc(key)}
                    className={`chip ${activeFuncDoc === key ? 'active' : ''}`}>
                    {functionalDocs[key].title}
                  </button>
                ))}
              </div>
              <div className="card">
                <div className="card-header">
                  <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600 }}>{functionalDocs[activeFuncDoc].title}</h2>
                  <span className="badge badge-accent"><FileText size={11} /> Funcional</span>
                </div>
                <div className="card-body">
                  <MarkdownContent content={functionalDocs[activeFuncDoc].content} />
                </div>
              </div>
            </div>
          )}

          {activeSection === 'usecases' && (
            <div>
              <div className="card" style={{ marginBottom: 'var(--space-4)', padding: 'var(--space-4)' }}>
                <div className="flex items-center gap-3">
                  <TestTube2 size={20} color="var(--color-primary-light)" />
                  <div>
                    <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600 }}>Casos de Uso y Casos de Prueba</h2>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>{useCases.length} casos de uso documentados | Cobertura de módulos principales</p>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                {[
                  { label: 'Total Casos', value: useCases.length.toString(), color: 'var(--color-primary)' },
                  { label: 'Alta Prioridad', value: useCases.filter(u => u.priority === 'Alta').length.toString(), color: 'var(--color-error)' },
                  { label: 'Módulos Cubiertos', value: [...new Set(useCases.map(u => u.module))].length.toString(), color: 'var(--color-success)' },
                  { label: 'Actores Únicos', value: [...new Set(useCases.map(u => u.actor))].length.toString(), color: 'var(--color-accent)' },
                ].map((m, i) => (
                  <div key={i} className="card" style={{ padding: 'var(--space-4)', textAlign: 'center' }}>
                    <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: m.color }}>{m.value}</div>
                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>{m.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {useCases.map(uc => (
                  <div key={uc.id} className="card">
                    <div
                      style={{ padding: 'var(--space-4) var(--space-5)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)' }}
                      onClick={() => setExpandedUC(expandedUC === uc.id ? null : uc.id)}
                    >
                      <div className="flex items-center gap-3" style={{ flex: 1, minWidth: 0 }}>
                        <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-primary-light)', background: 'var(--color-primary-muted)', padding: '2px 8px', borderRadius: 'var(--radius-full)', flexShrink: 0 }}>{uc.id}</span>
                        <span style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>{uc.title}</span>
                      </div>
                      <div className="flex items-center gap-2" style={{ flexShrink: 0 }}>
                        <span style={{ fontSize: 'var(--text-xs)', padding: '2px 8px', borderRadius: 'var(--radius-full)', background: uc.priority === 'Alta' ? 'var(--color-error-muted)' : 'var(--color-warning-muted)', color: uc.priority === 'Alta' ? 'var(--color-error)' : 'var(--color-warning)', fontWeight: 600 }}>{uc.priority}</span>
                        <span style={{ fontSize: 'var(--text-xs)', padding: '2px 8px', borderRadius: 'var(--radius-full)', background: 'var(--color-bg-overlay)', color: 'var(--color-text-muted)' }}>{uc.module}</span>
                        <ChevronRight size={16} color="var(--color-text-muted)" style={{ transform: expandedUC === uc.id ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
                      </div>
                    </div>

                    {expandedUC === uc.id && (
                      <div style={{ padding: '0 var(--space-5) var(--space-5)', borderTop: '1px solid var(--color-border-subtle)' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)', padding: 'var(--space-4) 0' }}>
                          <div>
                            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 2 }}>Módulo</div>
                            <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{uc.module}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 2 }}>Actor</div>
                            <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{uc.actor}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 2 }}>Prioridad</div>
                            <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: uc.priority === 'Alta' ? 'var(--color-error)' : 'var(--color-warning)' }}>{uc.priority}</div>
                          </div>
                        </div>

                        <div style={{ marginBottom: 'var(--space-4)' }}>
                          <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 'var(--space-2)' }}>Pasos</div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                            {uc.steps.map((step, i) => (
                              <div key={i} className="flex gap-3" style={{ padding: 'var(--space-2) var(--space-3)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                                <span style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--color-primary-muted)', color: 'var(--color-primary-light)', fontSize: 'var(--text-xs)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>{i + 1}</span>
                                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{step}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div style={{ padding: 'var(--space-3) var(--space-4)', background: 'var(--color-success-muted)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(34,197,94,0.2)', marginBottom: 'var(--space-3)' }}>
                          <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
                            <CheckCircle2 size={14} color="var(--color-success)" />
                            <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-success)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Resultado Esperado</span>
                          </div>
                          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{uc.expectedResult}</p>
                        </div>

                        <div style={{ padding: 'var(--space-3) var(--space-4)', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border-default)' }}>
                          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 'var(--space-2)' }}>Datos de Prueba</div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                            {Object.entries(uc.testData).map(([k, v]) => (
                              <div key={k} style={{ padding: '2px var(--space-2)', background: 'var(--color-bg-overlay)', borderRadius: 'var(--radius-sm)', fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)' }}>
                                <span style={{ color: 'var(--color-text-muted)' }}>{k}:</span>{' '}
                                <span style={{ color: 'var(--color-accent)' }}>{v}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'api' && (
            <div className="card">
              <div className="card-header">
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600 }}>Guía de Despliegue y Configuración</h2>
                <span className="badge badge-accent"><Settings size={11} /> DevOps</span>
              </div>
              <div className="card-body">
                {[
                  {
                    title: 'Requisitos del Sistema',
                    icon: <Cpu size={16} color="var(--color-primary-light)" />,
                    items: ['Node.js 20+ / Bun 1.1+', 'npm 10+ o bun', '4GB RAM mínimo', 'Navegador moderno (Chrome 120+, Firefox 121+, Safari 17+)'],
                  },
                  {
                    title: 'Instalación y Desarrollo',
                    icon: <Code2 size={16} color="var(--color-accent)" />,
                    code: `# 1. Clonar repositorio
git clone https://github.com/franciscortizromero-create/ether666.git
cd ether666

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. Build para producción
npm run build

# 5. Preview del build
npm run preview`,
                  },
                  {
                    title: 'Variables de Entorno',
                    icon: <Settings size={16} color="var(--color-warning)" />,
                    code: `# .env.local
VITE_API_URL=https://api.ether666.app/v1
VITE_APP_NAME=Ether666 Enterprise
VITE_DEFAULT_CURRENCY=MXN
VITE_DEFAULT_TIMEZONE=America/Mexico_City
VITE_AI_ENABLED=true
VITE_CFDI_PAC_URL=https://pac-provider.example.com`,
                  },
                  {
                    title: 'Despliegue en Producción',
                    icon: <Globe size={16} color="var(--color-success)" />,
                    items: [
                      'Vercel: conectar repo → auto-deploy en push a main',
                      'Netlify: npm run build → directorio dist/',
                      'AWS Amplify: configuración automática con package.json',
                      'Docker: usar imagen node:20-alpine + nginx para servir dist/',
                      'CDN recomendado: Cloudflare (gratis para PyMEs)',
                    ],
                  },
                  {
                    title: 'Seguridad',
                    icon: <Shield size={16} color="var(--color-error)" />,
                    items: [
                      'HTTPS obligatorio en producción',
                      'Content-Security-Policy headers configurados',
                      'Autenticación: JWT + refresh tokens (implementar con backend)',
                      'Rate limiting en API: 100 req/min por usuario',
                      '2FA disponible para roles Admin y Finance',
                      'Auditoría completa de acciones críticas',
                      'Encriptación de datos sensibles en reposo (AES-256)',
                    ],
                  },
                  {
                    title: 'Escalabilidad para PyMEs',
                    icon: <Zap size={16} color="var(--color-accent)" />,
                    items: [
                      'Plan Starter: hasta 5 usuarios — ideal para startups',
                      'Plan Business: hasta 25 usuarios — PyMEs en crecimiento',
                      'Plan Enterprise: usuarios ilimitados — empresas medianas',
                      'Multi-tenancy: cada empresa tiene su base de datos aislada',
                      'Backup automático diario en la nube',
                      'SLA 99.9% uptime para planes Business+',
                    ],
                  },
                ].map((section, i) => (
                  <div key={i} style={{ marginBottom: 'var(--space-6)' }}>
                    <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-3)' }}>
                      {section.icon}
                      <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600 }}>{section.title}</h3>
                    </div>
                    {'code' in section ? (
                      <pre style={{
                        background: 'var(--color-bg-overlay)',
                        border: '1px solid var(--color-border-default)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'var(--space-4)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--text-sm)',
                        color: 'var(--color-accent)',
                        overflow: 'auto',
                        lineHeight: 1.6,
                      }}>{section.code}</pre>
                    ) : (
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                        {section.items!.map((item, j) => (
                          <li key={j} className="flex items-start gap-2" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                            <CheckCircle2 size={14} color="var(--color-success)" style={{ marginTop: 2, flexShrink: 0 }} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
