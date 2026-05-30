'use client'

import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'
import type { Refeicao, ItemRefeicao } from '@/types'

export function useRefeicoes(membroId: number) {
  const hoje = new Date().toISOString().split('T')[0]

  const refeicoesHoje = useLiveQuery(
    () => db.refeicoes.where({ membroId, data: hoje }).toArray(),
    [membroId]
  )

  const totalCaloriasHoje =
    refeicoesHoje?.reduce(
      (acc, r) => acc + r.itens.reduce((s, i) => s + i.calorias, 0),
      0
    ) ?? 0

  async function salvarRefeicao(tipo: Refeicao['tipo'], itens: ItemRefeicao[]) {
    const existente = await db.refeicoes.where({ membroId, data: hoje, tipo }).first()
    if (existente?.id) {
      await db.refeicoes.update(existente.id, { itens })
    } else {
      await db.refeicoes.add({ membroId, data: hoje, tipo, itens })
    }
  }

  async function removerRefeicao(id: number) {
    await db.refeicoes.delete(id)
  }

  return {
    refeicoesHoje: refeicoesHoje ?? [],
    totalCaloriasHoje,
    carregando: refeicoesHoje === undefined,
    salvarRefeicao,
    removerRefeicao,
  }
}
