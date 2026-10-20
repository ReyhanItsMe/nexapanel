import { ProgressBar } from '../atoms/ProgressBar.jsx'
/**
 * Server resource bar molecule.
 */
export function ServerResourceBar({ value, label }){
  return <div className="flex items-center gap-2 flex-1" role="group" aria-label={label ?? `Penggunaan ${value}%`}>
    <ProgressBar value={value} color="bg-indigo-500" />
    <span className="text-xs text-slate-500 whitespace-nowrap">{value}%</span>
  </div>
}
