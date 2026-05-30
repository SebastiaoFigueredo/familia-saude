'use client'

import { BarraNavegacao } from './BarraNavegacao'
import { SeletorMembroAtivo } from './SeletorMembroAtivo'
import { useVerificadorLembretes } from '@/hooks/useVerificadorLembretes'

function VerificadorLembretes() {
  useVerificadorLembretes()
  return null
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <VerificadorLembretes />
      <SeletorMembroAtivo />
      <div className="pb-28">
        {children}
      </div>
      <BarraNavegacao />
    </>
  )
}
