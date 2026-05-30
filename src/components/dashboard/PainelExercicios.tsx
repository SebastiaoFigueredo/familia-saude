'use client'

import { useState } from 'react'
import { useExercicios } from '@/hooks/useExercicios'
import { Button } from '@/components/ui/Button'
import type { RegistroExercicio } from '@/types'

interface Props {
  membroId: number
}

const tiposExercicio: { tipo: RegistroExercicio['tipo']; label: string; icone: string }[] = [
  { tipo: 'academia', label: 'Academia', icone: '🏋️' },
  { tipo: 'caminhada', label: 'Caminhada', icone: '🚶' },
  { tipo: 'outro', label: 'Outro', icone: '⚡' },
]

const labelTipo: Record<RegistroExercicio['tipo'], string> = {
  academia: 'Academia',
  caminhada: 'Caminhada',
  outro: 'Outro',
}

export function PainelExercicios({ membroId }: Props) {
  const { exerciciosHoje, todos, registrarExercicio, removerExercicio } = useExercicios(membroId)
  const [tipoSelecionado, setTipoSelecionado] = useState<RegistroExercicio['tipo'] | null>(null)
  const [duracao, setDuracao] = useState('')
  const [salvando, setSalvando] = useState(false)

  const diasComTreino = new Set(todos.map((e) => e.data)).size

  async function handleRegistrar() {
    if (!tipoSelecionado) return
    setSalvando(true)
    try {
      await registrarExercicio(
        tipoSelecionado,
        duracao ? parseInt(duracao) : undefined
      )
      setTipoSelecionado(null)
      setDuracao('')
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-700">🏃 Exercícios hoje</h3>
        <span className="text-xs text-slate-400">{diasComTreino} dias treinados no total</span>
      </div>

      {/* Exercícios já registrados hoje */}
      {exerciciosHoje.length > 0 && (
        <div className="flex flex-col gap-2 mb-4">
          {exerciciosHoje.map((e) => (
            <div
              key={e.id}
              className="flex items-center justify-between bg-green-50 rounded-lg px-3 py-2 text-sm"
            >
              <span className="text-green-800 font-medium">
                {tiposExercicio.find((t) => t.tipo === e.tipo)?.icone}{' '}
                {labelTipo[e.tipo]}
                {e.duracao ? ` · ${e.duracao} min` : ''}
              </span>
              <button
                onClick={() => e.id && removerExercicio(e.id)}
                className="text-slate-400 hover:text-red-500 text-xs ml-2"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Seleção de tipo */}
      {!tipoSelecionado ? (
        <div className="flex gap-2">
          {tiposExercicio.map(({ tipo, label, icone }) => (
            <button
              key={tipo}
              onClick={() => setTipoSelecionado(tipo)}
              className="flex-1 flex flex-col items-center gap-1 rounded-lg border border-slate-200 py-3 text-sm hover:border-green-400 hover:bg-green-50 transition-colors"
            >
              <span className="text-xl">{icone}</span>
              <span className="text-slate-600 text-xs">{label}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-slate-600">
            {tiposExercicio.find((t) => t.tipo === tipoSelecionado)?.icone}{' '}
            <strong>{labelTipo[tipoSelecionado]}</strong> — quanto tempo? (opcional)
          </p>
          <div className="flex gap-2">
            {[30, 45, 60, 90].map((min) => (
              <button
                key={min}
                onClick={() => setDuracao(String(min))}
                className={`flex-1 rounded-lg border py-2 text-sm transition-colors
                  ${duracao === String(min)
                    ? 'border-green-500 bg-green-50 text-green-700 font-semibold'
                    : 'border-slate-200 text-slate-600 hover:border-green-300'
                  }`}
              >
                {min}min
              </button>
            ))}
          </div>
          <div className="flex gap-2 mt-1">
            <Button
              variante="secundario"
              tamanho="sm"
              onClick={() => { setTipoSelecionado(null); setDuracao('') }}
            >
              Cancelar
            </Button>
            <Button tamanho="sm" className="flex-1" onClick={handleRegistrar} disabled={salvando}>
              {salvando ? 'Salvando...' : 'Registrar'}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
