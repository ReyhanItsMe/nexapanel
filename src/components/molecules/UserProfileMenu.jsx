import { Avatar } from '../atoms/Avatar.jsx'
import { useState } from 'react'
import { FiChevronDown, FiLogOut, FiSettings, FiUser } from 'react-icons/fi'

export function UserProfileMenu(){
  const [open,setOpen]=useState(false)
  return <div className="relative">
    <button onClick={()=>setOpen(!open)} className="flex items-center gap-2 glass px-2 py-1.5 rounded-full">
      <Avatar src="https://i.pravatar.cc/100?img=11" size={30} />
      <span className="hidden md:block text-left leading-tight">
        <div className="text-sm font-semibold">Reyy</div><div className="text-[11px] text-slate-500">Administrator</div>
      </span>
      <FiChevronDown className="text-slate-400" />
    </button>
    {open && <div className="absolute right-0 mt-2 w-56 glass-strong rounded-2xl shadow-lg p-2 z-50">
      <div className="px-3 py-2"><div className="font-semibold text-sm">Reyy</div><div className="text-xs text-slate-500">reyy@nexapanel.id</div></div>
      <hr className="my-1 border-slate-200/60"/>
      <button className="w-full text-left px-3 py-2 hover:bg-white rounded-xl text-sm flex items-center gap-2"><FiUser/> Profil</button>
      <button className="w-full text-left px-3 py-2 hover:bg-white rounded-xl text-sm flex items-center gap-2"><FiSettings/> Pengaturan</button>
      <button className="w-full text-left px-3 py-2 hover:bg-white rounded-xl text-sm flex items-center gap-2"><FiLogOut/> Keluar</button>
    </div>}
  </div>
}
