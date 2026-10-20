import { notifications } from '../../data/notifications.js'
export function NotificationCenter(){
  return <div className="glass rounded-[18px] p-4">
    <h3 className="font-semibold mb-3">Pusat Notifikasi</h3>
    <div className="space-y-2">
      {notifications.map(n=>(
        <div key={n.id} className="p-3 bg-white rounded-xl flex justify-between">
          <div><div className="text-sm font-medium">{n.title}</div><div className="text-xs text-slate-500">{n.desc}</div></div>
          {n.unread && <span className="w-2 h-2 bg-indigo-600 rounded-full self-center" />}
        </div>
      ))}
    </div>
  </div>
}
