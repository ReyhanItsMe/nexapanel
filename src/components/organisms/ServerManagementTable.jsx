import { servers } from '../../data/servers.js'
import { Badge } from '../atoms/Badge.jsx'
import { useSearch } from '../../hooks/useSearch.js'
import { useState, useContext } from 'react'
import { Pagination } from '../molecules/Pagination.jsx'
import { ToastContext } from '../../contexts/ToastContext.jsx'
import { ConfirmDialog } from '../molecules/ConfirmDialog.jsx'

export function ServerManagementTable(){
  const { query,setQuery,filtered } = useSearch(servers, ['name','ip'])
  const [page,setPage]=useState(1)
  const [sortAsc,setSortAsc]=useState(true)
  const [confirm,setConfirm]=useState(null)
  const { push } = useContext(ToastContext)
  const sorted=[...filtered].sort((a,b)=> sortAsc? a.name.localeCompare(b.name): b.name.localeCompare(a.name))
  const perPage=5
  const totalPages=Math.ceil(sorted.length/perPage)
  const pageData=sorted.slice((page-1)*perPage, page*perPage)
  return <div className="glass rounded-[18px] p-4">
    <div className="flex flex-wrap gap-2 justify-between items-center mb-3">
      <h3 className="font-semibold">Daftar Server</h3>
      <div className="flex gap-2">
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari server..." className="px-3 py-2 rounded-full bg-white border text-sm" />
        <button onClick={()=>setSortAsc(!sortAsc)} className="px-3 py-2 rounded-full glass text-sm">{sortAsc?'A → Z':'Z → A'}</button>
        <button onClick={()=>push('Server baru — simulasi')} className="px-4 py-2 rounded-full bg-indigo-600 text-white text-sm">+ Buat Server</button>
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="text-xs text-slate-500"><th className="text-left py-2">Nama</th><th className="text-left">IP</th><th className="text-left">Spesifikasi</th><th>Status</th><th>Aksi</th></tr></thead>
        <tbody>
          {pageData.map(s=>(
            <tr key={s.id} className="border-t border-white/60">
              <td className="py-3 font-medium">{s.name}</td><td className="text-slate-500">{s.ip}</td><td className="text-slate-500">{s.specs}</td>
              <td><Badge variant="success">Online</Badge></td>
              <td className="flex gap-1 py-2">
                <a href={`/servers/${s.id}`} className="px-2 py-1 rounded-full bg-white text-xs border">Detail</a>
                <button onClick={()=>push(`Restart ${s.name} — simulasi`)} className="px-2 py-1 rounded-full glass text-xs">Restart</button>
                <button onClick={()=>setConfirm(s)} className="px-2 py-1 rounded-full bg-rose-50 text-rose-600 text-xs">Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    <ConfirmDialog open={!!confirm} title={`Hapus ${confirm?.name}?`} desc="Tindakan ini tidak dapat dibatalkan (simulasi)." onCancel={()=>setConfirm(null)} onConfirm={()=>{ setConfirm(null); push('Dihapus — simulasi'); }} />
  </div>
}
