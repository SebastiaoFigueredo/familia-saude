export interface Membro {
  id?: number
  nome: string
  altura: number // cm
  dataNascimento: string // ISO date
  sexo: 'masculino' | 'feminino'
  metaPeso: number // kg
  avatar?: string
  criadoEm: string
}

export interface RegistroPeso {
  id?: number
  membroId: number
  peso: number // kg
  data: string // ISO date
  observacao?: string
}

export interface RegistroExercicio {
  id?: number
  membroId: number
  tipo: 'academia' | 'caminhada' | 'outro'
  duracao?: number // minutos
  descricao?: string
  data: string // ISO date
}

export interface Refeicao {
  id?: number
  membroId: number
  data: string // ISO date
  tipo: 'cafe' | 'almoco' | 'jantar' | 'lanche'
  itens: ItemRefeicao[]
}

export interface ItemRefeicao {
  alimentoId: number
  nome: string
  quantidade: number // gramas
  calorias: number
}

export interface RegistroHidratacao {
  id?: number
  membroId: number
  data: string // ISO date
  quantidade: number // ml
  metaDiaria: number // ml
}

export interface Alimento {
  id: number
  nome: string
  caloriasPor100g: number
  categoria: 'graos' | 'proteinas' | 'vegetais' | 'frutas' | 'laticinios' | 'outros'
  porcaoPadrao?: number // gramas
}

export type ClassificacaoIMC =
  | 'abaixo_do_peso'
  | 'peso_normal'
  | 'sobrepeso'
  | 'obesidade_grau1'
  | 'obesidade_grau2'
  | 'obesidade_grau3'

export interface ResultadoIMC {
  valor: number
  classificacao: ClassificacaoIMC
  label: string
  pesoIdeal: { min: number; max: number }
}
