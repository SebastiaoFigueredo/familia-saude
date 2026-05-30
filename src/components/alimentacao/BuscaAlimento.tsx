'use client'

import { useState } from 'react'
import { alimentosBase, calcularCalorias } from '@/data/alimentos'
import type { ItemRefeicao } from '@/types'

interface Props {
  onAdicionar: (item: ItemRefeicao) => void
}

const categoriaLabel: Record<string, string> = {
  graos: 'Grãos',
  proteinas: 'Proteínas',
  vegetais: 'Vegetais',
  frutas: 'Frutas',
  laticinios: 'Laticínios',
  outros: 'Outros',
}

export function BuscaAlimento({ onAdicionar }: Props) {
  const [busca, setBusca] = useState('')
  const [selecionadoId, setSelecionadoId] = useState<number | null>(null)
  const [quantidade, setQuantidade] = useState('')

  const resultados = busca.length >= 2
    ? alimentosBase.filter((a) =>
        a.nome.toLowerCase().includes(busca.toLowerCase())
      )
    : []

  const alimentoSelecionado = alimentosBase.find((a) => a.id === selecionadoId)
  const quantidadeNum = parseInt(quantidade)
  const caloriasPrevisualizacao =
    alimentoSelecionado && quantidadeNum > 0
      ? calcularCalorias(alimentoSelecionado.id, quantidadeNum)
      : null

  function handleSelecionarAlimento(id: number) {
    const alimento = alimentosBase.find((a) => a.id === id)
    setSelecionadoId(id)
    setQuantidade(String(alimento?.porcaoPadrao ?? 100))
    setBusca('')
  }

  function handleAdicionar() {
    if (!alimentoSelecionado || !quantidadeNum || quantidadeNum <= 0) return
    onAdicionar({
      alimentoId: alimentoSelecionado.id,
      nome: alimentoSelecionado.nome,
      quantidade: quantidadeNum,
      calorias: calcularCalorias(alimentoSelecionado.id, quantidadeNum),
    })
    setSelecionadoId(null)
    setQuantidade('')
    setBusca('')
  }

  return (
    <div className="flex flex-col gap-3">
      {!selecionadoId ? (
        <>
          <input
            type="text"
            placeholder="Buscar alimento... (ex: frango, arroz)"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500"
            autoFocus
          />

          {resultados.length > 0 && (
            <div className="border border-slate-200 rounded-lg overflow-hidden max-h-52 overflow-y-auto">
              {resultados.map((a) => (
                <button
                  key={a.id}
                  onClick={() => handleSelecionarAlimento(a.id)}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm hover:bg-slate-50 border-b border-slate-100 last:border-0 text-left"
                >
                  <span className="text-slate-800">{a.nome}</span>
                  <span className="text-slate-400 text-xs ml-2 whitespace-nowrap">
                    {a.caloriasPor100g} kcal/100g
                  </span>
                </button>
              ))}
            </div>
          )}

          {busca.length >= 2 && resultados.length === 0 && (
            <p className="text-sm text-slate-400 text-center py-2">
              Nenhum alimento encontrado
            </p>
          )}

          {busca.length < 2 && (
            <div>
              <p className="text-xs text-slate-400 mb-2">Mais usados:</p>
              <div className="flex flex-wrap gap-2">
                {alimentosBase.slice(0, 8).map((a) => (
                  <button
                    key={a.id}
                    onClick={() => handleSelecionarAlimento(a.id)}
                    className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 hover:border-green-400 hover:bg-green-50 transition-colors"
                  >
                    {a.nome.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-800">{alimentoSelecionado?.nome}</p>
            <button
              onClick={() => { setSelecionadoId(null); setQuantidade('') }}
              className="text-xs text-slate-400 hover:text-slate-600"
            >
              Trocar
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <input
                type="number"
                value={quantidade}
                onChange={(e) => setQuantidade(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 pr-10"
                min={1}
                max={2000}
                autoFocus
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">g</span>
            </div>
            <div className="text-right min-w-[70px]">
              <p className="text-lg font-bold text-orange-600">
                {caloriasPrevisualizacao ?? '—'}
              </p>
              <p className="text-xs text-slate-400">kcal</p>
            </div>
          </div>

          <div className="flex gap-2">
            {[50, 100, 150, 200].map((g) => (
              <button
                key={g}
                onClick={() => setQuantidade(String(g))}
                className={`flex-1 rounded-lg border py-1.5 text-xs transition-colors
                  ${quantidade === String(g)
                    ? 'border-green-500 bg-green-50 text-green-700 font-semibold'
                    : 'border-slate-200 text-slate-500 hover:border-green-300'
                  }`}
              >
                {g}g
              </button>
            ))}
          </div>

          <button
            onClick={handleAdicionar}
            disabled={!quantidadeNum || quantidadeNum <= 0}
            className="w-full rounded-lg bg-green-600 text-white py-2.5 text-sm font-medium hover:bg-green-700 disabled:opacity-50 transition-colors"
          >
            + Adicionar à refeição
          </button>
        </div>
      )}
    </div>
  )
}
