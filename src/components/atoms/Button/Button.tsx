import type { ReactNode } from 'react'
import './Button.css'

type ButtonProps = {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  variant?: 'primary' | 'secondary'
  type?: 'button' | 'submit'
}

export function Button({ children, onClick, disabled = false, variant = 'primary', type = 'button' }: ButtonProps) {
  return (
    <button className={`button button--${variant}`} type={type} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
