export function Toggle({ checked, onChange }){
  return <button onClick={()=>onChange(!checked)} className={`w-11 h-6 rounded-full p-1 transition ${checked?'bg-indigo-600':'bg-slate-200'}`}><span className={`block w-4 h-4 bg-white rounded-full shadow transition ${checked?'translate-x-5':''}`} /></button>
}
