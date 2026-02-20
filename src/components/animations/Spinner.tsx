import { HTMLAttributes } from 'react'

interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg'
}

export function Spinner({ size = 'md', className = '', ...props }: SpinnerProps) {
  const sizes = {
    sm: 'h-5 w-5 border-3',
    md: 'h-7 w-7 border-4',
    lg: 'h-10 w-10 border-5',
  }

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center justify-center ${sizes[size]} border-neo-border border-t-transparent border-r-transparent rounded-sm bg-neo-surface shadow-brutal-sm animate-spin ${className}`}
      {...props}
    >
      <span className="sr-only">Loading</span>
    </span>
  )
}
