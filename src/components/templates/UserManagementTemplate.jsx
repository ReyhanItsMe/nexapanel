import { UserManagementTable } from '../organisms/UserManagementTable.jsx'
export function UserManagementTemplate(){
  return <div className="space-y-4">
    <h1 className="text-xl font-bold">Users</h1>
    <p className="text-sm text-slate-500">Kelola pengguna dan hak akses.</p>
    <UserManagementTable />
  </div>
}
