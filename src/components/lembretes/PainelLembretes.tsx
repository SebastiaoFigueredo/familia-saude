'use client'

import { useState, useEffect } from 'react'
import { useLembretes } from '@/hooks/useLembretes'
import { solicitarPermissao, permissaoConcedida } from '@/utils/notificacoes'

interface Props {
  membroId: number
}

interface Toggle {
  campo: string
  label: string
  descricao: string
  icone: string
}

const toggles: Toggle[] = [
  { campo: 'lembrarPeso', label: 'Registrar peso', descricao: 'Avisa quando ficar dias sem pesar', icone: '⚖️' },
  { campo: 'lembrarAlimentacao', label: 'Registrar alimentação', descricao: 'Avisa à noite se não registrou refeições', icone: '🍽️' },
  { campo: 'lembrarAgua', label: 'Beber água', descricao: 'Avisa à tarde se estiver abaixo da meta', icone: '💧' },
]

export function PainelLembretes({ membroId }: Props) {
  const { config, salvarConfig } = useLembretes(membroId)
  const [temPermissao, setTemPermissao] = useState(false)
  const [solicitando, setSolicitando] = useState(false)

  useEffect(() => {
    setTemPermissao(permissaoConcedida())
  }, [])

  async function handlePermissao() {
    setSolicitando(true)
    const concedida = await solicitarPermissao()
    setTemPermissao(concedida)
    setSolicitando(false)
    if (concedida) await salvarConfig({ ativo: true })
  }

  async function toggleCampo(campo: string, valor: boolean) {
    await salvarConfig({ [campo]: valor } as Parameters<typeof salvarConfig>[0])
  }

  async function toggleGeral(valor: boolean) {
    await salvarConfig({ ativo: valor })
  }

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-700">🔔 Lembretes</h3>
        {temPermissao && (
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={config.ativo}
              onChange={(e) => toggleGeral(e.target.checked)}
            />
            <div className="w-10 h-6 bg-slate-200 rounded-full peer peer-checked:bg-green-500 transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-4" />
          </label>
        )}
      </div>

      {/* Solicitar permissão */}
      {!temPermissao && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
          <p className="text-sm text-amber-800 mb-2">
            Ative as notificações para receber lembretes no celular.
          </p>
          <button
            onClick={handlePermissao}
            disabled={solicitando}
            className="w-full rounded-lg bg-amber-500 hover:bg-amber-600 text-white py-2 text-sm font-medium transition-colors disabled:opacity-50"
          >
            {solicitando ? 'Aguardando...' : '🔔 Ativar notificações'}
          </button>
        </div>
      )}

      {/* Toggles individuais */}
      <div className={`flex flex-col gap-3 ${!config.ativo || !temPermissao ? 'opacity-50 pointer-events-none' : ''}`}>
        {toggles.map(({ campo, label, descricao, icone }) => (
          <div key={campo} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <span className="text-lg">{icone}</span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-700">{label}</p>
                <p className="text-xs text-slate-400 truncate">{descricao}</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={config[campo as keyof typeof config] as boolean}
                onChange={(e) => toggleCampo(campo, e.target.checked)}
              />
              <div className="w-10 h-6 bg-slate-200 rounded-full peer peer-checked:bg-green-500 transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-4" />
            </label>
          </div>
        ))}

        {/* Configuração de horários */}
        <div className="border-t border-slate-100 pt-3 mt-1 grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-slate-500">Lembrete de água</label>
            <input
              type="time"
              value={config.horarioAgua}
              onChange={(e) => salvarConfig({ horarioAgua: e.target.value })}
              className="rounded-lg border border-slate-200 px-2 py-1.5 text-sm outline-none focus:border-green-500"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-slate-500">Lembrete de alimentação</label>
            <input
              type="time"
              value={config.horarioAlimentacao}
              onChange={(e) => salvarConfig({ horarioAlimentacao: e.target.value })}
              className="rounded-lg border border-slate-200 px-2 py-1.5 text-sm outline-none focus:border-green-500"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-500">Lembrar de pesar após quantos dias sem registro</label>
          <div className="flex gap-2">
            {[2, 3, 5, 7].map((dias) => (
              <button
                key={dias}
                onClick={() => salvarConfig({ diasSemPeso: dias })}
                className={`flex-1 rounded-lg border py-1.5 text-sm transition-colors
                  ${config.diasSemPeso === dias
                    ? 'border-green-500 bg-green-50 text-green-700 font-semibold'
                    : 'border-slate-200 text-slate-500 hover:border-green-300'
                  }`}
              >
                {dias}d
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
