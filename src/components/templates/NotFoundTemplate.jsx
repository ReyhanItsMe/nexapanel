import { Link } from 'react-router-dom'
export function NotFoundTemplate(){
  return <div className="min-h-[60vh] grid place-items-center text-center">
    <div className="glass p-8 rounded-2xl">
      <div className="text-6xl font-bold text-slate-200">404</div>
      <h2 className="font-semibold mt-2">Halaman tidak ditemukan</h2>
      <p className="text-sm text-slate-500 mt-1">URL yang Anda tuju tidak tersedia.</p>
      <Link to="/dashboard" className="inline-block mt-4 px-6 py-2 bg-indigo-600 text-white rounded-full text-sm">Kembali ke Dashboard</Link>
    </div>
  </div>
}
