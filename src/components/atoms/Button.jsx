/**
 * Primary button atom.
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.variant] - primary | ghost | secondary
 * @param {string} [props.size]
 * @param {Function} [props.onClick]
 */
export function Button({ children, variant='primary', size='md', onClick, className='', ...rest }){
  const base="inline-flex items-center justify-center font-medium rounded-xl transition"
  const variants={
    primary:"bg-[#6366f1] text-white hover:bg-[#4f46e5] shadow-sm",
    secondary:"glass hover:bg-white text-slate-700",
    ghost:"hover:bg-white/60 text-slate-600"
  }
  const sizes={ sm:"px-3 py-1.5 text-sm", md:"px-4 py-2 text-sm", lg:"px-6 py-3 text-base" }
  return <button onClick={onClick} className={`${base} ${variants[variant]||variants.primary} ${sizes[size]||sizes.md} ${className}`} {...rest}>{children}</button>
}
