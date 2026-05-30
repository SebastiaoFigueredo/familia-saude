'use client'

import { useEffect } from 'react'
import { db } from '@/lib/db'
import {
  permissaoConcedida,
  enviarNotificacao,
  horarioPassou,
  jaNotificouHoje,
  marcarNotificado,
} from '@/utils/notificacoes'

// Roda uma vez ao abrir o app e verifica todos os lembretes ativos
export function useVerificadorLembretes() {
  useEffect(() => {
    if (!permissaoConcedida()) return

    async function verificar() {
      const hoje = new Date().toISOString().split('T')[0]
      const membros = await db.membros.toArray()
      const configs = await db.configuracaoLembretes.toArray()

      for (const membro of membros) {
        const config = configs.find((c) => c.membroId === membro.id)
        if (!config?.ativo) continue

        const primeiroNome = membro.nome.split(' ')[0]

        // Lembrar de registrar peso
        if (config.lembrarPeso && !jaNotificouHoje(membro.id!, 'peso')) {
          const diasAtras = new Date()
          diasAtras.setDate(diasAtras.getDate() - config.diasSemPeso)
          const limite = diasAtras.toISOString().split('T')[0]
          const ultimoRegistro = await db.registrosPeso
            .where('membroId').equals(membro.id!)
            .filter((r) => r.data >= limite)
            .count()
          if (ultimoRegistro === 0) {
            enviarNotificacao(
              `⚖️ ${primeiroNome}, hora de se pesar!`,
              `Você está há ${config.diasSemPeso}+ dias sem registrar o peso. Mantenha o acompanhamento!`
            )
            marcarNotificado(membro.id!, 'peso')
          }
        }

        // Lembrar de registrar alimentação
        if (
          config.lembrarAlimentacao &&
          horarioPassou(config.horarioAlimentacao) &&
          !jaNotificouHoje(membro.id!, 'alimentacao')
        ) {
          const refeicoes = await db.refeicoes
            .where({ membroId: membro.id!, data: hoje })
            .count()
          if (refeicoes === 0) {
            enviarNotificacao(
              `🍽️ ${primeiroNome}, registrou o que comeu hoje?`,
              'Não esqueça de registrar suas refeições para acompanhar as calorias.'
            )
            marcarNotificado(membro.id!, 'alimentacao')
          }
        }

        // Lembrar de beber água
        if (
          config.lembrarAgua &&
          horarioPassou(config.horarioAgua) &&
          !jaNotificouHoje(membro.id!, 'agua')
        ) {
          const hidratacao = await db.registrosHidratacao
            .where({ membroId: membro.id!, data: hoje })
            .first()
          const meta = hidratacao?.metaDiaria ?? 2000
          if (!hidratacao || hidratacao.quantidade < meta * 0.5) {
            enviarNotificacao(
              `💧 ${primeiroNome}, beba água!`,
              'Você ainda não atingiu metade da sua meta de hidratação de hoje.'
            )
            marcarNotificado(membro.id!, 'agua')
          }
        }
      }
    }

    verificar()
    // Re-verificar a cada 30 minutos enquanto o app estiver aberto
    const intervalo = setInterval(verificar, 30 * 60 * 1000)
    return () => clearInterval(intervalo)
  }, [])
}
