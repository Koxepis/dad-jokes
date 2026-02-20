import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './queryClient'
import { RouterProvider } from '@tanstack/react-router'
import { router } from './router'
import { ThemeProvider } from '../components/theme/ThemeProvider'

export function Providers() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ThemeProvider>
  )
}
