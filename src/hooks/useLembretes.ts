'use client'

import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'
import type { ConfiguracaoLembretes } from '@/types/notificacoes'

const PADRAO: Omit<ConfiguracaoLembretes, 'id' | 'membroId'> = {
  ativo: true,
  lembrarPeso: true,
  lembrarAlimentacao: true,
  lembrarAgua: true,
  horarioAgua: '14:00',
  horarioAlimentacao: '20:00',
  diasSemPeso: 3,
}

export function useLembretes(membroId: number) {
  const config = useLiveQuery(
    () => db.configuracaoLembretes.where({ membroId }).first(),
    [membroId]
  )

  async function salvarConfig(dados: Partial<ConfiguracaoLembretes>) {
    const existente = await db.configuracaoLembretes.where({ membroId }).first()
    if (existente?.id) {
      await db.configuracaoLembretes.update(existente.id, dados)
    } else {
      await db.configuracaoLembretes.add({ ...PADRAO, ...dados, membroId })
    }
  }

  async function garantirConfig() {
    const existente = await db.configuracaoLembretes.where({ membroId }).first()
    if (!existente) {
      await db.configuracaoLembretes.add({ ...PADRAO, membroId })
    }
    return existente ?? { ...PADRAO, membroId }
  }

  return {
    config: config ?? { ...PADRAO, membroId },
    carregando: config === undefined,
    salvarConfig,
    garantirConfig,
  }
}
