/**
 * Quick action button.
 */
export function QuickActionButton({ icon:Icon, label, onClick }){
  return <button onClick={onClick} className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-white/70 transition">
    <span className="w-10 h-10 rounded-xl bg-white shadow-sm grid place-items-center text-indigo-600"><Icon /></span>
    <span className="text-xs text-slate-700 text-center">{label}</span>
  </button>
}
