import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './app/App.jsx'
import { ThemeProvider } from './contexts/ThemeContext.jsx'
import { SidebarProvider } from './contexts/SidebarContext.jsx'
import { ToastProvider } from './contexts/ToastContext.jsx'
import './styles/tokens.css'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <SidebarProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </SidebarProvider>
    </ThemeProvider>
  </React.StrictMode>
)
