import { databases } from '../../data/databases.js'
export function DatabaseListTemplate(){
  return <div className="space-y-4">
    <h1 className="text-xl font-bold">Databases</h1>
    <div className="glass rounded-[18px] p-4">
      <table className="w-full text-sm">
        <thead><tr className="text-xs text-slate-500"><th className="text-left py-2">Nama</th><th>Type</th><th>Size</th><th>Server</th><th>Status</th></tr></thead>
        <tbody>
          {databases.map(d=>(
            <tr key={d.id} className="border-t border-white/60"><td className="py-3 font-medium">{d.name}</td><td>{d.type}</td><td>{d.size}</td><td>{d.server}</td><td><span className="text-emerald-600 text-xs">● {d.status}</span></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
}
