'use client'

interface Props {
  titulo: string
  valor: string
  descricao?: string
  cor?: 'verde' | 'azul' | 'laranja' | 'roxo'
  icone: string
}

const cores = {
  verde: 'bg-green-50 border-green-200 text-green-700',
  azul: 'bg-blue-50 border-blue-200 text-blue-700',
  laranja: 'bg-orange-50 border-orange-200 text-orange-700',
  roxo: 'bg-purple-50 border-purple-200 text-purple-700',
}

export function CartaoResumo({ titulo, valor, descricao, cor = 'verde', icone }: Props) {
  return (
    <div className={`rounded-xl border p-4 ${cores[cor]}`}>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-lg">{icone}</span>
        <span className="text-xs font-medium uppercase tracking-wide opacity-70">{titulo}</span>
      </div>
      <p className="text-2xl font-bold">{valor}</p>
      {descricao && <p className="text-xs mt-1 opacity-70">{descricao}</p>}
    </div>
  )
}
