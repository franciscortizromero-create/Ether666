// ============================================================
//  ETHER666 ENTERPRISE — MOCK DATA
// ============================================================

// Types are inferred — mock data intentionally uses simplified shapes

// ── Helpers ──────────────────────────────────────────────────
const d = (offset: number) => {
  const date = new Date('2025-05-15')
  date.setDate(date.getDate() + offset)
  return date.toISOString().split('T')[0]
}

// ── Current User ─────────────────────────────────────────────
export const currentUser = {
  id: 'U-001',
  firstName: 'Carlos',
  lastName: 'Ramírez',
  fullName: 'Carlos Ramírez',
  email: 'carlos.ramirez@ether666.app',
  role: 'sales_manager',
  department: 'Ventas',
  title: 'Director de Ventas',
  avatarInitials: 'CR',
  avatarColor: '#6C63FF',
  status: 'active',
  lastLogin: d(-1),
  quota: 2000000,
  quotaCurrency: 'MXN',
}

// ── Accounts ─────────────────────────────────────────────────
export const mockAccounts = [
  {
    id: 'ACC-001', name: 'Grupo Industrial del Norte', legalName: 'Grupo Industrial del Norte SA de CV',
    rfc: 'GIN9801023GH7', industry: 'Manufactura', sector: 'Industrial', country: 'México',
    city: 'Monterrey', state: 'Nuevo León', employeeCount: 850, annualRevenue: 45000000,
    currency: 'MXN', status: 'active', tier: 'enterprise', owner: 'U-001',
    createdAt: d(-280), updatedAt: d(-2), tags: ['cliente-estratégico', 'manufactura'],
    email: 'contacto@grupoindustrial.mx', phone: '+52 81 1234 5678', website: 'grupoindustrial.mx',
  },
  {
    id: 'ACC-002', name: 'TechSolutions México', legalName: 'TechSolutions de México SA de CV',
    rfc: 'TSM2101157K9', industry: 'Tecnología', sector: 'Software', country: 'México',
    city: 'Ciudad de México', state: 'CDMX', employeeCount: 120, annualRevenue: 18000000,
    currency: 'MXN', status: 'active', tier: 'mid-market', owner: 'U-002',
    createdAt: d(-190), updatedAt: d(-5), tags: ['tech', 'saas'],
    email: 'info@techsolutions.mx', phone: '+52 55 9876 5432', website: 'techsolutions.mx',
  },
  {
    id: 'ACC-003', name: 'Constructora Vértice', legalName: 'Constructora Vértice SA de CV',
    rfc: 'CVE1705084P2', industry: 'Construcción', sector: 'Real Estate', country: 'México',
    city: 'Guadalajara', state: 'Jalisco', employeeCount: 230, annualRevenue: 28000000,
    currency: 'MXN', status: 'active', tier: 'mid-market', owner: 'U-001',
    createdAt: d(-150), updatedAt: d(-18), tags: ['construcción'],
    email: 'admin@constructoravertice.mx', phone: '+52 33 4567 8901',
  },
  {
    id: 'ACC-004', name: 'Farmacéutica del Bajío', legalName: 'Farmacéutica del Bajío SA de CV',
    rfc: 'FBA1402195N4', industry: 'Farmacéutica', sector: 'Salud', country: 'México',
    city: 'León', state: 'Guanajuato', employeeCount: 340, annualRevenue: 32000000,
    currency: 'MXN', status: 'active', tier: 'mid-market', owner: 'U-003',
    createdAt: d(-210), updatedAt: d(-7), tags: ['salud', 'regulado'],
    email: 'operaciones@farmabajio.com', phone: '+52 477 890 1234',
  },
  {
    id: 'ACC-005', name: 'Distribuidora Central', legalName: 'Distribuidora Central de Occidente SA de CV',
    rfc: 'DCO1908236T5', industry: 'Distribución', sector: 'Retail', country: 'México',
    city: 'Querétaro', state: 'Querétaro', employeeCount: 65, annualRevenue: 12000000,
    currency: 'MXN', status: 'active', tier: 'smb', owner: 'U-002',
    createdAt: d(-90), updatedAt: d(-3), tags: ['distribución', 'pyme'],
    email: 'ventas@distribuidoracentral.mx',
  },
  {
    id: 'ACC-006', name: 'Innovatek Colombia', legalName: 'Innovatek SAS',
    rfc: undefined, industry: 'Tecnología', sector: 'Software', country: 'Colombia',
    city: 'Bogotá', state: undefined, employeeCount: 85, annualRevenue: 8000000,
    currency: 'USD', status: 'active', tier: 'smb', owner: 'U-001',
    createdAt: d(-60), updatedAt: d(-1), tags: ['latam', 'internacional'],
    email: 'hola@innovatek.co',
  },
  {
    id: 'ACC-007', name: 'Agropecuaria Sonora', legalName: 'Agropecuaria del Noroeste SA de CV',
    rfc: 'ANO0904317R8', industry: 'Agricultura', sector: 'Agroalimentario', country: 'México',
    city: 'Hermosillo', state: 'Sonora', employeeCount: 180, annualRevenue: 22000000,
    currency: 'MXN', status: 'active', tier: 'mid-market', owner: 'U-003',
    createdAt: d(-120), updatedAt: d(-10), tags: ['agro', 'exportación'],
    email: 'info@agrosonora.mx',
  },
  {
    id: 'ACC-008', name: 'Logística Expres CDMX', legalName: 'Logística Expres SA de CV',
    rfc: 'LEX2206248W1', industry: 'Logística', sector: 'Transporte', country: 'México',
    city: 'Ciudad de México', state: 'CDMX', employeeCount: 45, annualRevenue: 6500000,
    currency: 'MXN', status: 'prospect', tier: 'smb', owner: 'U-002',
    createdAt: d(-30), updatedAt: d(0), tags: ['logística', 'prospecto'],
    email: 'ops@logisticaexpres.mx',
  },
  {
    id: 'ACC-009', name: 'FinTech Avanza', legalName: 'Avanza Finanzas SA de CV SOFOM ENR',
    rfc: 'AFA2003159B3', industry: 'Fintech', sector: 'Servicios Financieros', country: 'México',
    city: 'Ciudad de México', state: 'CDMX', employeeCount: 60, annualRevenue: 15000000,
    currency: 'MXN', status: 'active', tier: 'smb', owner: 'U-001',
    createdAt: d(-75), updatedAt: d(-4), tags: ['fintech', 'regulado'],
    email: 'partners@avanzafintech.mx',
  },
  {
    id: 'ACC-010', name: 'Global Retail Partners', legalName: 'Global Retail Partners Inc.',
    rfc: undefined, industry: 'Retail', sector: 'E-commerce', country: 'USA',
    city: 'Miami', state: 'FL', employeeCount: 320, annualRevenue: 50000000,
    currency: 'USD', status: 'active', tier: 'enterprise', owner: 'U-001',
    createdAt: d(-45), updatedAt: d(-2), tags: ['usa', 'enterprise', 'retail'],
    email: 'enterprise@globalretail.com', website: 'globalretailpartners.com',
  },
]

// ── Contacts ──────────────────────────────────────────────────
export const mockContacts = [
  { id: 'CON-001', firstName: 'Roberto', lastName: 'Garza', fullName: 'Roberto Garza', title: 'Director General', department: 'Dirección', accountId: 'ACC-001', accountName: 'Grupo Industrial del Norte', email: 'r.garza@grupoindustrial.mx', phone: '+52 81 1234 5601', status: 'active', createdAt: d(-280), updatedAt: d(-2), lastActivity: d(-3), avatarInitials: 'RG', avatarColor: '#6C63FF' },
  { id: 'CON-002', firstName: 'María', lastName: 'Hernández', fullName: 'María Hernández', title: 'CFO', department: 'Finanzas', accountId: 'ACC-001', accountName: 'Grupo Industrial del Norte', email: 'm.hernandez@grupoindustrial.mx', phone: '+52 81 1234 5602', status: 'active', createdAt: d(-280), updatedAt: d(-5), lastActivity: d(-5), avatarInitials: 'MH', avatarColor: '#00D4AA' },
  { id: 'CON-003', firstName: 'Alejandro', lastName: 'Torres', fullName: 'Alejandro Torres', title: 'CTO', department: 'Tecnología', accountId: 'ACC-002', accountName: 'TechSolutions México', email: 'a.torres@techsolutions.mx', phone: '+52 55 9876 5001', status: 'active', createdAt: d(-190), updatedAt: d(-1), lastActivity: d(-1), avatarInitials: 'AT', avatarColor: '#F59E0B' },
  { id: 'CON-004', firstName: 'Laura', lastName: 'Vega', fullName: 'Laura Vega', title: 'Gerente de Compras', department: 'Adquisiciones', accountId: 'ACC-002', accountName: 'TechSolutions México', email: 'l.vega@techsolutions.mx', phone: '+52 55 9876 5002', status: 'active', createdAt: d(-190), updatedAt: d(-8), lastActivity: d(-8), avatarInitials: 'LV', avatarColor: '#EC4899' },
  { id: 'CON-005', firstName: 'Arturo', lastName: 'Medina', fullName: 'Arturo Medina', title: 'CEO', department: 'Dirección', accountId: 'ACC-003', accountName: 'Constructora Vértice', email: 'a.medina@constructoravertice.mx', phone: '+52 33 4567 8902', status: 'active', createdAt: d(-150), updatedAt: d(-18), lastActivity: d(-18), avatarInitials: 'AM', avatarColor: '#EF4444' },
  { id: 'CON-006', firstName: 'Patricia', lastName: 'Flores', fullName: 'Patricia Flores', title: 'Directora de Operaciones', department: 'Operaciones', accountId: 'ACC-004', accountName: 'Farmacéutica del Bajío', email: 'p.flores@farmabajio.com', phone: '+52 477 890 1235', status: 'active', createdAt: d(-210), updatedAt: d(-7), lastActivity: d(-7), avatarInitials: 'PF', avatarColor: '#22C55E' },
  { id: 'CON-007', firstName: 'Carlos', lastName: 'Núñez', fullName: 'Carlos Núñez', title: 'Gerente de TI', department: 'Tecnología', accountId: 'ACC-005', accountName: 'Distribuidora Central', email: 'c.nunez@distribuidoracentral.mx', phone: '+52 442 123 4567', status: 'active', createdAt: d(-90), updatedAt: d(-3), lastActivity: d(-3), avatarInitials: 'CN', avatarColor: '#A855F7' },
  { id: 'CON-008', firstName: 'Daniela', lastName: 'Rojas', fullName: 'Daniela Rojas', title: 'CEO', department: 'Dirección', accountId: 'ACC-006', accountName: 'Innovatek Colombia', email: 'd.rojas@innovatek.co', phone: '+57 310 234 5678', status: 'active', createdAt: d(-60), updatedAt: d(-1), lastActivity: d(-1), avatarInitials: 'DR', avatarColor: '#06B6D4' },
  { id: 'CON-009', firstName: 'Jorge', lastName: 'Castro', fullName: 'Jorge Castro', title: 'VP de Ventas', department: 'Ventas', accountId: 'ACC-010', accountName: 'Global Retail Partners', email: 'j.castro@globalretail.com', phone: '+1 305 987 6543', status: 'active', createdAt: d(-45), updatedAt: d(-2), lastActivity: d(-2), avatarInitials: 'JC', avatarColor: '#F97316' },
  { id: 'CON-010', firstName: 'Ana', lastName: 'Ruiz', fullName: 'Ana Ruiz', title: 'Gerente de Proyectos', department: 'Operaciones', accountId: 'ACC-007', accountName: 'Agropecuaria Sonora', email: 'a.ruiz@agrosonora.mx', phone: '+52 662 345 6789', status: 'active', createdAt: d(-120), updatedAt: d(-10), lastActivity: d(-10), avatarInitials: 'AR', avatarColor: '#22C55E' },
]

// ── Opportunities ─────────────────────────────────────────────
export const mockOpportunities = [
  { id: 'OP-001', name: 'Suite ERP Completo — GIN', accountId: 'ACC-001', accountName: 'Grupo Industrial del Norte', contactId: 'CON-001', stage: 'Negociación', amount: 480000, currency: 'MXN', probability: 75, closeDate: d(15), ownerId: 'U-001', ownerName: 'Carlos Ramírez', createdAt: d(-45), updatedAt: d(-1), source: 'Referido', description: 'Implementación completa de módulos ERP + CRM' },
  { id: 'OP-002', name: 'Módulo BI & Analytics — TSM', accountId: 'ACC-002', accountName: 'TechSolutions México', contactId: 'CON-003', stage: 'Propuesta', amount: 240000, currency: 'MXN', probability: 50, closeDate: d(30), ownerId: 'U-002', ownerName: 'Ana Martínez', createdAt: d(-30), updatedAt: d(-3), source: 'Sitio web', description: 'Dashboard ejecutivo y reportes automáticos' },
  { id: 'OP-003', name: 'Licencias Enterprise 100 usuarios', accountId: 'ACC-010', accountName: 'Global Retail Partners', contactId: 'CON-009', stage: 'Calificación', amount: 85000, currency: 'USD', probability: 30, closeDate: d(60), ownerId: 'U-001', ownerName: 'Carlos Ramírez', createdAt: d(-15), updatedAt: d(-2), source: 'Outbound', description: 'Expansión de licencias para equipo USA' },
  { id: 'OP-004', name: 'CPQ + Contratos — CV', accountId: 'ACC-003', accountName: 'Constructora Vértice', contactId: 'CON-005', stage: 'Propuesta', amount: 320000, currency: 'MXN', probability: 45, closeDate: d(25), ownerId: 'U-001', ownerName: 'Carlos Ramírez', createdAt: d(-20), updatedAt: d(-5), source: 'Demo', description: 'Módulo CPQ con gestión de contratos de construcción' },
  { id: 'OP-005', name: 'HR + Nómina Digital — FB', accountId: 'ACC-004', accountName: 'Farmacéutica del Bajío', contactId: 'CON-006', stage: 'Negociación', amount: 180000, currency: 'MXN', probability: 80, closeDate: d(8), ownerId: 'U-003', ownerName: 'Luis Torres', createdAt: d(-40), updatedAt: d(-1), source: 'Partner', description: 'Módulo de RH y gestión de nómina con IMSS' },
  { id: 'OP-006', name: 'Inventario + Almacén — DC', accountId: 'ACC-005', accountName: 'Distribuidora Central', contactId: 'CON-007', stage: 'Cerrado Ganado', amount: 95000, currency: 'MXN', probability: 100, closeDate: d(-5), ownerId: 'U-002', ownerName: 'Ana Martínez', createdAt: d(-60), updatedAt: d(-5), source: 'Inbound', description: 'Control de inventario multi-almacén' },
  { id: 'OP-007', name: 'Plan Startup — IC', accountId: 'ACC-006', accountName: 'Innovatek Colombia', contactId: 'CON-008', stage: 'Prospección', amount: 12000, currency: 'USD', probability: 20, closeDate: d(45), ownerId: 'U-001', ownerName: 'Carlos Ramírez', createdAt: d(-10), updatedAt: d(-1), source: 'Webinar', description: 'Plan entrada para startup tecnológica en Colombia' },
  { id: 'OP-008', name: 'Finanzas + CFDI — AS', accountId: 'ACC-007', accountName: 'Agropecuaria Sonora', contactId: 'CON-010', stage: 'Calificación', amount: 145000, currency: 'MXN', probability: 35, closeDate: d(50), ownerId: 'U-003', ownerName: 'Luis Torres', createdAt: d(-25), updatedAt: d(-4), source: 'Evento', description: 'Facturación electrónica y contabilidad básica' },
  { id: 'OP-009', name: 'Módulo Marketing Automation', accountId: 'ACC-009', accountName: 'FinTech Avanza', contactId: undefined, stage: 'Cerrado Perdido', amount: 75000, currency: 'MXN', probability: 0, closeDate: d(-10), ownerId: 'U-002', ownerName: 'Ana Martínez', createdAt: d(-55), updatedAt: d(-10), source: 'Inbound', description: 'Automatización de marketing para fintech', lostReason: 'Precio - competidor más económico' },
  { id: 'OP-010', name: 'Renovación Anual — GIN', accountId: 'ACC-001', accountName: 'Grupo Industrial del Norte', contactId: 'CON-002', stage: 'Cerrado Ganado', amount: 220000, currency: 'MXN', probability: 100, closeDate: d(-20), ownerId: 'U-001', ownerName: 'Carlos Ramírez', createdAt: d(-70), updatedAt: d(-20), source: 'Renovación' },
]

// ── Products ──────────────────────────────────────────────────
export const mockProducts = [
  { id: 'PRD-001', name: 'Suite Enterprise ERP', sku: 'ENT-ERP-001', category: 'Software', subcategory: 'ERP', description: 'Plataforma ERP completa con todos los módulos: CRM, Ventas, Finanzas, RH, Inventario y Proyectos', basePrice: 240000, currency: 'MXN', unit: 'Licencia/año', minQty: 1, maxQty: 1, isActive: true, tags: ['erp', 'enterprise', 'todo-en-uno'], pricingTiers: [{ minQty: 1, maxQty: 1, price: 240000 }], createdAt: d(-500) },
  { id: 'PRD-002', name: 'Suite Business ERP', sku: 'BIZ-ERP-001', category: 'Software', subcategory: 'ERP', description: 'ERP para medianas empresas: CRM, Ventas, Finanzas e Inventario', basePrice: 120000, currency: 'MXN', unit: 'Licencia/año', minQty: 1, maxQty: 1, isActive: true, tags: ['erp', 'pyme'], pricingTiers: [{ minQty: 1, maxQty: 1, price: 120000 }], createdAt: d(-500) },
  { id: 'PRD-003', name: 'Plan Starter', sku: 'STR-001', category: 'Software', subcategory: 'SaaS', description: 'Hasta 5 usuarios. Módulos: CRM + Ventas + Facturación básica', basePrice: 18000, currency: 'MXN', unit: 'Suscripción/año', minQty: 1, maxQty: 1, isActive: true, tags: ['startup', 'básico'], pricingTiers: [{ minQty: 1, maxQty: 1, price: 18000 }], createdAt: d(-500) },
  { id: 'PRD-004', name: 'Usuarios adicionales (pack 10)', sku: 'USR-010', category: 'Add-on', subcategory: 'Usuarios', description: 'Pack de 10 usuarios adicionales para cualquier plan', basePrice: 24000, currency: 'MXN', unit: 'Pack/año', minQty: 1, maxQty: 50, isActive: true, tags: ['usuarios', 'add-on'], pricingTiers: [{ minQty: 1, maxQty: 5, price: 24000 }, { minQty: 6, maxQty: 50, price: 20000 }], createdAt: d(-500) },
  { id: 'PRD-005', name: 'Módulo CPQ Avanzado', sku: 'CPQ-ADV-001', category: 'Módulo', subcategory: 'CPQ', description: 'Configure-Price-Quote completo con motor de reglas y flujos de aprobación', basePrice: 48000, currency: 'MXN', unit: 'Módulo/año', minQty: 1, maxQty: 1, isActive: true, tags: ['cpq', 'ventas'], pricingTiers: [{ minQty: 1, maxQty: 1, price: 48000 }], createdAt: d(-500) },
  { id: 'PRD-006', name: 'Módulo Marketing Automation', sku: 'MKT-AUTO-001', category: 'Módulo', subcategory: 'Marketing', description: 'Campañas multicanal, scoring de leads, automatización y A/B testing', basePrice: 36000, currency: 'MXN', unit: 'Módulo/año', minQty: 1, maxQty: 1, isActive: true, tags: ['marketing', 'automatización'], pricingTiers: [{ minQty: 1, maxQty: 1, price: 36000 }], createdAt: d(-500) },
  { id: 'PRD-007', name: 'Soporte Premium 24/7', sku: 'SUP-PREM-001', category: 'Servicios', subcategory: 'Soporte', description: 'Soporte técnico prioritario 24/7, SLA 4h respuesta, gestor de cuenta dedicado', basePrice: 48000, currency: 'MXN', unit: 'Servicio/año', minQty: 1, maxQty: 1, isActive: true, tags: ['soporte', 'premium'], pricingTiers: [{ minQty: 1, maxQty: 1, price: 48000 }], createdAt: d(-500) },
  { id: 'PRD-008', name: 'Implementación Express', sku: 'IMP-EXP-001', category: 'Servicios', subcategory: 'Consultoría', description: 'Configuración inicial, migración de datos y capacitación (hasta 5 jornadas)', basePrice: 32000, currency: 'MXN', unit: 'Proyecto', minQty: 1, maxQty: 1, isActive: true, tags: ['implementación', 'consultoría'], pricingTiers: [{ minQty: 1, maxQty: 1, price: 32000 }], createdAt: d(-500) },
  { id: 'PRD-009', name: 'Módulo CFDI / Facturación MX', sku: 'CFDI-001', category: 'Módulo', subcategory: 'Finanzas', description: 'Facturación electrónica CFDI 4.0, complementos de pago, nómina timbrada', basePrice: 24000, currency: 'MXN', unit: 'Módulo/año', minQty: 1, maxQty: 1, isActive: true, tags: ['cfdi', 'facturación', 'mexico'], pricingTiers: [{ minQty: 1, maxQty: 1, price: 24000 }], createdAt: d(-500) },
  { id: 'PRD-010', name: 'Integración API REST', sku: 'API-001', category: 'Add-on', subcategory: 'Tecnología', description: 'Acceso completo a API REST + webhooks + 500K llamadas/mes', basePrice: 18000, currency: 'MXN', unit: 'Add-on/año', minQty: 1, maxQty: 1, isActive: true, tags: ['api', 'integración'], pricingTiers: [{ minQty: 1, maxQty: 1, price: 18000 }], createdAt: d(-500) },
  { id: 'PRD-011', name: 'IA Analytics Premium', sku: 'AI-PRE-001', category: 'Add-on', subcategory: 'IA', description: 'Predicciones avanzadas, asistente GPT empresarial, detección de anomalías', basePrice: 60000, currency: 'MXN', unit: 'Add-on/año', minQty: 1, maxQty: 1, isActive: true, tags: ['ia', 'analytics', 'premium'], pricingTiers: [{ minQty: 1, maxQty: 1, price: 60000 }], createdAt: d(-300) },
  { id: 'PRD-012', name: 'Multi-empresa / Multi-tenant', sku: 'MULTI-001', category: 'Add-on', subcategory: 'Configuración', description: 'Gestionar múltiples empresas en una sola instancia con datos aislados', basePrice: 36000, currency: 'MXN', unit: 'Add-on/año', minQty: 1, maxQty: 1, isActive: true, tags: ['grupo-empresarial', 'holding'], pricingTiers: [{ minQty: 1, maxQty: 1, price: 36000 }], createdAt: d(-400) },
]

// ── Quotes ────────────────────────────────────────────────────
export const mockQuotes = [
  {
    id: 'COT-001', quoteNumber: 'COT-2025-089', opportunityId: 'OP-001', accountId: 'ACC-001', accountName: 'Grupo Industrial del Norte',
    contactId: 'CON-001', contactName: 'Roberto Garza', ownerId: 'U-001', ownerName: 'Carlos Ramírez',
    status: 'sent', validUntil: d(30), currency: 'MXN', subtotal: 384000, discountAmount: 48000, taxAmount: 53760, total: 389760,
    notes: 'Cotización para implementación ERP Enterprise. Incluye 90 días de soporte post-implementación.',
    terms: 'Pago: 50% inicio de proyecto, 50% al completar implementación. Neto 30 días.',
    lineItems: [
      { id: 'LI-001', productId: 'PRD-001', productName: 'Suite Enterprise ERP', sku: 'ENT-ERP-001', quantity: 1, unitPrice: 240000, discount: 10, lineTotal: 216000 },
      { id: 'LI-002', productId: 'PRD-007', productName: 'Soporte Premium 24/7', sku: 'SUP-PREM-001', quantity: 1, unitPrice: 48000, discount: 0, lineTotal: 48000 },
      { id: 'LI-003', productId: 'PRD-008', productName: 'Implementación Express', sku: 'IMP-EXP-001', quantity: 3, unitPrice: 32000, discount: 20, lineTotal: 76800 },
      { id: 'LI-004', productId: 'PRD-011', productName: 'IA Analytics Premium', sku: 'AI-PRE-001', quantity: 1, unitPrice: 60000, discount: 25, lineTotal: 45000 },
    ],
    createdAt: d(-7), updatedAt: d(-2),
  },
  {
    id: 'COT-002', quoteNumber: 'COT-2025-090', opportunityId: 'OP-002', accountId: 'ACC-002', accountName: 'TechSolutions México',
    contactId: 'CON-003', contactName: 'Alejandro Torres', ownerId: 'U-002', ownerName: 'Ana Martínez',
    status: 'draft', validUntil: d(45), currency: 'MXN', subtotal: 240000, discountAmount: 24000, taxAmount: 34560, total: 250560,
    lineItems: [
      { id: 'LI-005', productId: 'PRD-002', productName: 'Suite Business ERP', sku: 'BIZ-ERP-001', quantity: 1, unitPrice: 120000, discount: 0, lineTotal: 120000 },
      { id: 'LI-006', productId: 'PRD-006', productName: 'Módulo Marketing Automation', sku: 'MKT-AUTO-001', quantity: 1, unitPrice: 36000, discount: 10, lineTotal: 32400 },
      { id: 'LI-007', productId: 'PRD-005', productName: 'Módulo CPQ Avanzado', sku: 'CPQ-ADV-001', quantity: 1, unitPrice: 48000, discount: 10, lineTotal: 43200 },
      { id: 'LI-008', productId: 'PRD-010', productName: 'Integración API REST', sku: 'API-001', quantity: 1, unitPrice: 18000, discount: 20, lineTotal: 14400 },
    ],
    createdAt: d(-3), updatedAt: d(-1),
  },
  {
    id: 'COT-003', quoteNumber: 'COT-2025-085', opportunityId: 'OP-005', accountId: 'ACC-004', accountName: 'Farmacéutica del Bajío',
    contactId: 'CON-006', contactName: 'Patricia Flores', ownerId: 'U-003', ownerName: 'Luis Torres',
    status: 'approved', validUntil: d(15), currency: 'MXN', subtotal: 180000, discountAmount: 9000, taxAmount: 27120, total: 198120,
    lineItems: [
      { id: 'LI-009', productId: 'PRD-002', productName: 'Suite Business ERP', sku: 'BIZ-ERP-001', quantity: 1, unitPrice: 120000, discount: 5, lineTotal: 114000 },
      { id: 'LI-010', productId: 'PRD-009', productName: 'Módulo CFDI', sku: 'CFDI-001', quantity: 1, unitPrice: 24000, discount: 0, lineTotal: 24000 },
      { id: 'LI-011', productId: 'PRD-008', productName: 'Implementación Express', sku: 'IMP-EXP-001', quantity: 1, unitPrice: 32000, discount: 0, lineTotal: 32000 },
    ],
    createdAt: d(-14), updatedAt: d(-4), approvedBy: 'U-001', approvedAt: d(-4),
  },
  {
    id: 'COT-004', quoteNumber: 'COT-2025-082', opportunityId: 'OP-006', accountId: 'ACC-005', accountName: 'Distribuidora Central',
    contactId: 'CON-007', contactName: 'Carlos Núñez', ownerId: 'U-002', ownerName: 'Ana Martínez',
    status: 'won', validUntil: d(-2), currency: 'MXN', subtotal: 95000, discountAmount: 4750, taxAmount: 14440, total: 104690,
    lineItems: [
      { id: 'LI-012', productId: 'PRD-002', productName: 'Suite Business ERP', sku: 'BIZ-ERP-001', quantity: 1, unitPrice: 120000, discount: 20, lineTotal: 96000 },
    ],
    createdAt: d(-25), updatedAt: d(-5),
  },
]

// ── Invoices ──────────────────────────────────────────────────
export const mockInvoices = [
  { id: 'FAC-001', invoiceNumber: 'FAC-2025-312', accountId: 'ACC-001', accountName: 'Grupo Industrial del Norte', opportunityId: 'OP-010', amount: 220000, tax: 35200, total: 255200, currency: 'MXN', status: 'paid', issueDate: d(-20), dueDate: d(-10), paidDate: d(-8), paymentMethod: 'Transferencia', rfc: 'GIN9801023GH7', cfdiUUID: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' },
  { id: 'FAC-002', invoiceNumber: 'FAC-2025-318', accountId: 'ACC-004', accountName: 'Farmacéutica del Bajío', amount: 198120, tax: 27120, total: 198120, currency: 'MXN', status: 'sent', issueDate: d(-3), dueDate: d(27), rfc: 'FBA1402195N4' },
  { id: 'FAC-003', invoiceNumber: 'FAC-2025-315', accountId: 'ACC-005', accountName: 'Distribuidora Central', amount: 104690, tax: 14440, total: 104690, currency: 'MXN', status: 'paid', issueDate: d(-8), dueDate: d(22), paidDate: d(-5), paymentMethod: 'Transferencia', rfc: 'DCO1908236T5' },
  { id: 'FAC-004', invoiceNumber: 'FAC-2025-290', accountId: 'ACC-003', accountName: 'Constructora Vértice', amount: 87000, tax: 12000, total: 87000, currency: 'MXN', status: 'overdue', issueDate: d(-65), dueDate: d(-35), rfc: 'CVE1705084P2' },
  { id: 'FAC-005', invoiceNumber: 'FAC-2025-278', accountId: 'ACC-007', accountName: 'Agropecuaria Sonora', amount: 43500, tax: 6000, total: 43500, currency: 'MXN', status: 'overdue', issueDate: d(-80), dueDate: d(-50) },
  { id: 'FAC-006', invoiceNumber: 'FAC-2025-301', accountId: 'ACC-002', accountName: 'TechSolutions México', amount: 65800, tax: 9000, total: 65800, currency: 'MXN', status: 'sent', issueDate: d(-12), dueDate: d(18) },
]

// ── Campaigns ─────────────────────────────────────────────────
export const mockCampaigns = [
  { id: 'CMP-001', name: 'SaaS Q2 México 2025', type: 'email', status: 'active', startDate: d(-30), endDate: d(30), budget: 45000, spent: 28000, currency: 'MXN', leadsGenerated: 89, mql: 24, sql: 9, revenue: 180000, ownerId: 'U-004', description: 'Campaña de email targeting empresas tech en México', openRate: 28.4, clickRate: 4.2, conversionRate: 10.1 },
  { id: 'CMP-002', name: 'Manufactura Industrial LATAM', type: 'event', status: 'active', startDate: d(-15), endDate: d(45), budget: 120000, spent: 45000, currency: 'MXN', leadsGenerated: 42, mql: 18, sql: 7, revenue: 420000, ownerId: 'U-004', description: 'Presencia en Expo Manufactura MTY 2025' },
  { id: 'CMP-003', name: 'Google Ads — ERP PyMEs', type: 'paid', status: 'active', startDate: d(-60), endDate: d(30), budget: 80000, spent: 62000, currency: 'MXN', leadsGenerated: 156, mql: 31, sql: 12, revenue: 280000, ownerId: 'U-004', description: 'Campaña SEM para búsquedas de ERP en México' },
  { id: 'CMP-004', name: 'LinkedIn Enterprise 2025', type: 'social', status: 'paused', startDate: d(-45), endDate: d(45), budget: 60000, spent: 22000, currency: 'MXN', leadsGenerated: 28, mql: 8, sql: 2, revenue: 0, ownerId: 'U-004', description: 'Anuncios LinkedIn para empresas medianas' },
  { id: 'CMP-005', name: 'Newsletter Tech Insights', type: 'email', status: 'active', startDate: d(-90), endDate: d(90), budget: 12000, spent: 8000, currency: 'MXN', leadsGenerated: 35, mql: 12, sql: 5, revenue: 95000, ownerId: 'U-004', openRate: 42.1, clickRate: 8.7 },
  { id: 'CMP-006', name: 'Retargeting Web Q1', type: 'paid', status: 'completed', startDate: d(-120), endDate: d(-30), budget: 35000, spent: 35000, currency: 'MXN', leadsGenerated: 67, mql: 15, sql: 6, revenue: 145000, ownerId: 'U-004' },
]

// ── Leads ─────────────────────────────────────────────────────
export const mockLeads = [
  { id: 'LED-001', firstName: 'Fernando', lastName: 'Ibáñez', fullName: 'Fernando Ibáñez', email: 'f.ibanez@soluciones.mx', phone: '+52 55 1234 5678', company: 'Soluciones Integrales MX', title: 'Director de TI', source: 'Google Ads', status: 'qualified', score: 82, campaignId: 'CMP-003', ownerId: 'U-002', createdAt: d(-5), updatedAt: d(-1) },
  { id: 'LED-002', firstName: 'Silvia', lastName: 'Morales', fullName: 'Silvia Morales', email: 's.morales@autoparte.mx', phone: '+52 81 2345 6789', company: 'Autoparte del Norte SA', title: 'CFO', source: 'Evento', status: 'contacted', score: 65, campaignId: 'CMP-002', ownerId: 'U-001', createdAt: d(-8), updatedAt: d(-3) },
  { id: 'LED-003', firstName: 'Miguel', lastName: 'Santos', fullName: 'Miguel Santos', email: 'm.santos@retail360.com', phone: '+52 33 3456 7890', company: 'Retail360 Guadalajara', title: 'CEO', source: 'Sitio web', status: 'new', score: 45, ownerId: 'U-002', createdAt: d(-2), updatedAt: d(-2) },
  { id: 'LED-004', firstName: 'Andrea', lastName: 'López', fullName: 'Andrea López', email: 'a.lopez@constructech.mx', phone: '+52 442 456 7890', company: 'ConstruTech QRO', title: 'Gerente de Proyectos', source: 'LinkedIn', status: 'qualified', score: 74, campaignId: 'CMP-004', ownerId: 'U-003', createdAt: d(-12), updatedAt: d(-2) },
  { id: 'LED-005', firstName: 'Ricardo', lastName: 'Vargas', fullName: 'Ricardo Vargas', email: 'r.vargas@logixpro.mx', phone: '+52 664 567 8901', company: 'LogixPro Tijuana', title: 'Director de Operaciones', source: 'Referido', status: 'converted', score: 91, ownerId: 'U-001', createdAt: d(-20), updatedAt: d(-7) },
  { id: 'LED-006', firstName: 'Carmen', lastName: 'Reyes', fullName: 'Carmen Reyes', email: 'c.reyes@meditech.mx', company: 'MediTech Salud SA', title: 'Directora de Sistemas', source: 'Google Ads', status: 'new', score: 38, campaignId: 'CMP-003', ownerId: 'U-002', createdAt: d(-1), updatedAt: d(-1) },
]

// ── Employees ─────────────────────────────────────────────────
export const mockEmployees = [
  { id: 'EMP-001', firstName: 'Carlos', lastName: 'Ramírez', fullName: 'Carlos Ramírez', email: 'carlos.ramirez@ether666.app', phone: '+52 55 1000 0001', department: 'Ventas', position: 'Director de Ventas', status: 'active', hireDate: d(-720), salary: 85000, currency: 'MXN', managerId: undefined, avatarInitials: 'CR', avatarColor: '#6C63FF' },
  { id: 'EMP-002', firstName: 'Ana', lastName: 'Martínez', fullName: 'Ana Martínez', email: 'ana.martinez@ether666.app', phone: '+52 55 1000 0002', department: 'Ventas', position: 'Ejecutiva de Ventas Senior', status: 'active', hireDate: d(-365), salary: 55000, currency: 'MXN', managerId: 'EMP-001', avatarInitials: 'AM', avatarColor: '#00D4AA' },
  { id: 'EMP-003', firstName: 'Luis', lastName: 'Torres', fullName: 'Luis Torres', email: 'luis.torres@ether666.app', phone: '+52 55 1000 0003', department: 'Ventas', position: 'Ejecutivo de Ventas', status: 'active', hireDate: d(-240), salary: 45000, currency: 'MXN', managerId: 'EMP-001', avatarInitials: 'LT', avatarColor: '#F59E0B' },
  { id: 'EMP-004', firstName: 'Sofía', lastName: 'Castro', fullName: 'Sofía Castro', email: 'sofia.castro@ether666.app', phone: '+52 55 1000 0004', department: 'Marketing', position: 'Gerente de Marketing', status: 'active', hireDate: d(-480), salary: 70000, currency: 'MXN', managerId: undefined, avatarInitials: 'SC', avatarColor: '#EC4899' },
  { id: 'EMP-005', firstName: 'Héctor', lastName: 'Molina', fullName: 'Héctor Molina', email: 'hector.molina@ether666.app', phone: '+52 55 1000 0005', department: 'Marketing', position: 'Especialista en Marketing Digital', status: 'active', hireDate: d(-180), salary: 42000, currency: 'MXN', managerId: 'EMP-004', avatarInitials: 'HM', avatarColor: '#A855F7' },
  { id: 'EMP-006', firstName: 'Valentina', lastName: 'Cruz', fullName: 'Valentina Cruz', email: 'valentina.cruz@ether666.app', phone: '+52 55 1000 0006', department: 'Finanzas', position: 'Contadora General', status: 'active', hireDate: d(-600), salary: 62000, currency: 'MXN', managerId: undefined, avatarInitials: 'VC', avatarColor: '#22C55E' },
  { id: 'EMP-007', firstName: 'Eduardo', lastName: 'Ríos', fullName: 'Eduardo Ríos', email: 'eduardo.rios@ether666.app', phone: '+52 55 1000 0007', department: 'Tecnología', position: 'CTO', status: 'active', hireDate: d(-900), salary: 95000, currency: 'MXN', managerId: undefined, avatarInitials: 'ER', avatarColor: '#06B6D4' },
  { id: 'EMP-008', firstName: 'Diana', lastName: 'Fuentes', fullName: 'Diana Fuentes', email: 'diana.fuentes@ether666.app', phone: '+52 55 1000 0008', department: 'Recursos Humanos', position: 'HRBP', status: 'active', hireDate: d(-320), salary: 58000, currency: 'MXN', managerId: undefined, avatarInitials: 'DF', avatarColor: '#F97316' },
  { id: 'EMP-009', firstName: 'Marco', lastName: 'Jiménez', fullName: 'Marco Jiménez', email: 'marco.jimenez@ether666.app', phone: '+52 55 1000 0009', department: 'Ventas', position: 'Ejecutiva de Ventas LATAM', status: 'active', hireDate: d(-14), salary: 48000, currency: 'MXN', managerId: 'EMP-001', avatarInitials: 'MJ', avatarColor: '#3B82F6' },
  { id: 'EMP-010', firstName: 'Isabella', lastName: 'Díaz', fullName: 'Isabella Díaz', email: 'isabella.diaz@ether666.app', phone: '+52 55 1000 0010', department: 'Proyectos', position: 'Project Manager', status: 'active', hireDate: d(-420), salary: 68000, currency: 'MXN', managerId: undefined, avatarInitials: 'ID', avatarColor: '#8B5CF6' },
]

// ── Projects ──────────────────────────────────────────────────
export const mockProjects = [
  { id: 'PRJ-001', name: 'Implementación ERP — Grupo Industrial', client: 'Grupo Industrial del Norte', managerId: 'EMP-010', managerName: 'Isabella Díaz', status: 'in_progress', priority: 'high', startDate: d(-60), endDate: d(90), budget: 320000, spent: 145000, currency: 'MXN', completion: 45, team: ['EMP-001', 'EMP-007', 'EMP-010'], description: 'Implementación completa Suite Enterprise ERP' },
  { id: 'PRJ-002', name: 'CRM Migración — TechSolutions', client: 'TechSolutions México', managerId: 'EMP-010', managerName: 'Isabella Díaz', status: 'in_progress', priority: 'medium', startDate: d(-30), endDate: d(60), budget: 95000, spent: 38000, currency: 'MXN', completion: 40, team: ['EMP-002', 'EMP-007'], description: 'Migración de datos y configuración CRM' },
  { id: 'PRJ-003', name: 'Portal B2B — Distribuidora Central', client: 'Distribuidora Central', managerId: 'EMP-007', managerName: 'Eduardo Ríos', status: 'completed', priority: 'medium', startDate: d(-90), endDate: d(-10), budget: 75000, spent: 72000, currency: 'MXN', completion: 100, team: ['EMP-007', 'EMP-003'] },
  { id: 'PRJ-004', name: 'Integración SAT/CFDI — Farmacéutica', client: 'Farmacéutica del Bajío', managerId: 'EMP-010', managerName: 'Isabella Díaz', status: 'at_risk', priority: 'critical', startDate: d(-45), endDate: d(15), budget: 48000, spent: 51000, currency: 'MXN', completion: 70, team: ['EMP-006', 'EMP-007'], description: 'Integración completa con SAT para timbrado CFDI' },
  { id: 'PRJ-005', name: 'App Móvil Ventas', client: 'Interno', managerId: 'EMP-007', managerName: 'Eduardo Ríos', status: 'planning', priority: 'low', startDate: d(30), endDate: d(180), budget: 180000, spent: 0, currency: 'MXN', completion: 5, team: ['EMP-007'], description: 'App móvil para fuerza de ventas en campo' },
]

// ── KPI Metrics ───────────────────────────────────────────────
export const kpiMetrics = {
  revenue: { current: 12400000, previous: 10720000, currency: 'MXN', unit: 'YTD' },
  pipeline: { current: 4200000, previous: 3800000, currency: 'MXN', unit: 'Total' },
  activeAccounts: { current: 48, previous: 45 },
  openOpportunities: { current: 23, previous: 19 },
  winRate: { current: 34.2, previous: 28.7, unit: '%' },
  avgDealSize: { current: 185000, previous: 162000, currency: 'MXN' },
  dso: { current: 38, previous: 45, unit: 'días' },
  customerSatisfaction: { current: 8.2, previous: 7.9, unit: '/10' },
  monthlyLeads: { current: 89, previous: 72 },
  conversionRate: { current: 10.1, previous: 8.4, unit: '%' },
  totalEmployees: { current: 42, previous: 39 },
  openProjects: { current: 12, previous: 10 },
}

// ── Revenue Chart Data ────────────────────────────────────────
export const revenueChartData = [
  { month: 'Jun 24', revenue: 820000, target: 900000, expenses: 510000 },
  { month: 'Jul 24', revenue: 940000, target: 950000, expenses: 530000 },
  { month: 'Ago 24', revenue: 880000, target: 950000, expenses: 520000 },
  { month: 'Sep 24', revenue: 1050000, target: 1000000, expenses: 580000 },
  { month: 'Oct 24', revenue: 1120000, target: 1000000, expenses: 600000 },
  { month: 'Nov 24', revenue: 1380000, target: 1100000, expenses: 640000 },
  { month: 'Dic 24', revenue: 1620000, target: 1200000, expenses: 690000 },
  { month: 'Ene 25', revenue: 980000, target: 1100000, expenses: 580000 },
  { month: 'Feb 25', revenue: 1080000, target: 1150000, expenses: 610000 },
  { month: 'Mar 25', revenue: 1240000, target: 1200000, expenses: 650000 },
  { month: 'Abr 25', revenue: 1190000, target: 1250000, expenses: 680000 },
  { month: 'May 25', revenue: 1100000, target: 1300000, expenses: 700000 },
]

// ── Pipeline by Stage ─────────────────────────────────────────
export const pipelineByStage = [
  { stage: 'Prospección', count: 8, value: 620000, color: '#5C6285' },
  { stage: 'Calificación', count: 6, value: 840000, color: '#3B82F6' },
  { stage: 'Propuesta', count: 5, value: 980000, color: '#F59E0B' },
  { stage: 'Negociación', count: 4, value: 1260000, color: '#A855F7' },
  { stage: 'Cerrado Ganado', count: 9, value: 2100000, color: '#22C55E' },
  { stage: 'Cerrado Perdido', count: 3, value: 380000, color: '#EF4444' },
]

// ── Inventory Items (inline) ──────────────────────────────────
export const mockInventoryItems = [
  { id: 'INV-001', sku: 'SKU-1001', name: 'Servidor Dell PowerEdge R740', category: 'Hardware', unit: 'Pieza', stock: 12, minStock: 5, cost: 48000, location: 'Almacén A', status: 'in_stock' },
  { id: 'INV-002', sku: 'SKU-1002', name: 'Switch Cisco 24 puertos', category: 'Hardware', unit: 'Pieza', stock: 8, minStock: 4, cost: 12000, location: 'Almacén A', status: 'in_stock' },
  { id: 'INV-003', sku: 'SKU-1047', name: 'Licencia Software Pro (anual)', category: 'Software', unit: 'Licencia', stock: 5, minStock: 20, cost: 18000, location: 'Digital', status: 'low_stock' },
  { id: 'INV-004', sku: 'SKU-2001', name: 'Laptop Dell Latitude 5540', category: 'Hardware', unit: 'Pieza', stock: 3, minStock: 5, cost: 28000, location: 'Almacén B', status: 'low_stock' },
  { id: 'INV-005', sku: 'SKU-2002', name: 'Monitor 27" 4K', category: 'Hardware', unit: 'Pieza', stock: 15, minStock: 8, cost: 8500, location: 'Almacén B', status: 'in_stock' },
  { id: 'INV-006', sku: 'SKU-3001', name: 'Licencia Office 365 Business', category: 'Software', unit: 'Licencia/año', stock: 45, minStock: 20, cost: 5400, location: 'Digital', status: 'in_stock' },
  { id: 'INV-007', sku: 'SKU-3002', name: 'Licencia Adobe Creative Cloud', category: 'Software', unit: 'Licencia/año', stock: 0, minStock: 5, cost: 14000, location: 'Digital', status: 'out_of_stock' },
  { id: 'INV-008', sku: 'SKU-4001', name: 'Teclado mecánico Logitech MX', category: 'Accesorios', unit: 'Pieza', stock: 22, minStock: 10, cost: 2800, location: 'Almacén A', status: 'in_stock' },
  { id: 'INV-009', sku: 'SKU-4002', name: 'Headset Jabra Evolve2 65', category: 'Accesorios', unit: 'Pieza', stock: 4, minStock: 8, cost: 4200, location: 'Almacén A', status: 'low_stock' },
  { id: 'INV-010', sku: 'SKU-5001', name: 'Firewall Fortinet 60F', category: 'Seguridad', unit: 'Pieza', stock: 6, minStock: 3, cost: 22000, location: 'Almacén A', status: 'in_stock' },
]

// ── Notifications ─────────────────────────────────────────────
export const mockNotifications = [
  { id: 'N-001', type: 'warning', title: 'Cotización por vencer', message: 'COT-2025-089 vence en 3 días — $389,760 MXN', time: '5 min', read: false, module: 'CPQ' },
  { id: 'N-002', type: 'success', title: 'Pago recibido', message: 'Farmacéutica del Bajío pagó FAC-2025-315', time: '1h', read: false, module: 'Finanzas' },
  { id: 'N-003', type: 'alert', title: 'Stock crítico', message: 'SKU-1047 Licencia Pro con solo 5 unidades', time: '2h', read: false, module: 'Inventario' },
  { id: 'N-004', type: 'info', title: 'Nueva oportunidad asignada', message: 'Logística Expres CDMX — $180,000 MXN', time: '3h', read: true, module: 'CRM' },
  { id: 'N-005', type: 'warning', title: 'Aprobación pendiente', message: 'COT-2025-091 espera tu aprobación (descuento 25%)', time: '4h', read: false, module: 'CPQ' },
  { id: 'N-006', type: 'info', title: 'Proyecto en riesgo', message: 'Integración SAT/CFDI supera presupuesto 6.2%', time: '5h', read: true, module: 'Proyectos' },
]
