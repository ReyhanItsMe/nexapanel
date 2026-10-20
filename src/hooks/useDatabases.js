import { useEffect,useState } from 'react'
import { databaseService } from '../services/databaseService.js'
export function useDatabases(){
  const [dbs,setDbs]=useState([]); const [loading,setLoading]=useState(true)
  useEffect(()=>{ databaseService.listDatabases().then(r=>{setDbs(r.data); setLoading(false)}) },[])
  return { dbs, loading }
}
