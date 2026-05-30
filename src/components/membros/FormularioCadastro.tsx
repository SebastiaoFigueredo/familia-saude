'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { calcularIMC, sugerirMetaPeso } from '@/utils/imc'
import type { Membro } from '@/types'

interface Props {
  onSalvar: (dados: Omit<Membro, 'id' | 'criadoEm'>) => Promise<void>
  onCancelar?: () => void
}

interface Erros {
  nome?: string
  altura?: string
  peso?: string
  dataNascimento?: string
}

export function FormularioCadastro({ onSalvar, onCancelar }: Props) {
  const [nome, setNome] = useState('')
  const [sexo, setSexo] = useState<'masculino' | 'feminino'>('masculino')
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')
  const [dataNascimento, setDataNascimento] = useState('')
  const [metaPeso, setMetaPeso] = useState('')
  const [erros, setErros] = useState<Erros>({})
  const [salvando, setSalvando] = useState(false)

  const alturaNum = parseFloat(altura)
  const pesoNum = parseFloat(peso)
  const imcInfo =
    alturaNum > 0 && pesoNum > 0 ? calcularIMC(pesoNum, alturaNum) : null

  function handlePesoOuAlturaChange(novoPeso: string, novaAltura: string) {
    const p = parseFloat(novoPeso)
    const a = parseFloat(novaAltura)
    if (p > 0 && a > 0) {
      const meta = sugerirMetaPeso(p, a)
      setMetaPeso(String(meta))
    }
  }

  function validar(): boolean {
    const novosErros: Erros = {}
    if (!nome.trim()) novosErros.nome = 'Nome é obrigatório'
    if (!altura || alturaNum < 50 || alturaNum > 250)
      novosErros.altura = 'Altura inválida (entre 50 e 250 cm)'
    if (!peso || pesoNum < 20 || pesoNum > 300)
      novosErros.peso = 'Peso inválido (entre 20 e 300 kg)'
    if (!dataNascimento) novosErros.dataNascimento = 'Data de nascimento é obrigatória'
    setErros(novosErros)
    return Object.keys(novosErros).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validar()) return
    setSalvando(true)
    try {
      await onSalvar({
        nome: nome.trim(),
        sexo,
        altura: alturaNum,
        dataNascimento,
        metaPeso: parseFloat(metaPeso) || sugerirMetaPeso(pesoNum, alturaNum),
      })
    } finally {
      setSalvando(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Input
        label="Nome completo"
        placeholder="Ex: João Silva"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        erro={erros.nome}
      />

      <Select
        label="Sexo"
        value={sexo}
        onChange={(e) => setSexo(e.target.value as 'masculino' | 'feminino')}
        opcoes={[
          { valor: 'masculino', label: 'Masculino' },
          { valor: 'feminino', label: 'Feminino' },
        ]}
      />

      <Input
        label="Data de nascimento"
        type="date"
        value={dataNascimento}
        onChange={(e) => setDataNascimento(e.target.value)}
        erro={erros.dataNascimento}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Altura"
          type="number"
          placeholder="170"
          sufixo="cm"
          value={altura}
          onChange={(e) => {
            setAltura(e.target.value)
            handlePesoOuAlturaChange(peso, e.target.value)
          }}
          erro={erros.altura}
          min={50}
          max={250}
        />
        <Input
          label="Peso atual"
          type="number"
          placeholder="80"
          sufixo="kg"
          value={peso}
          onChange={(e) => {
            setPeso(e.target.value)
            handlePesoOuAlturaChange(e.target.value, altura)
          }}
          erro={erros.peso}
          min={20}
          max={300}
          step={0.1}
        />
      </div>

      {imcInfo && (
        <div className="rounded-lg bg-slate-100 p-3 text-sm">
          <p className="font-medium text-slate-700">
            IMC atual: <span className="text-green-700">{imcInfo.valor}</span>
            {' — '}
            <span className="text-slate-600">{imcInfo.label}</span>
          </p>
          <p className="mt-1 text-slate-500">
            Faixa de peso saudável: {imcInfo.pesoIdeal.min} – {imcInfo.pesoIdeal.max} kg
          </p>
        </div>
      )}

      <Input
        label="Meta de peso"
        type="number"
        sufixo="kg"
        value={metaPeso}
        onChange={(e) => setMetaPeso(e.target.value)}
        placeholder="Calculada automaticamente"
        min={20}
        max={300}
        step={0.1}
      />
      {imcInfo && (
        <p className="-mt-3 text-xs text-slate-500">
          Meta sugerida com base no seu IMC. Você pode ajustar livremente.
        </p>
      )}

      <div className="flex gap-3 pt-2">
        <Button type="submit" tamanho="lg" className="flex-1" disabled={salvando}>
          {salvando ? 'Salvando...' : 'Cadastrar membro'}
        </Button>
        {onCancelar && (
          <Button type="button" variante="secundario" tamanho="lg" onClick={onCancelar}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  )
}
