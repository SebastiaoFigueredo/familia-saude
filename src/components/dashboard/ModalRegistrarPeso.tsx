'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

interface Props {
  pesoAnterior?: number
  onSalvar: (peso: number, observacao?: string) => Promise<void>
  onFechar: () => void
}

export function ModalRegistrarPeso({ pesoAnterior, onSalvar, onFechar }: Props) {
  const [peso, setPeso] = useState(pesoAnterior ? String(pesoAnterior) : '')
  const [observacao, setObservacao] = useState('')
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')

  async function handleSalvar() {
    const pesoNum = parseFloat(peso)
    if (!peso || isNaN(pesoNum) || pesoNum < 20 || pesoNum > 300) {
      setErro('Informe um peso válido entre 20 e 300 kg')
      return
    }
    setSalvando(true)
    try {
      await onSalvar(pesoNum, observacao || undefined)
      onFechar()
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onFechar} />
      <div className="relative bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-sm p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-slate-800 mb-5">Registrar peso de hoje</h2>

        <div className="flex flex-col gap-4">
          <Input
            label="Peso atual"
            type="number"
            sufixo="kg"
            value={peso}
            onChange={(e) => { setPeso(e.target.value); setErro('') }}
            erro={erro}
            autoFocus
            min={20}
            max={300}
            step={0.1}
            placeholder={pesoAnterior ? String(pesoAnterior) : '0.0'}
          />

          <Input
            label="Observação (opcional)"
            type="text"
            value={observacao}
            onChange={(e) => setObservacao(e.target.value)}
            placeholder="Ex: em jejum, após academia..."
          />
        </div>

        <div className="flex gap-3 mt-6">
          <Button
            variante="secundario"
            tamanho="lg"
            className="flex-1"
            onClick={onFechar}
            disabled={salvando}
          >
            Cancelar
          </Button>
          <Button
            tamanho="lg"
            className="flex-1"
            onClick={handleSalvar}
            disabled={salvando}
          >
            {salvando ? 'Salvando...' : 'Salvar'}
          </Button>
        </div>
      </div>
    </div>
  )
}
