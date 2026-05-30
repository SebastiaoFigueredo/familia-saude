'use client'

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts'
import type { RegistroPeso } from '@/types'

interface Props {
  registros: RegistroPeso[]
  meta: number
}

function formatarData(dataStr: string) {
  const [, mes, dia] = dataStr.split('-')
  return `${dia}/${mes}`
}

export function GraficoPeso({ registros, meta }: Props) {
  if (registros.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Evolução do peso</h3>
        <div className="h-40 flex items-center justify-center text-slate-400 text-sm">
          Registre seu peso para ver o gráfico
        </div>
      </div>
    )
  }

  const dados = registros.slice(-30).map((r) => ({
    data: formatarData(r.data),
    peso: r.peso,
  }))

  const pesos = registros.map((r) => r.peso)
  const minPeso = Math.min(...pesos, meta) - 2
  const maxPeso = Math.max(...pesos) + 2

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-700 mb-4">
        Evolução do peso{' '}
        <span className="text-slate-400 font-normal">(últimos 30 registros)</span>
      </h3>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={dados} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis
            dataKey="data"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            domain={[minPeso, maxPeso]}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
            formatter={(v) => [`${v} kg`, 'Peso']}
          />
          <ReferenceLine
            y={meta}
            stroke="#22c55e"
            strokeDasharray="4 4"
            label={{ value: `Meta ${meta}kg`, fontSize: 11, fill: '#22c55e', position: 'right' }}
          />
          <Line
            type="monotone"
            dataKey="peso"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ r: 3, fill: '#3b82f6' }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
