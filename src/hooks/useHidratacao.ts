'use client'

import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'

const META_PADRAO_ML = 2000

export function useHidratacao(membroId: number) {
  const hoje = new Date().toISOString().split('T')[0]

  const registroHoje = useLiveQuery(
    () => db.registrosHidratacao.where({ membroId, data: hoje }).first(),
    [membroId]
  )

  const totalHoje = registroHoje?.quantidade ?? 0
  const meta = registroHoje?.metaDiaria ?? META_PADRAO_ML
  const percentual = Math.min(100, Math.round((totalHoje / meta) * 100))

  async function adicionarAgua(ml: number) {
    if (registroHoje?.id) {
      await db.registrosHidratacao.update(registroHoje.id, {
        quantidade: totalHoje + ml,
      })
    } else {
      await db.registrosHidratacao.add({
        membroId,
        data: hoje,
        quantidade: ml,
        metaDiaria: META_PADRAO_ML,
      })
    }
  }

  async function resetarHoje() {
    if (registroHoje?.id) {
      await db.registrosHidratacao.update(registroHoje.id, { quantidade: 0 })
    }
  }

  return {
    totalHoje,
    meta,
    percentual,
    atingiuMeta: totalHoje >= meta,
    adicionarAgua,
    resetarHoje,
  }
}
