'use client'

import { useState, useEffect } from 'react'

const CHAVE = 'membro-ativo-id'

export function useMembroAtivo() {
  const [membroAtivoId, setMembroAtivoId] = useState<number | null>(null)

  useEffect(() => {
    const salvo = localStorage.getItem(CHAVE)
    if (salvo) setMembroAtivoId(parseInt(salvo))
  }, [])

  function definirMembroAtivo(id: number) {
    localStorage.setItem(CHAVE, String(id))
    setMembroAtivoId(id)
  }

  function limparMembroAtivo() {
    localStorage.removeItem(CHAVE)
    setMembroAtivoId(null)
  }

  return { membroAtivoId, definirMembroAtivo, limparMembroAtivo }
}
