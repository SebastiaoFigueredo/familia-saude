'use client'

import { useState } from 'react'
import { BuscaAlimento } from './BuscaAlimento'
import { Button } from '@/components/ui/Button'
import type { Refeicao, ItemRefeicao } from '@/types'

interface Props {
  tipo: Refeicao['tipo']
  itensIniciais: ItemRefeicao[]
  onSalvar: (itens: ItemRefeicao[]) => Promise<void>
  onFechar: () => void
}

const labelTipo: Record<Refeicao['tipo'], string> = {
  cafe: 'Café da manhã',
  almoco: 'Almoço',
  jantar: 'Jantar',
  lanche: 'Lanche',
}

export function ModalRefeicao({ tipo, itensIniciais, onSalvar, onFechar }: Props) {
  const [itens, setItens] = useState<ItemRefeicao[]>(itensIniciais)
  const [salvando, setSalvando] = useState(false)

  const totalCalorias = itens.reduce((s, i) => s + i.calorias, 0)

  function adicionarItem(item: ItemRefeicao) {
    setItens((prev) => [...prev, item])
  }

  function removerItem(index: number) {
    setItens((prev) => prev.filter((_, i) => i !== index))
  }

  async function handleSalvar() {
    setSalvando(true)
    try {
      await onSalvar(itens)
      onFechar()
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onFechar} />
      <div className="relative bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md flex flex-col shadow-xl max-h-[90vh]">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-800">{labelTipo[tipo]}</h2>
            <p className="text-sm text-orange-600 font-bold">{totalCalorias} kcal</p>
          </div>
          <button onClick={onFechar} className="text-slate-400 hover:text-slate-600 text-lg">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4">
          {/* Itens adicionados */}
          {itens.length > 0 && (
            <div className="flex flex-col gap-2">
              {itens.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-slate-50 rounded-lg px-3 py-2 text-sm"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-800 truncate">{item.nome}</p>
                    <p className="text-xs text-slate-400">{item.quantidade}g</p>
                  </div>
                  <div className="flex items-center gap-3 ml-2">
                    <span className="font-semibold text-orange-600 whitespace-nowrap">
                      {item.calorias} kcal
                    </span>
                    <button
                      onClick={() => removerItem(i)}
                      className="text-slate-300 hover:text-red-500 text-xs"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Busca de alimento */}
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">
              Adicionar alimento
            </p>
            <BuscaAlimento onAdicionar={adicionarItem} />
          </div>
        </div>

        {/* Rodapé */}
        <div className="px-5 py-4 border-t border-slate-100 flex gap-3">
          <Button variante="secundario" tamanho="lg" className="flex-1" onClick={onFechar}>
            Cancelar
          </Button>
          <Button tamanho="lg" className="flex-1" onClick={handleSalvar} disabled={salvando}>
            {salvando ? 'Salvando...' : 'Salvar refeição'}
          </Button>
        </div>
      </div>
    </div>
  )
}
