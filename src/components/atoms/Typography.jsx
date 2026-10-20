export function Heading({ children, level=2, className='' }){
  const Tag=`h${level}`
  return <Tag className={`font-semibold text-slate-900 ${className}`}>{children}</Tag>
}
export function Text({ children, className='' }){ return <p className={`text-sm text-slate-600 ${className}`}>{children}</p> }
