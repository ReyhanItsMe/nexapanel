import { NavLink } from 'react-router-dom'
import * as FiIcons from 'react-icons/fi'

export function NavigationItem({ path, label, icon, collapsed }){
  const Icon = FiIcons[icon] || FiIcons.FiCircle
  return <NavLink to={path} className={({isActive})=> `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${isActive?'bg-white shadow-sm text-indigo-600 font-medium':'text-slate-600 hover:bg-white/60'}`}>
    <Icon size={18} /> {!collapsed && <span>{label}</span>}
  </NavLink>
}
