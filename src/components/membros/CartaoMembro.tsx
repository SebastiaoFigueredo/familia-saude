'use client'

import type { Membro } from '@/types'

interface Props {
  membro: Membro
  onClick?: () => void
}

const iniciais = (nome: string) =>
  nome
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()

const coresAvatar = [
  'bg-green-500',
  'bg-blue-500',
  'bg-purple-500',
  'bg-orange-500',
  'bg-pink-500',
  'bg-teal-500',
]

function corAvatar(id: number) {
  return coresAvatar[id % coresAvatar.length]
}

export function CartaoMembro({ membro, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-4 w-full rounded-xl bg-white p-4 shadow-sm border border-slate-100 hover:border-green-300 hover:shadow-md transition-all text-left"
    >
      <div
        className={`flex-shrink-0 w-12 h-12 rounded-full ${corAvatar(membro.id ?? 0)} flex items-center justify-center text-white font-bold text-lg`}
      >
        {iniciais(membro.nome)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-slate-800 truncate">{membro.nome}</p>
        <p className="text-sm text-slate-500">
          {membro.altura} cm · Meta: {membro.metaPeso} kg
        </p>
      </div>
      <svg className="w-5 h-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </button>
  )
}
