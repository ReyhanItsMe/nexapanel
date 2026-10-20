import { useMemo, useState } from 'react'
/**
 * Simple search hook.
 * @param {Array} list
 * @param {string[]} keys
 */
export function useSearch(list, keys){
  const [query,setQuery]=useState('')
  const filtered = useMemo(()=>{
    if(!query) return list
    const q=query.toLowerCase()
    return list.filter(item=> keys.some(k=> String(item[k]||'').toLowerCase().includes(q)))
  },[list,query,keys])
  return { query, setQuery, filtered }
}
