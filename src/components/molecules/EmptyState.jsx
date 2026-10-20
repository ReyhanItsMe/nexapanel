export function EmptyState({ title="Tidak ada data", desc="Belum ada data untuk ditampilkan." }){
  return <div className="text-center py-10"><div className="text-slate-400 text-sm">{title}</div><div className="text-xs text-slate-400 mt-1">{desc}</div></div>
}
