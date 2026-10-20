export function StatusIndicator({ status='online' }){
  const map={ online:'bg-emerald-500', offline:'bg-rose-500', maintenance:'bg-amber-500' }
  return <span className="inline-flex items-center gap-1.5 text-xs">
    <span className={`w-2 h-2 rounded-full ${map[status]||map.online}`} /> <span className="capitalize">{status}</span>
  </span>
}
