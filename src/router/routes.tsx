import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { OverviewPage } from '@/features/overview/OverviewPage'
import { RevenuePage } from '@/features/revenue/RevenuePage'
import { UsersPage } from '@/features/users/UsersPage'
import { GeographyPage } from '@/features/geography/GeographyPage'
import { ForecastPage } from '@/features/forecast/ForecastPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/overview" replace /> },
      { path: 'overview', element: <OverviewPage /> },
      { path: 'revenue', element: <RevenuePage /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'geography', element: <GeographyPage /> },
      { path: 'forecast', element: <ForecastPage /> },
    ],
  },
])
