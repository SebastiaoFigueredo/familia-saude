'use client'

import { type ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: 'primario' | 'secundario' | 'perigo'
  tamanho?: 'sm' | 'md' | 'lg'
}

const estilos = {
  primario: 'bg-green-600 hover:bg-green-700 text-white',
  secundario: 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300',
  perigo: 'bg-red-600 hover:bg-red-700 text-white',
}

const tamanhos = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

export function Button({
  variante = 'primario',
  tamanho = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${estilos[variante]} ${tamanhos[tamanho]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
