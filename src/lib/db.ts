import Dexie, { type EntityTable } from 'dexie'
import type {
  Membro,
  RegistroPeso,
  RegistroExercicio,
  Refeicao,
  RegistroHidratacao,
} from '@/types'
import type { ConfiguracaoLembretes } from '@/types/notificacoes'

class AppDB extends Dexie {
  membros!: EntityTable<Membro, 'id'>
  registrosPeso!: EntityTable<RegistroPeso, 'id'>
  registrosExercicio!: EntityTable<RegistroExercicio, 'id'>
  refeicoes!: EntityTable<Refeicao, 'id'>
  registrosHidratacao!: EntityTable<RegistroHidratacao, 'id'>
  configuracaoLembretes!: EntityTable<ConfiguracaoLembretes, 'id'>

  constructor() {
    super('emagrecimento-app')
    this.version(1).stores({
      membros: '++id, nome',
      registrosPeso: '++id, membroId, data',
      registrosExercicio: '++id, membroId, data',
      refeicoes: '++id, membroId, data',
      registrosHidratacao: '++id, membroId, data',
    })
    this.version(2).stores({
      membros: '++id, nome',
      registrosPeso: '++id, membroId, data',
      registrosExercicio: '++id, membroId, data',
      refeicoes: '++id, membroId, data',
      registrosHidratacao: '++id, membroId, data',
      configuracaoLembretes: '++id, membroId',
    })
  }
}

export const db = new AppDB()
