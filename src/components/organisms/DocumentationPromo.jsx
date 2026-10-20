import { FiArrowRight, FiServer, FiDatabase } from 'react-icons/fi'

/**
 * Documentation call-to-action card with a CSS-only stacked-server illustration.
 * @returns {import('react').ReactElement}
 */
export function DocumentationPromo(){
  return <div className="glass rounded-[18px] p-5 flex items-center gap-4 bg-gradient-to-br from-white to-indigo-50/60">
    <div className="flex-1 min-w-0">
      <h4 className="font-semibold text-sm">Kelola server kamu lebih mudah dan cepat</h4>
      <p className="text-xs text-slate-500 mt-1">Gunakan panel modern untuk mengelola server, aplikasi, dan database kamu dengan efisien.</p>
      <a href="/dashboard" className="mt-3 inline-flex items-center gap-1 text-xs bg-indigo-600 text-white px-4 py-2 rounded-full hover:bg-indigo-700 transition">Lihat Dokumentasi <FiArrowRight size={12}/></a>
    </div>
    <div className="w-24 h-24 shrink-0 rounded-2xl bg-gradient-to-br from-indigo-100 via-indigo-200 to-blue-200 shadow-inner relative overflow-hidden" aria-hidden="true">
      <div className="absolute left-4 top-5 w-16 h-6 rounded-md bg-indigo-500/90 shadow-md" />
      <div className="absolute left-5 top-9 w-16 h-6 rounded-md bg-indigo-400/90 shadow-md" />
      <div className="absolute left-6 top-[52px] w-16 h-6 rounded-md bg-indigo-300/90 shadow-md" />
      <div className="absolute right-2 top-2 opacity-70">
        <FiServer size={14} className="text-indigo-700" />
        <FiDatabase size={14} className="text-indigo-700 mt-1" />
      </div>
    </div>
  </div>
}
