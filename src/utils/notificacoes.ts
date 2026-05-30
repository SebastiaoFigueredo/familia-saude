export async function solicitarPermissao(): Promise<boolean> {
  if (!('Notification' in window)) return false
  if (Notification.permission === 'granted') return true
  if (Notification.permission === 'denied') return false
  const result = await Notification.requestPermission()
  return result === 'granted'
}

export function permissaoConcedida(): boolean {
  if (typeof window === 'undefined') return false
  return 'Notification' in window && Notification.permission === 'granted'
}

export function enviarNotificacao(titulo: string, corpo: string, icone = '/icons/icon-192.png') {
  if (!permissaoConcedida()) return
  new Notification(titulo, { body: corpo, icon: icone, badge: icone })
}

// Verifica se um horário (ex: "14:00") já passou hoje e ainda não foi notificado
export function horarioPassou(horario: string): boolean {
  const [h, m] = horario.split(':').map(Number)
  const agora = new Date()
  return agora.getHours() > h || (agora.getHours() === h && agora.getMinutes() >= m)
}

// Chave para controlar se já notificou hoje (evitar spam)
function chaveNotificacao(membroId: number, tipo: string): string {
  const hoje = new Date().toISOString().split('T')[0]
  return `notif-${membroId}-${tipo}-${hoje}`
}

export function jaNotificouHoje(membroId: number, tipo: string): boolean {
  return localStorage.getItem(chaveNotificacao(membroId, tipo)) === '1'
}

export function marcarNotificado(membroId: number, tipo: string) {
  localStorage.setItem(chaveNotificacao(membroId, tipo), '1')
}
