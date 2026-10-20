import { Toggle } from '../atoms/Toggle.jsx'
import { useState } from 'react'
export function SettingsPanel(){
  const [notif,setNotif]=useState(true)
  const [backup,setBackup]=useState(false)
  return <div className="glass rounded-[18px] p-4 space-y-4">
    <h3 className="font-semibold">Pengaturan</h3>
    <div className="flex justify-between items-center p-3 bg-white/60 rounded-xl"><span className="text-sm">Notifikasi Email</span><Toggle checked={notif} onChange={setNotif} /></div>
    <div className="flex justify-between items-center p-3 bg-white/60 rounded-xl"><span className="text-sm">Backup Otomatis</span><Toggle checked={backup} onChange={setBackup} /></div>
    <div className="p-3 bg-white/60 rounded-xl"><div className="text-sm font-medium">Bahasa</div><select className="mt-2 w-full p-2 rounded-xl border bg-white"><option>Bahasa Indonesia</option><option>English</option></select></div>
  </div>
}
