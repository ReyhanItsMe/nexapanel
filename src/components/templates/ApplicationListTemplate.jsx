import { applications } from '../../data/applications.js'
import { useSearch } from '../../hooks/useSearch.js'
import { Badge } from '../atoms/Badge.jsx'

export function ApplicationListTemplate(){
  const { query,setQuery,filtered } = useSearch(applications, ['name','domain'])
  return <div className="space-y-4">
    <div className="flex justify-between items-center"><h1 className="text-xl font-bold">Applications</h1><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari aplikasi..." className="px-4 py-2 rounded-full bg-white border text-sm" /></div>
    <div className="glass rounded-[18px] p-4 overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="text-slate-500 text-xs"><th className="text-left py-2">Nama</th><th>Versi</th><th>Server</th><th>Domain</th><th>Status</th></tr></thead>
        <tbody>
          {filtered.map(a=>(
            <tr key={a.id} className="border-t border-white/60"><td className="py-3 font-medium">{a.name}</td><td>{a.version}</td><td>{a.server}</td><td className="text-slate-500">{a.domain}</td><td><Badge variant={a.status==='running'?'success':'warning'}>{a.status}</Badge></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
}
