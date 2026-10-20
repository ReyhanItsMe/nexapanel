import { MetricsGrid } from '../organisms/MetricsGrid.jsx'
import { ServerStatusList } from '../organisms/ServerStatusList.jsx'
import { ResourceUsageChart } from '../organisms/ResourceUsageChart.jsx'
import { RecentActivityPanel } from '../organisms/RecentActivityPanel.jsx'
import { LatestServersPanel } from '../organisms/LatestServersPanel.jsx'
import { QuickActionsPanel } from '../organisms/QuickActionsPanel.jsx'
import { DocumentationPromo } from '../organisms/DocumentationPromo.jsx'
import { DashboardHeader } from '../organisms/DashboardHeader.jsx'

/**
 * Dashboard template: three-column responsive overview layout.
 * Column 1 — server status & documentation promo,
 * Column 2 — resource usage chart & recent activity,
 * Column 3 — contextual panels (latest servers, quick actions, quote).
 * @returns {import('react').ReactElement}
 */
export function DashboardTemplate(){
  return <div className="space-y-4">
    <DashboardHeader />
    <MetricsGrid />
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-[1.15fr_1fr_0.85fr] gap-4 items-start">
      <div className="space-y-4 min-w-0">
        <ServerStatusList />
        <DocumentationPromo />
      </div>
      <div className="space-y-4 min-w-0">
        <ResourceUsageChart />
        <RecentActivityPanel />
      </div>
      <div className="space-y-4 min-w-0">
        <LatestServersPanel />
        <QuickActionsPanel />
        <QuoteCard />
      </div>
    </div>
  </div>
}

/**
 * Motivational quote card used in the dashboard side column.
 * @returns {import('react').ReactElement}
 */
function QuoteCard(){
  return <div className="glass rounded-[18px] p-5 bg-gradient-to-br from-white to-indigo-50/40">
    <div className="text-2xl text-indigo-300 leading-none">“</div>
    <p className="text-sm text-slate-600 italic mt-1">Teknologi bukan hanya tentang alat, tapi tentang bagaimana kita membuat hidup lebih mudah.</p>
    <div className="text-xs text-slate-500 mt-2">— Reyy</div>
  </div>
}
