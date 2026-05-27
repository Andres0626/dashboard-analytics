import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './router/routes'
import { simulator } from './data/simulator'
import './index.css'

// Apply persisted theme before first render
const stored = localStorage.getItem('dashboard-theme')
const theme = stored ? JSON.parse(stored).state?.theme : 'dark'
document.documentElement.classList.toggle('dark', theme !== 'light')

simulator.start()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
