import { FiServer, FiBox, FiHardDrive, FiUser } from 'react-icons/fi'
import { timeAgo } from '../../utils/formatDate.js'
const icons={ server:FiServer, app:FiBox, backup:FiHardDrive, user:FiUser }
const colors={ server:'bg-blue-50 text-blue-600', app:'bg-violet-50 text-violet-600', backup:'bg-emerald-50 text-emerald-600', user:'bg-pink-50 text-pink-600' }
export function ActivityItem({ title, time, type }){
  const Icon=icons[type]||FiServer
  return <div className="flex gap-3 py-2.5">
    <div className={`w-8 h-8 rounded-full grid place-items-center shrink-0 ${colors[type]}`}><Icon size={14}/></div>
    <div className="flex-1 min-w-0">
      <div className="text-sm leading-tight">{title}</div>
      <div className="text-xs text-slate-400">{timeAgo(time)}</div>
    </div>
    <span className="text-slate-300">›</span>
  </div>
}
