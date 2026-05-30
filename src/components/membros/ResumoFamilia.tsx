'use client'

import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'

export function ResumoFamilia() {
  const hoje = new Date().toISOString().split('T')[0]

  const totalMembros = useLiveQuery(() => db.membros.count(), [])

  const treinosHoje = useLiveQuery(
    () => db.registrosExercicio.where('data').equals(hoje).count(),
    []
  )

  const registrosHoje = useLiveQuery(
    () => db.registrosPeso.where('data').equals(hoje).count(),
    []
  )

  if (!totalMembros) return null

  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      <div className="bg-white rounded-xl border border-slate-100 p-3 text-center shadow-sm">
        <p className="text-2xl font-bold text-slate-800">{totalMembros}</p>
        <p className="text-xs text-slate-400 mt-0.5">membros</p>
      </div>
      <div className="bg-white rounded-xl border border-slate-100 p-3 text-center shadow-sm">
        <p className="text-2xl font-bold text-green-600">{treinosHoje ?? 0}</p>
        <p className="text-xs text-slate-400 mt-0.5">treinos hoje</p>
      </div>
      <div className="bg-white rounded-xl border border-slate-100 p-3 text-center shadow-sm">
        <p className="text-2xl font-bold text-blue-600">{registrosHoje ?? 0}</p>
        <p className="text-xs text-slate-400 mt-0.5">pesagens hoje</p>
      </div>
    </div>
  )
}
