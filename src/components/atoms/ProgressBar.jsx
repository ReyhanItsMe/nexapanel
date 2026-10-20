/**
 * Progress bar.
 * @param {{value:number, color?:string}} props
 */
export function ProgressBar({ value, color='bg-indigo-500' }){
  return <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden"><div className={`h-full ${color} rounded-full`} style={{width:`${Math.min(100,Math.max(0,value))}%`}} /></div>
}
