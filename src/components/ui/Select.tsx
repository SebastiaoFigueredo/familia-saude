'use client'

import { type SelectHTMLAttributes } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  erro?: string
  opcoes: { valor: string; label: string }[]
}

export function Select({ label, erro, opcoes, className = '', id, ...props }: SelectProps) {
  const selectId = id ?? label.toLowerCase().replace(/\s/g, '-')

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={selectId} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <select
        id={selectId}
        className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition-colors bg-white
          ${erro ? 'border-red-400 focus:border-red-500' : 'border-slate-300 focus:border-green-500'}
          ${className}`}
        {...props}
      >
        {opcoes.map((op) => (
          <option key={op.valor} value={op.valor}>
            {op.label}
          </option>
        ))}
      </select>
      {erro && <p className="text-xs text-red-500">{erro}</p>}
    </div>
  )
}
