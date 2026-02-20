import { Outlet } from '@tanstack/react-router'
import { ThemeToggle } from '../components/ui/ThemeToggle'

export default function RootLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-neo-bg text-neo-text transition-colors duration-300">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-14 -left-10 h-36 w-36 rotate-6 border-4 border-black bg-yellow-300 shadow-brutal-lg dark:bg-yellow-400" />
        <div className="absolute top-24 right-10 h-20 w-20 -rotate-6 border-4 border-black bg-cyan-300 shadow-brutal dark:bg-cyan-400" />
        <div className="absolute bottom-12 -right-12 h-52 w-52 rotate-3 border-4 border-black bg-pink-300 shadow-brutal-xl dark:bg-pink-400" />
        <div className="absolute bottom-28 left-10 h-16 w-16 rotate-12 border-4 border-black bg-lime-300 shadow-brutal dark:bg-lime-400" />
        <div className="absolute top-36 left-1/2 h-12 w-[120%] -translate-x-1/2 -rotate-1 border-y-4 border-black bg-orange-300 shadow-brutal dark:bg-orange-400" />
      </div>
      <ThemeToggle />
      <main className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <Outlet />
      </main>
    </div>
  )
}
