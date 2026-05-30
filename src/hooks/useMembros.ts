'use client'

import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'
import type { Membro } from '@/types'

export function useMembros() {
  const membros = useLiveQuery(() => db.membros.toArray(), [])

  async function adicionarMembro(dados: Omit<Membro, 'id' | 'criadoEm'>) {
    await db.membros.add({ ...dados, criadoEm: new Date().toISOString() })
  }

  async function atualizarMembro(id: number, dados: Partial<Membro>) {
    await db.membros.update(id, dados)
  }

  async function removerMembro(id: number) {
    await db.membros.delete(id)
  }

  return {
    membros: membros ?? [],
    carregando: membros === undefined,
    adicionarMembro,
    atualizarMembro,
    removerMembro,
  }
}
