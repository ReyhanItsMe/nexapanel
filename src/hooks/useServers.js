import { useEffect, useState } from 'react'
import { serverService } from '../services/serverService.js'
/**
 * Hook to fetch servers.
 * @returns {{servers: any[], loading: boolean, error: string|null}}
 */
export function useServers(){
  const [servers,setServers]=useState([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(null)
  useEffect(()=>{
    serverService.listServers().then(r=>{
      if(r.success) setServers(r.data); else setError(r.error)
      setLoading(false)
    })
  },[])
  return { servers, loading, error }
}
