/**
 * Avatar atom.
 */
export function Avatar({ src, alt="User", size=36 }){
  return <img src={src} alt={alt} width={size} height={size} className="rounded-full object-cover border-2 border-white shadow-sm" style={{width:size,height:size}} />
}
