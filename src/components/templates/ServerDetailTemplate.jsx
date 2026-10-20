import { useParams } from 'react-router-dom'
import { servers } from '../../data/servers.js'
import { Card } from '../atoms/Card.jsx'
import { Badge } from '../atoms/Badge.jsx'
import { ProgressBar } from '../atoms/ProgressBar.jsx'

export function ServerDetailTemplate(){
  const { serverId }=useParams()
  const server=servers.find(s=>s.id===serverId)
  if(!server) return <div className="glass p-6 rounded-2xl">Server tidak ditemukan</div>
  return <div className="space-y-4">
    <div className="flex justify-between items-center">
      <div><h1 className="text-xl font-bold">{server.name}</h1><p className="text-sm text-slate-500">{server.ip} · {server.specs}</p></div>
      <Badge variant="success">Online</Badge>
    </div>
    <div className="grid md:grid-cols-3 gap-4">
      <Card className="p-4"><div className="text-sm text-slate-500">CPU</div><div className="text-2xl font-bold mt-1">{server.cpu}%</div><ProgressBar value={server.cpu} color="bg-blue-500" /></Card>
      <Card className="p-4"><div className="text-sm text-slate-500">RAM</div><div className="text-2xl font-bold mt-1">{server.ram}%</div><ProgressBar value={server.ram} color="bg-violet-500" /></Card>
      <Card className="p-4"><div className="text-sm text-slate-500">Storage</div><div className="text-2xl font-bold mt-1">{server.storage}%</div><ProgressBar value={server.storage} color="bg-emerald-500" /></Card>
    </div>
    <Card className="p-4">
      <h3 className="font-semibold">Informasi Detail</h3>
      <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
        <div><span className="text-slate-500">Region</span><div className="font-medium">{server.region}</div></div>
        <div><span className="text-slate-500">IP Address</span><div className="font-medium">{server.ip}</div></div>
        <div><span className="text-slate-500">Status</span><div className="font-medium capitalize">{server.status}</div></div>
        <div><span className="text-slate-500">Spesifikasi</span><div className="font-medium">{server.specs}</div></div>
      </div>
    </Card>
  </div>
}
