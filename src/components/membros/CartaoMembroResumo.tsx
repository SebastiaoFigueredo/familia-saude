'use client'

import { useResumoMembro } from '@/hooks/useResumoMembro'
import { calcularIMC } from '@/utils/imc'
import type { Membro } from '@/types'

interface Props {
  membro: Membro
  onClick: () => void
}

const coresAvatar = ['bg-green-500','bg-blue-500','bg-purple-500','bg-orange-500','bg-pink-500','bg-teal-500']

const iniciais = (nome: string) =>
  nome.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()

export function CartaoMembroResumo({ membro, onClick }: Props) {
  const { ultimoPeso, variacao, treinouHoje } = useResumoMembro(membro.id!)
  const corAvatar = coresAvatar[(membro.id ?? 0) % coresAvatar.length]

  const pesoAtual = ultimoPeso?.peso
  const imcInfo = pesoAtual ? calcularIMC(pesoAtual, membro.altura) : null

  const faltaMeta = pesoAtual ? Math.max(0, pesoAtual - membro.metaPeso) : null
  const atingiuMeta = faltaMeta !== null && faltaMeta === 0

  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-xl border border-slate-100 shadow-sm hover:border-green-300 hover:shadow-md transition-all text-left overflow-hidden"
    >
      {/* Linha superior */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <div className={`relative flex-shrink-0 w-11 h-11 rounded-full ${corAvatar} flex items-center justify-center text-white font-bold text-base`}>
          {iniciais(membro.nome)}
          {treinouHoje && (
            <span className="absolute -bottom-0.5 -right-0.5 text-sm">🏃</span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className="font-semibold text-slate-800 truncate">{membro.nome.split(' ')[0]}</p>
          {imcInfo && (
            <p className="text-xs text-slate-400">{imcInfo.label}</p>
          )}
        </div>

        <div className="text-right">
          {pesoAtual ? (
            <>
              <p className="text-base font-bold text-slate-800">{pesoAtual} kg</p>
              {variacao !== null && (
                <p className={`text-xs font-medium ${variacao < 0 ? 'text-green-600' : variacao > 0 ? 'text-red-500' : 'text-slate-400'}`}>
                  {variacao < 0 ? `${variacao} kg` : variacao > 0 ? `+${variacao} kg` : '= esta semana'}
                </p>
              )}
            </>
          ) : (
            <p className="text-xs text-slate-300">sem registro</p>
          )}
        </div>
      </div>

      {/* Barra de progresso */}
      {pesoAtual && (
        <div className="px-4 pb-3">
          {atingiuMeta ? (
            <p className="text-xs text-green-600 font-medium">🎉 Meta atingida!</p>
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                {(() => {
                  const pesoInicial = pesoAtual + (faltaMeta ?? 0)
                  const totalPerder = pesoInicial - membro.metaPeso
                  const perdido = pesoInicial - pesoAtual
                  const pct = totalPerder > 0 ? Math.min(100, (perdido / totalPerder) * 100) : 0
                  return (
                    <div
                      className="h-full bg-green-400 rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  )
                })()}
              </div>
              <span className="text-xs text-slate-400 whitespace-nowrap">
                faltam {faltaMeta?.toFixed(1)} kg
              </span>
            </div>
          )}
        </div>
      )}
    </button>
  )
}
