import { backups } from '../../data/backups.js'
import { Badge } from '../atoms/Badge.jsx'
export function BackupManagementTemplate(){
  return <div className="space-y-4">
    <h1 className="text-xl font-bold">Backups</h1>
    <div className="glass rounded-[18px] p-4">
      <table className="w-full text-sm">
        <thead><tr className="text-xs text-slate-500"><th className="text-left py-2">Server</th><th>Tanggal</th><th>Ukuran</th><th>Tipe</th><th>Status</th></tr></thead>
        <tbody>
          {backups.map(b=>(
            <tr key={b.id} className="border-t border-white/60"><td className="py-3 font-medium">{b.server}</td><td className="text-slate-500">{b.date}</td><td>{b.size}</td><td>{b.type}</td><td><Badge variant={b.status==='Selesai'?'success':'danger'}>{b.status}</Badge></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
}
