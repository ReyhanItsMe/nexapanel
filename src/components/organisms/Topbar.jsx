import { SearchBar } from '../molecules/SearchBar.jsx'
import { NotificationButton } from '../molecules/NotificationButton.jsx'
import { UserProfileMenu } from '../molecules/UserProfileMenu.jsx'
import { FiMenu, FiMoon, FiSun } from 'react-icons/fi'
import { useContext, useEffect } from 'react'
import { SidebarContext } from '../../contexts/SidebarContext.jsx'
import { ThemeContext } from '../../contexts/ThemeContext.jsx'

export function Topbar({ searchValue, onSearchChange }){
  const { setMobileOpen } = useContext(SidebarContext)
  const { theme, toggle } = useContext(ThemeContext)
  useEffect(()=>{
    const handler=(e)=>{ if((e.ctrlKey||e.metaKey)&& e.key.toLowerCase()==='k'){ e.preventDefault(); document.getElementById('global-search')?.focus() } }
    window.addEventListener('keydown', handler); return ()=>window.removeEventListener('keydown', handler)
  },[])
  return <div className="sticky top-0 z-20 flex items-center gap-3 px-4 lg:px-6 py-3">
    <button onClick={()=>setMobileOpen(true)} className="lg:hidden w-9 h-9 grid place-items-center glass rounded-xl"><FiMenu/></button>
    <div className="flex-1 flex justify-center">
      <div className="w-full max-w-[560px] glass rounded-full px-2 py-1.5 flex items-center shadow-sm">
        <SearchBar value={searchValue} onChange={onSearchChange} />
      </div>
    </div>
    <NotificationButton />
    <button onClick={toggle} className="w-9 h-9 grid place-items-center rounded-full glass">
      {theme==='dark'?<FiSun/>:<FiMoon/>}
    </button>
    <UserProfileMenu />
  </div>
}
