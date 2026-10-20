import { ActivityItem } from '../molecules/ActivityItem.jsx'
import { activities } from '../../data/activities.js'
export function RecentActivityPanel(){
  return <div className="glass rounded-[18px] p-4">
    <div className="flex justify-between items-center mb-2"><h3 className="font-semibold">Aktivitas Terbaru</h3><a className="text-xs text-indigo-600">Lihat semua →</a></div>
    <div className="divide-y divide-slate-100">
      {activities.map(a=> <ActivityItem key={a.id} {...a} />)}
    </div>
  </div>
}
