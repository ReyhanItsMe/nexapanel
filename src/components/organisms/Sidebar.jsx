import { NAV_ITEMS } from '../../constants/routes.js'
import { NavigationItem } from '../molecules/NavigationItem.jsx'
import { FiChevronLeft, FiZap } from 'react-icons/fi'
import { useContext } from 'react'
import { SidebarContext } from '../../contexts/SidebarContext.jsx'

/**
 * Sidebar organism.
 */
export function Sidebar(){
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useContext(SidebarContext)
  return <>
    {/* overlay mobile */}
    {mobileOpen && <div onClick={()=>setMobileOpen(false)} className="fixed inset-0 bg-black/20 z-30 lg:hidden" />}
    <aside className={`fixed top-0 left-0 h-full z-40 transition-all duration-300 flex flex-col p-3 ${collapsed?'w-[76px]':'w-[272px]'} ${mobileOpen?'translate-x-0':'-translate-x-full lg:translate-x-0'}`}>
      <div className="glass-strong rounded-[22px] flex flex-col h-full overflow-hidden shadow-md">
        <div className="p-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 grid place-items-center text-white font-bold">N</div>
          {!collapsed && <div className="flex-1"><div className="font-bold text-slate-900">NexaPanel</div><div className="text-[11px] text-slate-400">v1.0.0</div></div>}
          <button onClick={()=>setCollapsed(!collapsed)} className="hidden lg:grid w-7 h-7 place-items-center rounded-full glass"><FiChevronLeft className={`transition ${collapsed?'rotate-180':''}`} /></button>
        </div>
        <nav className="flex-1 px-2 space-y-1 overflow-y-auto scrollbar-thin">
          {NAV_ITEMS.map(item=>(
            <div key={item.path} onClick={()=>setMobileOpen(false)}>
              <NavigationItem {...item} collapsed={collapsed} />
            </div>
          ))}
        </nav>
        {!collapsed && <div className="p-3">
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-2xl p-4">
            <div className="w-8 h-8 rounded-xl bg-white shadow grid place-items-center"><FiZap className="text-indigo-600"/></div>
            <div className="font-semibold text-sm mt-3">Upgrade to Pro</div>
            <div className="text-xs text-slate-500 mt-1">Dapatkan fitur premium dan akses tanpa batas.</div>
            <button className="mt-3 w-full bg-indigo-600 text-white text-sm py-2 rounded-full">Upgrade Sekarang →</button>
          </div>
        </div>}
        <div className="p-2 text-[11px] text-slate-400 text-center">© 2025 NexaPanel</div>
      </div>
    </aside>
  </>
}
