'use client'

interface Props {
  pesoInicial: number
  pesoAtual: number
  pesoMeta: number
}

export function BarraProgresso({ pesoInicial, pesoAtual, pesoMeta }: Props) {
  const totalPerder = pesoInicial - pesoMeta
  const perdido = pesoInicial - pesoAtual
  const percentual = totalPerder <= 0 ? 100 : Math.min(100, Math.max(0, (perdido / totalPerder) * 100))
  const faltam = Math.max(0, pesoAtual - pesoMeta)
  const atingiu = pesoAtual <= pesoMeta

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-700">Progresso da meta</h3>
        <span className="text-sm font-bold text-green-600">{percentual.toFixed(0)}%</span>
      </div>

      <div className="h-3 bg-slate-100 rounded-full overflow-hidden mb-3">
        <div
          className="h-full bg-green-500 rounded-full transition-all duration-500"
          style={{ width: `${percentual}%` }}
        />
      </div>

      <div className="flex justify-between text-xs text-slate-500">
        <span>Início: {pesoInicial} kg</span>
        <span>Meta: {pesoMeta} kg</span>
      </div>

      <p className="text-sm text-center mt-3 font-medium text-slate-700">
        {atingiu ? (
          <span className="text-green-600">🎉 Meta atingida! Parabéns!</span>
        ) : (
          <>Faltam <span className="text-green-600 font-bold">{faltam.toFixed(1)} kg</span> para a meta</>
        )}
      </p>
    </div>
  )
}
