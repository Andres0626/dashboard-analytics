import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './router/routes'
import './index.css'

// Apply persisted theme before first render
const stored = localStorage.getItem('dashboard-theme')
const theme = stored ? JSON.parse(stored).state?.theme : 'dark'
document.documentElement.classList.toggle('dark', theme !== 'light')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
