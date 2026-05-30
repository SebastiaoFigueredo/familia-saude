'use client'

import { useLiveQuery } from 'dexie-react-hooks'
import { useMembroAtivo } from '@/hooks/useMembroAtivo'
import { db } from '@/lib/db'

const coresAvatar = ['bg-green-500','bg-blue-500','bg-purple-500','bg-orange-500','bg-pink-500','bg-teal-500']
const iniciais = (nome: string) => nome.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()

export function SeletorMembroAtivo() {
  const membros = useLiveQuery(() => db.membros.toArray(), [])
  const { membroAtivoId, definirMembroAtivo } = useMembroAtivo()

  if (!membros || membros.length === 0) return null

  const ativo = membros.find((m) => m.id === membroAtivoId) ?? null

  return (
    <div className="bg-white border-b border-slate-100 px-4 py-2">
      <div className="max-w-lg mx-auto flex items-center gap-2 overflow-x-auto scrollbar-hide">
        <span className="text-xs text-slate-400 whitespace-nowrap flex-shrink-0">Você é:</span>
        {membros.map((m) => {
          const cor = coresAvatar[(m.id ?? 0) % coresAvatar.length]
          const selecionado = m.id === (ativo?.id ?? membros[0]?.id)
          return (
            <button
              key={m.id}
              onClick={() => definirMembroAtivo(m.id!)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium flex-shrink-0 transition-all
                ${selecionado
                  ? 'bg-green-100 text-green-800 ring-1 ring-green-400'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
            >
              <div className={`w-4 h-4 rounded-full ${cor} flex items-center justify-center text-white text-[8px] font-bold`}>
                {iniciais(m.nome)}
              </div>
              {m.nome.split(' ')[0]}
            </button>
          )
        })}
      </div>
    </div>
  )
}
