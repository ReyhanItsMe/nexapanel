import { createBrowserRouter, Navigate } from 'react-router-dom'
import { MainLayout } from './layouts/MainLayout.jsx'
import { DashboardPage } from '../components/pages/DashboardPage.jsx'
import { ServersPage } from '../components/pages/ServersPage.jsx'
import { ServerDetailPage } from '../components/pages/ServerDetailPage.jsx'
import { ApplicationsPage } from '../components/pages/ApplicationsPage.jsx'
import { DatabasesPage } from '../components/pages/DatabasesPage.jsx'
import { BackupsPage } from '../components/pages/BackupsPage.jsx'
import { StargatePage } from '../components/pages/StargatePage.jsx'
import { UsersPage } from '../components/pages/UsersPage.jsx'
import { SettingsPage } from '../components/pages/SettingsPage.jsx'
import { NotFoundPage } from '../components/pages/NotFoundPage.jsx'

/**
 * Application router.
 */
export const router = createBrowserRouter([
  {
    path:'/',
    element:<MainLayout />,
    children:[
      { index:true, element:<Navigate to="/dashboard" replace /> },
      { path:'dashboard', element:<DashboardPage /> },
      { path:'servers', element:<ServersPage /> },
      { path:'servers/:serverId', element:<ServerDetailPage /> },
      { path:'applications', element:<ApplicationsPage /> },
      { path:'databases', element:<DatabasesPage /> },
      { path:'backups', element:<BackupsPage /> },
      { path:'stargate', element:<StargatePage /> },
      { path:'users', element:<UsersPage /> },
      { path:'settings', element:<SettingsPage /> },
      { path:'*', element:<NotFoundPage /> },
    ]
  }
])
