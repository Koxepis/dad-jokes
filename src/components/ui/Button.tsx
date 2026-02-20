import { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
    'font-bold transition-all duration-200 ease-punchy border-4 border-neo-border font-sans'

  const variants = {
    primary:
      'bg-neo-accent text-neo-accent-text hover:bg-neo-accent-2 active:shadow-none shadow-brutal',
    secondary:
      'bg-neo-accent-2 text-neo-accent-text hover:bg-neo-accent active:shadow-none shadow-brutal',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const hoverStyles = 'hover:translate-y-[-2px] hover:shadow-brutal-lg'
  const activeStyles = 'active:translate-y-1 active:shadow-none'
  const focusStyles =
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neo-accent/40'

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${hoverStyles} ${activeStyles} ${focusStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
