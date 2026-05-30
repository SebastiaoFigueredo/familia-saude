'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useMembros } from '@/hooks/useMembros'
import { FormularioCadastro } from '@/components/membros/FormularioCadastro'
import { CartaoMembroResumo } from '@/components/membros/CartaoMembroResumo'
import { ResumoFamilia } from '@/components/membros/ResumoFamilia'
import { Button } from '@/components/ui/Button'
import { getMensagemDoDia } from '@/data/motivacional'

export default function Home() {
  const { membros, carregando, adicionarMembro } = useMembros()
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const router = useRouter()

  if (carregando) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-400">Carregando...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-green-600 text-white px-4 py-5 shadow">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">FamíliaSaúde</h1>
            <p className="text-green-100 text-sm mt-0.5">
              {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </div>
          {membros.length > 0 && !mostrarFormulario && (
            <Button
              variante="secundario"
              tamanho="sm"
              onClick={() => setMostrarFormulario(true)}
              className="border-white/30 text-white hover:bg-white/10"
            >
              + Membro
            </Button>
          )}
        </div>
      </header>

      <main className="flex-1 px-4 py-6 max-w-lg mx-auto w-full">
        {!mostrarFormulario ? (
          <>
            {/* Mensagem motivacional */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-5">
              <p className="text-green-800 text-sm font-medium">💪 {getMensagemDoDia()}</p>
            </div>

            {membros.length === 0 ? (
              <div className="flex flex-col items-center gap-6 py-12 text-center">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-4xl">
                  👨‍👩‍👧‍👦
                </div>
                <div>
                  <p className="text-slate-700 font-medium">Nenhum membro cadastrado ainda</p>
                  <p className="text-slate-400 text-sm mt-1">
                    Cadastre os membros da família para começar o acompanhamento
                  </p>
                </div>
                <Button tamanho="lg" onClick={() => setMostrarFormulario(true)}>
                  Cadastrar primeiro membro
                </Button>
              </div>
            ) : (
              <>
                {/* Resumo da família */}
                <ResumoFamilia />

                {/* Lista de membros */}
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                    Membros da família
                  </h2>
                </div>
                <div className="flex flex-col gap-3">
                  {membros.map((membro) => (
                    <CartaoMembroResumo
                      key={membro.id}
                      membro={membro}
                      onClick={() => router.push(`/membro/${membro.id}`)}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <button
                onClick={() => setMostrarFormulario(false)}
                className="text-slate-500 hover:text-slate-700 text-sm"
              >
                ← Voltar
              </button>
              <h2 className="text-lg font-semibold text-slate-800">Novo membro</h2>
            </div>
            <FormularioCadastro
              onSalvar={async (dados) => {
                await adicionarMembro(dados)
                setMostrarFormulario(false)
              }}
              onCancelar={() => setMostrarFormulario(false)}
            />
          </div>
        )}
      </main>
    </div>
  )
}
