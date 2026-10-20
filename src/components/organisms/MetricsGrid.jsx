import { MetricCard } from '../molecules/MetricCard.jsx'
export function MetricsGrid(){
  return <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
    <MetricCard title="Total Server" value="5" delta="2" variant="server" trend={[10,18,15,22,18,26,30]} />
    <MetricCard title="Total Aplikasi" value="8" delta="1" variant="app" trend={[12,20,18,14,22,20,28]} />
    <MetricCard title="Total Database" value="6" delta="0" variant="db" trend={[8,15,12,20,14,18,24]} />
    <MetricCard title="Total Pengguna" value="12" delta="3" variant="user" trend={[10,16,12,18,14,20,26]} />
  </div>
}
