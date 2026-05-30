'use client'

import { useState } from 'react'
import { useRefeicoes } from '@/hooks/useRefeicoes'
import { ModalRefeicao } from './ModalRefeicao'
import type { Refeicao, ItemRefeicao } from '@/types'

interface Props {
  membroId: number
}

const refeicoes: { tipo: Refeicao['tipo']; label: string; icone: string; horario: string }[] = [
  { tipo: 'cafe', label: 'Café da manhã', icone: '☕', horario: '6h–10h' },
  { tipo: 'almoco', label: 'Almoço', icone: '🍽️', horario: '11h–14h' },
  { tipo: 'lanche', label: 'Lanche', icone: '🍎', horario: '14h–18h' },
  { tipo: 'jantar', label: 'Jantar', icone: '🌙', horario: '18h–22h' },
]

const META_CALORIAS = 2000

export function PainelAlimentacao({ membroId }: Props) {
  const { refeicoesHoje, totalCaloriasHoje, salvarRefeicao, removerRefeicao } =
    useRefeicoes(membroId)
  const [modalAberto, setModalAberto] = useState<Refeicao['tipo'] | null>(null)

  const percentualMeta = Math.min(100, Math.round((totalCaloriasHoje / META_CALORIAS) * 100))
  const corBarra =
    percentualMeta >= 100 ? 'bg-red-400' : percentualMeta >= 80 ? 'bg-orange-400' : 'bg-green-400'

  function getRefeicoesDoTipo(tipo: Refeicao['tipo']) {
    return refeicoesHoje.find((r) => r.tipo === tipo)
  }

  function getCaloriasTipo(tipo: Refeicao['tipo']) {
    return getRefeicoesDoTipo(tipo)?.itens.reduce((s, i) => s + i.calorias, 0) ?? 0
  }

  const refeicaoEditando = modalAberto ? getRefeicoesDoTipo(modalAberto) : null

  return (
    <>
      <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm">
        {/* Cabeçalho com total */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-slate-700">🍽️ Alimentação hoje</h3>
          <div className="text-right">
            <span className="text-base font-bold text-orange-600">{totalCaloriasHoje}</span>
            <span className="text-xs text-slate-400"> / {META_CALORIAS} kcal</span>
          </div>
        </div>

        {/* Barra de calorias */}
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
          <div
            className={`h-full rounded-full transition-all duration-500 ${corBarra}`}
            style={{ width: `${percentualMeta}%` }}
          />
        </div>

        {/* Lista de refeições */}
        <div className="flex flex-col gap-2">
          {refeicoes.map(({ tipo, label, icone, horario }) => {
            const cals = getCaloriasTipo(tipo)
            const refeicao = getRefeicoesDoTipo(tipo)
            const numItens = refeicao?.itens.length ?? 0

            return (
              <button
                key={tipo}
                onClick={() => setModalAberto(tipo)}
                className="flex items-center gap-3 rounded-lg border border-slate-100 px-3 py-2.5 hover:border-green-300 hover:bg-green-50 transition-colors text-left w-full"
              >
                <span className="text-xl">{icone}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700">{label}</p>
                  <p className="text-xs text-slate-400">
                    {numItens > 0 ? `${numItens} item${numItens > 1 ? 's' : ''}` : horario}
                  </p>
                </div>
                <div className="text-right">
                  {cals > 0 ? (
                    <span className="text-sm font-semibold text-orange-600">{cals} kcal</span>
                  ) : (
                    <span className="text-xs text-slate-300">+ Registrar</span>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Modal */}
      {modalAberto && (
        <ModalRefeicao
          tipo={modalAberto}
          itensIniciais={refeicaoEditando?.itens ?? []}
          onSalvar={(itens: ItemRefeicao[]) => salvarRefeicao(modalAberto, itens)}
          onFechar={() => setModalAberto(null)}
        />
      )}
    </>
  )
}
