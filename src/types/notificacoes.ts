export interface ConfiguracaoLembretes {
  id?: number
  membroId: number
  ativo: boolean
  lembrarPeso: boolean
  lembrarAlimentacao: boolean
  lembrarAgua: boolean
  horarioAgua: string     // ex: "14:00"
  horarioAlimentacao: string // ex: "20:00"
  diasSemPeso: number    // notificar se sem registro por X dias
}
