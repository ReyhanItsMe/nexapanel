import { RouterProvider } from 'react-router-dom'
import { router } from './router.jsx'
/**
 * Root application component.
 */
export function App(){
  return <RouterProvider router={router} />
}
