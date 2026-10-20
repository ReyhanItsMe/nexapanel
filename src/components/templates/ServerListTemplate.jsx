import { ServerManagementTable } from '../organisms/ServerManagementTable.jsx'
export function ServerListTemplate(){
  return <div className="space-y-4">
    <div><h1 className="text-xl font-bold">Servers</h1><p className="text-sm text-slate-500">Kelola semua server Anda di satu tempat.</p></div>
    <ServerManagementTable />
  </div>
}
