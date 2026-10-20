/**
 * Glass card atom.
 */
export function Card({ children, className='' }){
  return <div className={`glass rounded-[18px] shadow-sm ${className}`}>{children}</div>
}
export function GlassCard({ children, className='' }){
  return <div className={`glass-strong rounded-[18px] shadow-md ${className}`}>{children}</div>
}
