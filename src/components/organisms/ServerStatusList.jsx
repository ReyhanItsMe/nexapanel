import { Badge } from '../atoms/Badge.jsx'
import { ProgressBar } from '../atoms/ProgressBar.jsx'
import { FiServer, FiCloud, FiGlobe, FiChevronRight } from 'react-icons/fi'
import { FaGamepad, FaRobot } from 'react-icons/fa'
import { servers } from '../../data/servers.js'

const iconMap = { server: FiServer, cloud: FiCloud, game: FaGamepad, globe: FiGlobe, bot: FaRobot }

/**
 * Aggregated server status list with CPU usage per server.
 * @returns {import('react').ReactElement}
 */
export function ServerStatusList(){
  return <div className="glass rounded-[18px] p-5">
    <div className="flex items-baseline justify-between mb-4">
      <h3 className="font-semibold">Status Server</h3>
      <span className="text-xs text-slate-400">Semua server aktif</span>
    </div>
    <ul className="divide-y divide-slate-100/80">
      {servers.map(s=>{
        const Icon = iconMap[s.icon] || FiServer
        return <li key={s.id} className="flex items-center gap-2.5 py-3">
          <div className="w-10 h-10 shrink-0 rounded-xl bg-white shadow-sm border border-white grid place-items-center text-indigo-600"><Icon size={18}/></div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium truncate">{s.name}</div>
            <div className="text-[11px] text-slate-400 truncate">{s.specs}</div>
          </div>
          <div className="shrink-0"><Badge variant="online" className="px-2 py-0.5 text-[10px]">Online</Badge></div>
          <div className="hidden md:flex items-center gap-1.5 w-12 xl:w-20 2xl:w-24 shrink-0">
            <ProgressBar value={s.cpu} />
            <span className="hidden 2xl:inline text-xs text-slate-500 tabular-nums w-8 text-right">{s.cpu}%</span>
          </div>
          <a href={`/servers/${s.id}`} aria-label={`Detail ${s.name}`} className="hidden 2xl:block text-slate-300 hover:text-slate-500"><FiChevronRight size={16}/></a>
        </li>
      })}
    </ul>
  </div>
}
