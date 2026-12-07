export type Cliente = {
  id: number
  nome: string
  telefone: string
  email: string
  observacoes: string
}

export type ClienteRequest = {
  nome: string
  telefone: string
  email: string
  observacoes: string
}

export type Servico = {
  id: number
  titulo: string
  descricao: string
  valor: number
  status: string
  dataCriacao: string
  dataConclusao: string | null
  clienteId: number
}

export type ServicoRequest = {
  titulo: string
  descricao: string
  valor: number
  status: string
  dataCriacao: string
  dataConclusao: string | null
  clienteId: number
}

export type Anotacao = {
  id: number
  texto: string
  dataCriacao: string
  clienteId: number
  servicoId: number | null
}

export type AnotacaoRequest = {
  texto: string
  clienteId: number
  servicoId: number | null
}

export type DashboardResumo = {
  totalClientes: number
  totalServicos: number
  totalAnotacoes: number
}

export type Usuario = {
  id: number
  nome: string
  email: string
}

export type UsuarioRequest = {
  nome: string
  email: string
  senha: string
}

export type LoginRequest = {
  email: string
  senha: string
}

export type AuthResponse = {
  token: string
  tipo: string
  usuario: Usuario
}

export const TIPOS_JUROS = ['SIMPLES', 'ESPECIAL'] as const
export type TipoJuros = (typeof TIPOS_JUROS)[number]

export const STATUS_SERVICO = [
  'Pendente',
  'Em andamento',
  'Concluído',
  'Cancelado',
] as const
