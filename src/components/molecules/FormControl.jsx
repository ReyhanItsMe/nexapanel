import { Input } from '../atoms/Input.jsx'
export function FormControl({ label, error, ...props }){
  return <label className="block">
    <span className="text-sm font-medium text-slate-700">{label}</span>
    <Input className="mt-1" {...props} />
    {error && <span className="text-xs text-rose-600 mt-1 block">{error}</span>}
  </label>
}
