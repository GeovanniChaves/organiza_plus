const moeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function formatarMoeda(valor: number | string | null | undefined): string {
  const numero = typeof valor === 'string' ? parseNumeroBR(valor) : valor
  if (numero === null || numero === undefined || Number.isNaN(numero)) {
    return '—'
  }
  return moeda.format(numero)
}

export function parseNumeroBR(valor: string): number {
  const limpo = valor.trim().replace(/\s+/g, '')
  if (!limpo) return Number.NaN

  // Se contém vírgula, assume separador decimal brasileiro (ex: 1.234,56 ou 1000,50)
  if (limpo.includes(',')) {
    const semMilhar = limpo.replace(/\./g, '').replace(',', '.')
    return Number(semMilhar)
  }

  return Number(limpo)
}

export function formatarData(valor: string | null | undefined): string {
  if (!valor) return '—'
  const [ano, mes, dia] = valor.split('T')[0].split('-')
  if (!ano || !mes || !dia) return valor
  return `${dia}/${mes}/${ano}`
}

export function formatarDataHora(valor: string | null | undefined): string {
  if (!valor) return '—'
  const data = new Date(valor)
  if (Number.isNaN(data.getTime())) {
    return formatarData(valor)
  }
  return data.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function hojeISO(): string {
  const agora = new Date()
  const offset = agora.getTimezoneOffset()
  const local = new Date(agora.getTime() - offset * 60_000)
  return local.toISOString().slice(0, 10)
}
