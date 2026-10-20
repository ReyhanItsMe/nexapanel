export function Pagination({ page, setPage, totalPages }){
  return <div className="flex items-center gap-2 justify-end mt-4">
    <button disabled={page<=1} onClick={()=>setPage(p=>p-1)} className="px-3 py-1.5 rounded-full glass text-sm disabled:opacity-40">Prev</button>
    <span className="text-sm">Hal {page} dari {totalPages}</span>
    <button disabled={page>=totalPages} onClick={()=>setPage(p=>p+1)} className="px-3 py-1.5 rounded-full bg-indigo-600 text-white text-sm disabled:opacity-40">Next</button>
  </div>
}
