'use client'

import { use, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'
import { useRegistrosPeso } from '@/hooks/useRegistrosPeso'
import { calcularIMC } from '@/utils/imc'
import { CartaoResumo } from '@/components/dashboard/CartaoResumo'
import { BarraProgresso } from '@/components/dashboard/BarraProgresso'
import { GraficoPeso } from '@/components/dashboard/GraficoPeso'
import { ModalRegistrarPeso } from '@/components/dashboard/ModalRegistrarPeso'
import { PainelExercicios } from '@/components/dashboard/PainelExercicios'
import { PainelHidratacao } from '@/components/dashboard/PainelHidratacao'
import { PainelAlimentacao } from '@/components/alimentacao/PainelAlimentacao'
import { PainelLembretes } from '@/components/lembretes/PainelLembretes'
import { Button } from '@/components/ui/Button'
import { useMembroAtivo } from '@/hooks/useMembroAtivo'

const coresAvatar = ['bg-green-500','bg-blue-500','bg-purple-500','bg-orange-500','bg-pink-500','bg-teal-500']
const iniciais = (nome: string) => nome.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()

export default function PaginaMembro({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const membroId = parseInt(id)
  const router = useRouter()
  const [modalPeso, setModalPeso] = useState(false)
  const { definirMembroAtivo } = useMembroAtivo()

  useEffect(() => { definirMembroAtivo(membroId) }, [membroId])

  const membro = useLiveQuery(() => db.membros.get(membroId), [membroId])
  const { registros, carregando, pesoHoje, ultimoRegistro, registrarPeso } = useRegistrosPeso(membroId)

  if (!membro || carregando) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-400">Carregando...</p>
      </div>
    )
  }

  const pesoAtual = pesoHoje?.peso ?? ultimoRegistro?.peso
  const pesoAnterior = (() => {
    if (!pesoAtual) return undefined
    const semUltimo = registros.filter((r) => r.peso !== pesoAtual || r.id !== (pesoHoje ?? ultimoRegistro)?.id)
    return semUltimo[semUltimo.length - 1]?.peso
  })()

  const variacao = pesoAtual && pesoAnterior ? pesoAtual - pesoAnterior : null
  const imcInfo = pesoAtual ? calcularIMC(pesoAtual, membro.altura) : null
  const pesoInicial = registros[0]?.peso ?? pesoAtual ?? membro.metaPeso

  const corAvatar = coresAvatar[(membro.id ?? 0) % coresAvatar.length]

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Cabeçalho */}
      <header className="bg-green-600 text-white px-4 pt-5 pb-8 shadow">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => router.push('/')}
            className="text-green-100 hover:text-white text-sm mb-4 flex items-center gap-1"
          >
            ← Voltar
          </button>
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-full ${corAvatar} flex items-center justify-center text-white font-bold text-xl border-2 border-white/30`}>
              {iniciais(membro.nome)}
            </div>
            <div>
              <h1 className="text-xl font-bold">{membro.nome}</h1>
              <p className="text-green-100 text-sm">{membro.altura} cm · Meta: {membro.metaPeso} kg</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 max-w-lg mx-auto w-full -mt-4">
        {/* Botão registrar peso */}
        <Button
          tamanho="lg"
          className="w-full mb-6 shadow"
          onClick={() => setModalPeso(true)}
        >
          {pesoHoje ? '✏️ Atualizar peso de hoje' : '⚖️ Registrar peso de hoje'}
        </Button>

        {/* Cards de resumo */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <CartaoResumo
            icone="⚖️"
            titulo="Peso atual"
            valor={pesoAtual ? `${pesoAtual} kg` : '—'}
            descricao={
              variacao !== null
                ? variacao > 0
                  ? `+${variacao.toFixed(1)} kg vs anterior`
                  : variacao < 0
                  ? `${variacao.toFixed(1)} kg vs anterior`
                  : 'Igual ao anterior'
                : 'Nenhum registro ainda'
            }
            cor={variacao !== null && variacao < 0 ? 'verde' : variacao !== null && variacao > 0 ? 'laranja' : 'azul'}
          />
          <CartaoResumo
            icone="📊"
            titulo="IMC"
            valor={imcInfo ? String(imcInfo.valor) : '—'}
            descricao={imcInfo?.label}
            cor="roxo"
          />
        </div>

        {/* Barra de progresso */}
        {pesoAtual && (
          <div className="mb-4">
            <BarraProgresso
              pesoInicial={pesoInicial}
              pesoAtual={pesoAtual}
              pesoMeta={membro.metaPeso}
            />
          </div>
        )}

        {/* Gráfico */}
        <div className="mb-4">
          <GraficoPeso registros={registros} meta={membro.metaPeso} />
        </div>

        {/* Alimentação */}
        <div className="mb-4">
          <PainelAlimentacao membroId={membroId} />
        </div>

        {/* Exercícios e hidratação */}
        <div className="mb-4">
          <PainelExercicios membroId={membroId} />
        </div>
        <div className="mb-4">
          <PainelHidratacao membroId={membroId} />
        </div>

        {/* Lembretes */}
        <div className="mb-4">
          <PainelLembretes membroId={membroId} />
        </div>

        {/* Histórico recente */}
        {registros.length > 0 && (
          <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Histórico recente</h3>
            <div className="flex flex-col gap-2">
              {[...registros].reverse().slice(0, 7).map((r) => {
                const [, mes, dia] = r.data.split('-')
                return (
                  <div key={r.id} className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">{dia}/{mes}</span>
                    <span className="font-medium text-slate-800">{r.peso} kg</span>
                    {r.observacao && (
                      <span className="text-slate-400 text-xs truncate max-w-[120px]">{r.observacao}</span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </main>

      {/* Modal registrar peso */}
      {modalPeso && (
        <ModalRegistrarPeso
          pesoAnterior={pesoHoje?.peso ?? ultimoRegistro?.peso}
          onSalvar={registrarPeso}
          onFechar={() => setModalPeso(false)}
        />
      )}
    </div>
  )
}
