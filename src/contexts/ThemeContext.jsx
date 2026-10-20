import { createContext, useEffect, useState } from 'react'
export const ThemeContext = createContext({ theme:'light', toggle:()=>{} })
/**
 * Theme provider with persistence.
 */
export function ThemeProvider({ children }){
  const [theme,setTheme]=useState(()=> localStorage.getItem('nexapanel-theme')||'light')
  useEffect(()=>{
    document.documentElement.classList.toggle('dark', theme==='dark')
    localStorage.setItem('nexapanel-theme', theme)
  },[theme])
  const toggle=()=> setTheme(t=> t==='light'?'dark':'light')
  return <ThemeContext.Provider value={{theme,toggle,setTheme}}>{children}</ThemeContext.Provider>
}
