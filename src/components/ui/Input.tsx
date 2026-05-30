'use client'

import { type InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  erro?: string
  sufixo?: string
}

export function Input({ label, erro, sufixo, className = '', id, ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s/g, '-')

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={inputId} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition-colors
            ${erro ? 'border-red-400 focus:border-red-500' : 'border-slate-300 focus:border-green-500'}
            ${sufixo ? 'pr-12' : ''}
            ${className}`}
          {...props}
        />
        {sufixo && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
            {sufixo}
          </span>
        )}
      </div>
      {erro && <p className="text-xs text-red-500">{erro}</p>}
    </div>
  )
}
