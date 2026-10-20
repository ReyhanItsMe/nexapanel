import { useEffect, useState } from 'react'
import { FiCalendar, FiSun } from 'react-icons/fi'

/**
 * Formats the current moment in the Asia/Jakarta timezone.
 * @returns {{date:string, time:string}}
 */
function getJakartaNow(){
  const now = new Date()
  const date = new Intl.DateTimeFormat('id-ID', { weekday:'short', day:'numeric', month:'short', year:'numeric', timeZone:'Asia/Jakarta' }).format(now)
  const time = new Intl.DateTimeFormat('id-ID', { hour:'2-digit', minute:'2-digit', hour12:false, timeZone:'Asia/Jakarta' }).format(now).replace('.', ':')
  return { date, time }
}

/**
 * Personalized dashboard header with live WIB date/time.
 * The clock updates every 30 seconds; the interval is cleaned up on unmount.
 * @returns {import('react').ReactElement}
 */
export function DashboardHeader(){
  const [now,setNow]=useState(getJakartaNow)
  useEffect(()=>{
    const id=setInterval(()=>setNow(getJakartaNow()), 30000)
    return ()=>clearInterval(id)
  },[])
  return <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
    <div className="min-w-0">
      <h1 className="text-2xl font-bold flex items-center gap-2">Selamat datang, Reyy <FiSun className="text-amber-400" aria-hidden="true" /></h1>
      <p className="text-sm text-slate-500 mt-1">Berikut adalah ringkasan aktivitas dan informasi penting untuk akun Anda.</p>
    </div>
    <div className="glass px-4 py-2 rounded-2xl flex items-center gap-2 text-sm shrink-0">
      <FiCalendar className="text-slate-400" aria-hidden="true" />
      <span className="font-medium">{now.date}</span>
      <span className="text-slate-400">{now.time} WIB</span>
    </div>
  </div>
}
