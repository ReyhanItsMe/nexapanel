/**
 * Badge atom.
 */
export function Badge({ children, variant='default', className='' }){
  const m={ default:"bg-slate-100 text-slate-700", success:"bg-emerald-50 text-emerald-700 border border-emerald-100", warning:"bg-amber-50 text-amber-700", danger:"bg-rose-50 text-rose-700", online:"bg-emerald-50 text-emerald-600 border border-emerald-200" }
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${m[variant]||m.default} ${className}`}>{children}</span>
}
