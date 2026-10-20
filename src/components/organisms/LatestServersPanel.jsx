import { FiChevronRight, FiServer, FiCloud, FiGlobe } from 'react-icons/fi'
import { FaGamepad, FaRobot } from 'react-icons/fa'
import { servers } from '../../data/servers.js'
import { Link } from 'react-router-dom'

const iconMap = { server: FiServer, cloud: FiCloud, game: FaGamepad, globe: FiGlobe, bot: FaRobot }

/**
 * Compact list of the most recent servers.
 * @returns {import('react').ReactElement}
 */
export function LatestServersPanel(){
  return <div className="glass rounded-[18px] p-5">
    <h3 className="font-semibold mb-3">Server Terakhir</h3>
    <ul className="space-y-1">
      {servers.map(s=>{
        const Icon = iconMap[s.icon] || FiServer
        return <li key={s.id}>
          <Link to={`/servers/${s.id}`} className="flex items-center gap-3 py-2 px-2 rounded-xl hover:bg-white/70 transition">
            <span className="w-8 h-8 rounded-lg bg-indigo-50 grid place-items-center text-indigo-600 shrink-0"><Icon size={15}/></span>
            <span className="flex-1 min-w-0">
              <span className="block text-sm font-medium truncate">{s.name}</span>
              <span className="block text-[11px] text-emerald-600">● Online</span>
            </span>
            <FiChevronRight className="text-slate-300 shrink-0" />
          </Link>
        </li>
      })}
    </ul>
  </div>
}
