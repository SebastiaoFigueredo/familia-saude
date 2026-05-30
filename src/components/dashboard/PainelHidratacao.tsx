'use client'

import { useHidratacao } from '@/hooks/useHidratacao'

interface Props {
  membroId: number
}

const opcoesMl = [200, 300, 500]

export function PainelHidratacao({ membroId }: Props) {
  const { totalHoje, meta, percentual, atingiuMeta, adicionarAgua, resetarHoje } =
    useHidratacao(membroId)

  const copos = Math.round(totalHoje / 200)
  const totalL = (totalHoje / 1000).toFixed(1)
  const metaL = (meta / 1000).toFixed(1)

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-700">💧 Hidratação hoje</h3>
        <button
          onClick={resetarHoje}
          className="text-xs text-slate-400 hover:text-slate-600"
        >
          Zerar
        </button>
      </div>

      {/* Barra de progresso */}
      <div className="flex items-center gap-3 mb-3">
        <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              atingiuMeta ? 'bg-blue-500' : 'bg-blue-400'
            }`}
            style={{ width: `${percentual}%` }}
          />
        </div>
        <span className="text-sm font-bold text-blue-600 whitespace-nowrap">
          {totalL} / {metaL} L
        </span>
      </div>

      {/* Copos visuais */}
      <div className="flex gap-1 mb-4 flex-wrap">
        {Array.from({ length: Math.round(meta / 200) }).map((_, i) => (
          <span key={i} className={`text-xl ${i < copos ? 'opacity-100' : 'opacity-20'}`}>
            🥛
          </span>
        ))}
      </div>

      {atingiuMeta ? (
        <p className="text-center text-sm text-blue-600 font-medium">
          🎉 Meta de hidratação atingida!
        </p>
      ) : (
        <div className="flex gap-2">
          {opcoesMl.map((ml) => (
            <button
              key={ml}
              onClick={() => adicionarAgua(ml)}
              className="flex-1 rounded-lg border border-blue-200 py-2 text-sm text-blue-700 font-medium hover:bg-blue-50 hover:border-blue-400 transition-colors"
            >
              +{ml}ml
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
