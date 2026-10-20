import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext.jsx'
/**
 * Access theme context.
 * @returns {{theme:string, toggle:Function, setTheme:Function}}
 */
export function useTheme(){ return useContext(ThemeContext) }
