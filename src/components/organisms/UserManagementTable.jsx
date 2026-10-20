import { users } from '../../data/users.js'
import { Badge } from '../atoms/Badge.jsx'
import { useSearch } from '../../hooks/useSearch.js'
import { useState } from 'react'
import { Pagination } from '../molecules/Pagination.jsx'

export function UserManagementTable(){
  const { query, setQuery, filtered } = useSearch(users, ['name','email','role'])
  const [page,setPage]=useState(1)
  const perPage=4
  const totalPages=Math.ceil(filtered.length/perPage)
  const pageData=filtered.slice((page-1)*perPage, page*perPage)
  return <div className="glass rounded-[18px] p-4">
    <div className="flex justify-between items-center mb-3">
      <h3 className="font-semibold">Manajemen Pengguna</h3>
      <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari pengguna..." className="px-3 py-2 rounded-full bg-white border text-sm w-48" />
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="text-slate-500 text-xs"><th className="text-left py-2">Nama</th><th className="text-left">Email</th><th className="text-left">Role</th><th className="text-left">Status</th><th></th></tr></thead>
        <tbody>
          {pageData.map(u=>(
            <tr key={u.id} className="border-t border-white/60">
              <td className="py-3 flex items-center gap-2"><img src={u.avatar} className="w-8 h-8 rounded-full" /><span className="font-medium">{u.name}</span></td>
              <td className="text-slate-500">{u.email}</td><td>{u.role}</td><td><Badge variant={u.status==='Aktif'?'success':'warning'}>{u.status}</Badge></td>
              <td><button className="text-indigo-600 text-xs">Kelola</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <Pagination page={page} setPage={setPage} totalPages={totalPages} />
  </div>
}
