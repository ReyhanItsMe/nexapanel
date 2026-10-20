import { useEffect, useState } from 'react'
import { applicationService } from '../services/applicationService.js'
export function useApplications(){
  const [apps,setApps]=useState([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{ applicationService.listApplications().then(r=>{setApps(r.data); setLoading(false)}) },[])
  return { apps, loading }
}
