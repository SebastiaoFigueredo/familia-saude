import type { ClassificacaoIMC, ResultadoIMC } from '@/types'

export function calcularIMC(peso: number, alturaCm: number): ResultadoIMC {
  const alturaM = alturaCm / 100
  const imc = peso / (alturaM * alturaM)

  let classificacao: ClassificacaoIMC
  let label: string

  if (imc < 18.5) {
    classificacao = 'abaixo_do_peso'
    label = 'Abaixo do peso'
  } else if (imc < 25) {
    classificacao = 'peso_normal'
    label = 'Peso normal'
  } else if (imc < 30) {
    classificacao = 'sobrepeso'
    label = 'Sobrepeso'
  } else if (imc < 35) {
    classificacao = 'obesidade_grau1'
    label = 'Obesidade grau I'
  } else if (imc < 40) {
    classificacao = 'obesidade_grau2'
    label = 'Obesidade grau II'
  } else {
    classificacao = 'obesidade_grau3'
    label = 'Obesidade grau III'
  }

  const pesoIdeal = {
    min: parseFloat((18.5 * alturaM * alturaM).toFixed(1)),
    max: parseFloat((24.9 * alturaM * alturaM).toFixed(1)),
  }

  return { valor: parseFloat(imc.toFixed(1)), classificacao, label, pesoIdeal }
}

export function sugerirMetaPeso(peso: number, alturaCm: number): number {
  const alturaM = alturaCm / 100
  const pesoIdealMax = 24.9 * alturaM * alturaM
  // Se já está no peso ideal, mantém o peso atual como meta
  if (peso <= pesoIdealMax) return peso
  return parseFloat(pesoIdealMax.toFixed(1))
}
