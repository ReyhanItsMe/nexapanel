import { Outlet } from 'react-router-dom'
import { Sidebar } from '../../components/organisms/Sidebar.jsx'
import { Topbar } from '../../components/organisms/Topbar.jsx'
import { useState, useContext } from 'react'
import { SidebarContext } from '../../contexts/SidebarContext.jsx'

/**
 * Application shell: sidebar, topbar and routed content area.
 * @returns {import('react').ReactElement}
 */
export function MainLayout(){
  const [search,setSearch]=useState('')
  const { collapsed } = useContext(SidebarContext)
  return <div className="min-h-screen bg-[var(--color-bg)]">
    <div className="pointer-events-none fixed inset-0 -z-10" style={{background:'radial-gradient(1200px 600px at 10% -10%, #e2e9ff 0%, transparent 60%), radial-gradient(900px 500px at 90% 0%, #efe4ff 0%, transparent 55%), linear-gradient(180deg,#eef3ff 0%, #f6f9ff 100%)'}} />
    <Sidebar />
    <div className={`transition-all duration-300 ${collapsed?'lg:pl-[76px]':'lg:pl-[272px]'}`}>
      <Topbar searchValue={search} onSearchChange={setSearch} />
      <main className="px-4 lg:px-6 pb-8 min-w-0">
        <Outlet context={{search}} />
      </main>
    </div>
  </div>
}
