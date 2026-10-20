import { FiServer, FiGrid, FiDatabase, FiUsers } from 'react-icons/fi'
import { Card } from '../atoms/Card.jsx'

const iconMap = {
  server:{ icon:FiServer, bg:'bg-blue-50 text-blue-600' },
  app:{ icon:FiGrid, bg:'bg-violet-50 text-violet-600' },
  db:{ icon:FiDatabase, bg:'bg-emerald-50 text-emerald-600' },
  user:{ icon:FiUsers, bg:'bg-pink-50 text-pink-600' },
}

/**
 * Metric card molecule.
 * @param {{title:string, value:number|string, delta:string, variant:string, trend:number[]}} props
 */
export function MetricCard({ title, value, delta, variant='server', trend=[] }){
  const cfg=iconMap[variant]||iconMap.server
  const Icon=cfg.icon
  const trendPath = trend.map((v,i)=> 'L ' + ((i/(trend.length-1))*100) + ' ' + (30-v*0.55)).join(' ')
  const fillColor = variant==='server'?'#dbeafe':variant==='app'?'#ede9fe':variant==='db'?'#d1fae5':'#fce7f3'
  const strokeColor = variant==='server'?'#3b82f6':variant==='app'?'#8b5cf6':variant==='db'?'#10b981':'#ec4899'
  return <Card className="p-4 relative overflow-hidden">
    <div className="flex justify-between items-start">
      <div className={`w-9 h-9 rounded-xl grid place-items-center ${cfg.bg}`}><Icon /></div>
      <button className="text-slate-400">···</button>
    </div>
    <div className="mt-3 text-xs text-slate-500">{title}</div>
    <div className="text-2xl font-bold mt-1">{value}</div>
    <div className="text-xs text-emerald-600 mt-1">↑ {delta} dari kemarin</div>
    <svg className="absolute bottom-0 left-0 w-full h-10 opacity-60" viewBox="0 0 100 30" preserveAspectRatio="none">
      <path d={'M0 25 ' + trendPath + ' L 100 30 L 0 30 Z'} fill={fillColor} />
      <path d={'M0 20 ' + trendPath} fill="none" stroke={strokeColor} strokeWidth="1.5" />
    </svg>
  </Card>
}
