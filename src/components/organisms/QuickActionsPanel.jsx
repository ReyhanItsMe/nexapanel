import { FiPlus, FiBox, FiCloud, FiUsers } from 'react-icons/fi'
import { useContext } from 'react'
import { ToastContext } from '../../contexts/ToastContext.jsx'

export function QuickActionsPanel(){
  const { push } = useContext(ToastContext)
  const actions=[
    { icon:FiPlus, label:'Buat Server' },
    { icon:FiBox, label:'Install Aplikasi' },
    { icon:FiCloud, label:'Backup' },
    { icon:FiUsers, label:'Kelola Pengguna' },
  ]
  return <div className="glass rounded-[18px] p-4">
    <h3 className="font-semibold mb-2">Quick Actions</h3>
    <div className="grid grid-cols-2 gap-2">
      {actions.map(a=>(
        <button key={a.label} onClick={()=>push(`${a.label} — aksi simulasi`)} className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-white/70 transition">
          <span className="w-9 h-9 rounded-xl bg-white shadow grid place-items-center text-indigo-600"><a.icon/></span>
          <span className="text-xs">{a.label}</span>
        </button>
      ))}
    </div>
  </div>
}
