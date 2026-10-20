import { Button } from '../atoms/Button.jsx'
export function ConfirmDialog({ open, title, desc, onConfirm, onCancel }){
  if(!open) return null
  return <div className="fixed inset-0 z-50 grid place-items-center bg-black/20 backdrop-blur-sm">
    <div className="glass-strong p-6 rounded-2xl w-[90%] max-w-md">
      <h3 className="font-semibold">{title}</h3><p className="text-sm text-slate-500 mt-1">{desc}</p>
      <div className="flex justify-end gap-2 mt-4"><Button variant="ghost" onClick={onCancel}>Batal</Button><Button onClick={onConfirm}>Konfirmasi</Button></div>
    </div>
  </div>
}
