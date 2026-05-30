'use client'

import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'

export function useResumoMembro(membroId: number) {
  const hoje = new Date().toISOString().split('T')[0]
  const seteDiasAtras = new Date()
  seteDiasAtras.setDate(seteDiasAtras.getDate() - 7)
  const seteDiasAtrasStr = seteDiasAtras.toISOString().split('T')[0]

  const ultimoPeso = useLiveQuery(async () => {
    const registros = await db.registrosPeso
      .where('membroId').equals(membroId)
      .sortBy('data')
    return registros[registros.length - 1] ?? null
  }, [membroId])

  const pesoSemanaPassada = useLiveQuery(async () => {
    const registros = await db.registrosPeso
      .where('membroId').equals(membroId)
      .filter((r) => r.data >= seteDiasAtrasStr && r.data < hoje)
      .sortBy('data')
    return registros[0] ?? null
  }, [membroId])

  const treinouHoje = useLiveQuery(async () => {
    const count = await db.registrosExercicio
      .where({ membroId, data: hoje })
      .count()
    return count > 0
  }, [membroId])

  const variacao =
    ultimoPeso?.peso && pesoSemanaPassada?.peso
      ? parseFloat((ultimoPeso.peso - pesoSemanaPassada.peso).toFixed(1))
      : null

  return {
    ultimoPeso: ultimoPeso ?? null,
    variacao,
    treinouHoje: treinouHoje ?? false,
    carregando: ultimoPeso === undefined,
  }
}
