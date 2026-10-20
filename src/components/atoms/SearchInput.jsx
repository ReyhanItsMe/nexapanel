import { FiSearch } from 'react-icons/fi'
/**
 * Search input with icon.
 */
export function SearchInput({ value, onChange, placeholder="Cari server, aplikasi, atau pengguna...", ...rest }){
  return <div className="relative flex-1">
    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
    <input value={value} onChange={onChange} placeholder={placeholder} className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/80 border border-white/60 shadow-sm text-sm outline-none focus:ring-2 focus:ring-indigo-100" {...rest}/>
    <span className="hidden md:inline absolute right-2 top-1/2 -translate-y-1/2 text-[11px] px-2 py-1 bg-white border rounded-full text-slate-500 shadow-sm">Ctrl + K</span>
  </div>
}
