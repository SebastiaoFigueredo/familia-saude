'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useLiveQuery } from 'dexie-react-hooks'
import { useMembroAtivo } from '@/hooks/useMembroAtivo'
import { db } from '@/lib/db'

const coresAvatar = ['bg-green-500','bg-blue-500','bg-purple-500','bg-orange-500','bg-pink-500','bg-teal-500']
const iniciais = (nome: string) => nome.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()

export function BarraNavegacao() {
  const pathname = usePathname()
  const router = useRouter()
  const { membroAtivoId } = useMembroAtivo()

  const membros = useLiveQuery(() => db.membros.toArray(), [])
  const membroAtivo = membros?.find((m) => m.id === membroAtivoId) ?? membros?.[0]

  if (!membros || membros.length === 0) return null

  const estaEmFamilia = pathname === '/'
  const estaEmPerfil = membroAtivo && pathname === `/membro/${membroAtivo.id}`

  const corAvatar = coresAvatar[(membroAtivo?.id ?? 0) % coresAvatar.length]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-lg">
      <div className="max-w-lg mx-auto flex items-stretch h-16">

        {/* Família */}
        <button
          onClick={() => router.push('/')}
          className={`flex-1 flex flex-col items-center justify-center gap-1 transition-colors
            ${estaEmFamilia ? 'text-green-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={estaEmFamilia ? 2.5 : 1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 21V12h6v9" />
          </svg>
          <span className={`text-[10px] font-medium ${estaEmFamilia ? 'text-green-600' : 'text-slate-400'}`}>
            Família
          </span>
        </button>

        {/* Botão central — registrar peso rápido */}
        <div className="flex items-center justify-center px-4">
          <button
            onClick={() => membroAtivo && router.push(`/membro/${membroAtivo.id}`)}
            className="w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 flex items-center justify-center shadow-lg shadow-green-200 transition-colors -mt-5 border-4 border-white"
          >
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        {/* Meu perfil */}
        <button
          onClick={() => membroAtivo && router.push(`/membro/${membroAtivo.id}`)}
          className={`flex-1 flex flex-col items-center justify-center gap-1 transition-colors
            ${estaEmPerfil ? 'text-green-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          {membroAtivo ? (
            <div className={`w-7 h-7 rounded-full ${corAvatar} flex items-center justify-center text-white text-xs font-bold
              ${estaEmPerfil ? 'ring-2 ring-green-500 ring-offset-1' : ''}`}>
              {iniciais(membroAtivo.nome)}
            </div>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          )}
          <span className={`text-[10px] font-medium ${estaEmPerfil ? 'text-green-600' : 'text-slate-400'}`}>
            Meu perfil
          </span>
        </button>

      </div>
    </nav>
  )
}
