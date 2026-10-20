import { useEffect, useState } from 'react'
/**
 * Debounce a value.
 * @param {*} value
 * @param {number} delay
 */
export function useDebounce(value, delay=300){
  const [v,setV]=useState(value)
  useEffect(()=>{ const id=setTimeout(()=>setV(value),delay); return ()=>clearTimeout(id)},[value,delay])
  return v
}
