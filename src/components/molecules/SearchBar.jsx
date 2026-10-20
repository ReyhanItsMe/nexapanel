import { SearchInput } from '../atoms/SearchInput.jsx'
/**
 * Search bar molecule.
 */
export function SearchBar({ value, onChange }){
  return <div className="flex-1 max-w-[520px]"><SearchInput value={value} onChange={e=>onChange(e.target.value)} /></div>
}
