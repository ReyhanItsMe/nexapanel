import { createContext, useState, useCallback } from 'react'
export const ToastContext = createContext(null)
export function ToastProvider({ children }){
  const [toasts,setToasts]=useState([])
  const push = useCallback((msg, type='info')=>{
    const id=Date.now()
    setToasts(t=>[...t,{id,msg,type}])
    setTimeout(()=> setToasts(t=>t.filter(x=>x.id!==id)),3000)
  },[])
  return <ToastContext.Provider value={{push, toasts}}>
    {children}
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map(t=>(
        <div key={t.id} className="glass-strong px-4 py-3 rounded-xl shadow-lg text-sm animate-bounce">
          {t.msg} <span className="text-xs opacity-60">· Demo</span>
        </div>
      ))}
    </div>
  </ToastContext.Provider>
}
