import type { Alimento } from '@/types'

export const alimentosBase: Alimento[] = [
  // Grãos e carboidratos
  { id: 1, nome: 'Arroz branco cozido', caloriasPor100g: 128, categoria: 'graos', porcaoPadrao: 150 },
  { id: 2, nome: 'Feijão carioca cozido', caloriasPor100g: 76, categoria: 'graos', porcaoPadrao: 100 },
  { id: 3, nome: 'Feijão preto cozido', caloriasPor100g: 77, categoria: 'graos', porcaoPadrao: 100 },
  { id: 4, nome: 'Macarrão cozido', caloriasPor100g: 131, categoria: 'graos', porcaoPadrao: 150 },
  { id: 5, nome: 'Pão francês', caloriasPor100g: 300, categoria: 'graos', porcaoPadrao: 50 },

  // Proteínas
  { id: 6, nome: 'Frango grelhado (peito)', caloriasPor100g: 159, categoria: 'proteinas', porcaoPadrao: 150 },
  { id: 7, nome: 'Frango assado (coxa)', caloriasPor100g: 215, categoria: 'proteinas', porcaoPadrao: 150 },
  { id: 8, nome: 'Ovo cozido', caloriasPor100g: 155, categoria: 'proteinas', porcaoPadrao: 60 },
  { id: 9, nome: 'Ovo mexido', caloriasPor100g: 149, categoria: 'proteinas', porcaoPadrao: 60 },
  { id: 10, nome: 'Carne bovina grelhada (patinho)', caloriasPor100g: 219, categoria: 'proteinas', porcaoPadrao: 150 },
  { id: 11, nome: 'Carne bovina (alcatra)', caloriasPor100g: 211, categoria: 'proteinas', porcaoPadrao: 150 },
  { id: 12, nome: 'Tilápia grelhada', caloriasPor100g: 96, categoria: 'proteinas', porcaoPadrao: 150 },
  { id: 13, nome: 'Atum em água (lata)', caloriasPor100g: 103, categoria: 'proteinas', porcaoPadrao: 85 },
  { id: 14, nome: 'Salmão grelhado', caloriasPor100g: 208, categoria: 'proteinas', porcaoPadrao: 150 },

  // Vegetais e saladas
  { id: 15, nome: 'Alface', caloriasPor100g: 14, categoria: 'vegetais', porcaoPadrao: 50 },
  { id: 16, nome: 'Tomate', caloriasPor100g: 18, categoria: 'vegetais', porcaoPadrao: 100 },
  { id: 17, nome: 'Cenoura crua', caloriasPor100g: 34, categoria: 'vegetais', porcaoPadrao: 80 },
  { id: 18, nome: 'Brócolis cozido', caloriasPor100g: 35, categoria: 'vegetais', porcaoPadrao: 100 },
  { id: 19, nome: 'Abobrinha cozida', caloriasPor100g: 17, categoria: 'vegetais', porcaoPadrao: 100 },
  { id: 20, nome: 'Chuchu cozido', caloriasPor100g: 19, categoria: 'vegetais', porcaoPadrao: 100 },

  // Frutas
  { id: 21, nome: 'Banana', caloriasPor100g: 89, categoria: 'frutas', porcaoPadrao: 120 },
  { id: 22, nome: 'Maçã', caloriasPor100g: 52, categoria: 'frutas', porcaoPadrao: 150 },
  { id: 23, nome: 'Laranja', caloriasPor100g: 47, categoria: 'frutas', porcaoPadrao: 150 },
  { id: 24, nome: 'Mamão', caloriasPor100g: 43, categoria: 'frutas', porcaoPadrao: 200 },

  // Laticínios
  { id: 25, nome: 'Leite integral', caloriasPor100g: 61, categoria: 'laticinios', porcaoPadrao: 200 },
  { id: 26, nome: 'Iogurte natural', caloriasPor100g: 59, categoria: 'laticinios', porcaoPadrao: 170 },
  { id: 27, nome: 'Queijo mussarela', caloriasPor100g: 280, categoria: 'laticinios', porcaoPadrao: 30 },

  // Outros
  { id: 28, nome: 'Azeite de oliva', caloriasPor100g: 884, categoria: 'outros', porcaoPadrao: 10 },
  { id: 29, nome: 'Manteiga', caloriasPor100g: 717, categoria: 'outros', porcaoPadrao: 10 },
  { id: 30, nome: 'Café sem açúcar', caloriasPor100g: 2, categoria: 'outros', porcaoPadrao: 200 },
]

export function calcularCalorias(alimentoId: number, quantidadeGramas: number): number {
  const alimento = alimentosBase.find((a) => a.id === alimentoId)
  if (!alimento) return 0
  return Math.round((alimento.caloriasPor100g * quantidadeGramas) / 100)
}
