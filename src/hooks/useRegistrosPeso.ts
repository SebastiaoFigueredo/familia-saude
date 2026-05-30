'use client'

import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'
import type { RegistroPeso } from '@/types'

export function useRegistrosPeso(membroId: number) {
  const registros = useLiveQuery(
    () => db.registrosPeso.where('membroId').equals(membroId).sortBy('data'),
    [membroId]
  )

  async function registrarPeso(peso: number, observacao?: string) {
    const hoje = new Date().toISOString().split('T')[0]
    const existente = await db.registrosPeso
      .where({ membroId, data: hoje })
      .first()

    if (existente?.id) {
      await db.registrosPeso.update(existente.id, { peso, observacao })
    } else {
      await db.registrosPeso.add({ membroId, peso, data: hoje, observacao })
    }
  }

  async function removerRegistro(id: number) {
    await db.registrosPeso.delete(id)
  }

  const pesoHoje = registros?.findLast((r) => r.data === new Date().toISOString().split('T')[0])
  const pesoOntem = (() => {
    const ontem = new Date()
    ontem.setDate(ontem.getDate() - 1)
    const ontemStr = ontem.toISOString().split('T')[0]
    return registros?.findLast((r) => r.data === ontemStr)
  })()
  const ultimoRegistro = registros?.[registros.length - 1]

  return {
    registros: registros ?? [],
    carregando: registros === undefined,
    pesoHoje,
    pesoOntem,
    ultimoRegistro,
    registrarPeso,
    removerRegistro,
  }
}
