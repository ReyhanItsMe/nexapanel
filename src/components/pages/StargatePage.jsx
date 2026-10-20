export function StargatePage(){
  return <div className="glass p-6 rounded-[18px]">
    <h1 className="text-xl font-bold">Stargate</h1>
    <p className="text-sm text-slate-500 mt-1">Fitur deployment dan tunneling — simulasi demo.</p>
    <div className="mt-4 p-4 bg-white/60 rounded-xl">
      <div className="text-sm font-medium">Tunnel Status</div>
      <div className="text-xs text-slate-500">Tidak ada tunnel aktif. Buat tunnel baru untuk menghubungkan layanan Anda.</div>
      <button className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-full text-sm">Buat Tunnel</button>
    </div>
  </div>
}
