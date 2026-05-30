'use client'

import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'
import type { RegistroExercicio } from '@/types'

export function useExercicios(membroId: number) {
  const hoje = new Date().toISOString().split('T')[0]

  const todos = useLiveQuery(
    () => db.registrosExercicio.where('membroId').equals(membroId).sortBy('data'),
    [membroId]
  )

  const exerciciosHoje = useLiveQuery(
    () => db.registrosExercicio.where({ membroId, data: hoje }).toArray(),
    [membroId]
  )

  async function registrarExercicio(
    tipo: RegistroExercicio['tipo'],
    duracao?: number,
    descricao?: string
  ) {
    await db.registrosExercicio.add({ membroId, tipo, duracao, descricao, data: hoje })
  }

  async function removerExercicio(id: number) {
    await db.registrosExercicio.delete(id)
  }

  return {
    todos: todos ?? [],
    exerciciosHoje: exerciciosHoje ?? [],
    carregando: todos === undefined,
    registrarExercicio,
    removerExercicio,
  }
}
