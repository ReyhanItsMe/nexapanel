import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { resourceHistory } from '../../data/resourceUsage.js'

/**
 * Seven-day CPU / RAM / storage usage chart.
 * @returns {import('react').ReactElement}
 */
export function ResourceUsageChart(){
  return <div className="glass rounded-[18px] p-5">
    <div className="flex items-center justify-between gap-2 mb-1">
      <h3 className="font-semibold whitespace-nowrap">Penggunaan Resource</h3>
      <select aria-label="Rentang waktu" className="text-xs bg-white/80 border border-white rounded-full px-3 py-1.5 shrink-0">
        <option>7 Hari Terakhir</option>
        <option>30 Hari Terakhir</option>
      </select>
    </div>
    <div className="flex flex-wrap gap-3 text-[11px] text-slate-500 mb-2">
      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#3b82f6]" />CPU</span>
      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#8b5cf6]" />RAM</span>
      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#06d6a0]" />Storage</span>
    </div>
    <div className="h-[220px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={resourceHistory} margin={{ top:6, right:6, left:-18, bottom:0 }}>
          <defs>
            <linearGradient id="cpuFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3b82f6" stopOpacity={0.25}/><stop offset="100%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient>
            <linearGradient id="ramFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.2}/><stop offset="100%" stopColor="#8b5cf6" stopOpacity={0}/></linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#eef2f7" />
          <XAxis dataKey="date" tick={{fontSize:10, fill:'#94a3b8'}} axisLine={false} tickLine={false} />
          <YAxis domain={[0,100]} ticks={[0,25,50,75,100]} tick={{fontSize:10, fill:'#94a3b8'}} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius:12, border:'1px solid #e2e8f0', fontSize:12 }} />
          <Area type="monotone" dataKey="cpu" stroke="#3b82f6" strokeWidth={2} fill="url(#cpuFill)" />
          <Area type="monotone" dataKey="ram" stroke="#8b5cf6" strokeWidth={2} fill="url(#ramFill)" />
          <Area type="monotone" dataKey="storage" stroke="#06d6a0" strokeWidth={2} fill="transparent" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
}
