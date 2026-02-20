import { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export function Card({ children, className = '', ...props }: CardProps) {
  return (
    <div
      className={`border-4 border-black text-black bg-white dark:bg-slate-400 p-8 shadow-brutal hover:shadow-brutal-lg hover:-translate-y-1 transition-all duration-200 ease-punchy rotate-0 hover:rotate-1 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
