import { useEffect,useState } from 'react'
import { userService } from '../services/userService.js'
export function useUsers(){
  const [users,setUsers]=useState([]); const [loading,setLoading]=useState(true)
  useEffect(()=>{ userService.listUsers().then(r=>{setUsers(r.data); setLoading(false)}) },[])
  return { users, loading }
}
