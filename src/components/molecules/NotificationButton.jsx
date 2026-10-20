import { FiBell } from 'react-icons/fi'
import { useState } from 'react'
import { notifications } from '../../data/notifications.js'
export function NotificationButton(){
  const [open,setOpen]=useState(false)
  return <div className="relative">
    <button onClick={()=>setOpen(!open)} className="w-9 h-9 grid place-items-center rounded-full glass relative">
      <FiBell className="text-slate-600" />
      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white" />
    </button>
    {open && <div className="absolute right-0 mt-2 w-80 glass-strong rounded-2xl shadow-lg p-3 z-50">
      <div className="font-semibold mb-2">Notifikasi</div>
      <div className="space-y-2">
        {notifications.map(n=>(
          <div key={n.id} className="p-3 bg-white/70 rounded-xl">
            <div className="text-sm font-medium">{n.title}</div>
            <div className="text-xs text-slate-500">{n.desc}</div>
            <div className="text-[11px] text-slate-400 mt-1">{n.time}</div>
          </div>
        ))}
      </div>
    </div>}
  </div>
}
