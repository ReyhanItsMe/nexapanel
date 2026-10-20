/**
 * Icon only button.
 */
export function IconButton({ children, onClick, className='', ...rest }){
  return <button onClick={onClick} className={`w-9 h-9 grid place-items-center rounded-xl glass hover:bg-white transition ${className}`} {...rest}>{children}</button>
}
