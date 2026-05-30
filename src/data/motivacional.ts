export const mensagensMotivacionais: string[] = [
  'Cada passo conta. Continue firme!',
  'O progresso, não a perfeição, é o que importa.',
  'Você é mais forte do que pensa.',
  'Um dia de cada vez. Você está no caminho certo!',
  'Pequenas mudanças, grandes resultados.',
  'Consistência é o segredo do sucesso.',
  'Seu corpo agradece cada escolha saudável.',
  'Acredite no processo. Os resultados virão.',
  'Cada registro é um passo em direção à sua meta.',
  'Você começou. Isso já é uma vitória!',
  'Hidratação, movimento e foco. Você consegue!',
  'A jornada de mil quilômetros começa com um único passo.',
  'Cuide de você. Você merece.',
  'A mudança começa com uma decisão. Você já tomou a sua.',
  'Foco na meta, não no obstáculo.',
]

export function getMensagemDoDia(): string {
  const hoje = new Date()
  const indice = (hoje.getDate() + hoje.getMonth()) % mensagensMotivacionais.length
  return mensagensMotivacionais[indice]
}
