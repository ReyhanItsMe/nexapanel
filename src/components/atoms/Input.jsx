/**
 * Text input atom.
 */
export function Input({ className='', ...props }){
  return <input className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white/70 backdrop-blur outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 text-sm ${className}`} {...props} />
}
