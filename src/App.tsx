import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from '@/context/AppContext'
import MainLayout from '@/components/layout/MainLayout'
import Dashboard360 from '@/modules/dashboard/Dashboard360'
import View360 from '@/modules/view360/View360'
import CRMDashboard from '@/modules/crm/CRMDashboard'
import SalesDashboard from '@/modules/sales/SalesDashboard'
import CPQModule from '@/modules/cpq/CPQModule'
import MarketingModule from '@/modules/marketing/MarketingModule'
import FinanceModule from '@/modules/finance/FinanceModule'
import InventoryModule from '@/modules/inventory/InventoryModule'
import HRModule from '@/modules/hr/HRModule'
import ProjectsModule from '@/modules/projects/ProjectsModule'
import AIModule from '@/modules/ai/AIModule'
import SettingsModule from '@/modules/settings/SettingsModule'
import DocumentationModule from '@/modules/docs/DocumentationModule'
import AppBuilder from '@/modules/builder/AppBuilder'

export default function App() {
  return (
    <AppProvider>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard360 />} />
          <Route path="/360" element={<View360 />} />
          <Route path="/crm/*" element={<CRMDashboard />} />
          <Route path="/sales/*" element={<SalesDashboard />} />
          <Route path="/cpq/*" element={<CPQModule />} />
          <Route path="/marketing/*" element={<MarketingModule />} />
          <Route path="/finance/*" element={<FinanceModule />} />
          <Route path="/inventory/*" element={<InventoryModule />} />
          <Route path="/hr/*" element={<HRModule />} />
          <Route path="/projects/*" element={<ProjectsModule />} />
          <Route path="/ai/*" element={<AIModule />} />
          <Route path="/settings/*" element={<SettingsModule />} />
          <Route path="/docs/*" element={<DocumentationModule />} />
          <Route path="/builder/*" element={<AppBuilder />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </AppProvider>
  )
}
