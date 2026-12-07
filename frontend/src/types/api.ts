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
  saldoCaixa: number
  entradasPagas: number
  saidasPagas: number
  pendenteReceber: number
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

export type TipoMovimento = 'ENTRADA' | 'SAIDA'

export type MeioPagamento =
  | 'PIX'
  | 'DINHEIRO'
  | 'CHEQUE'
  | 'CARTAO_CREDITO'
  | 'CARTAO_DEBITO'
  | 'TRANSFERENCIA'
  | 'BOLETO'
  | 'OUTRO'

export type MovimentoCaixa = {
  id: number
  tipo: TipoMovimento
  descricao: string
  valor: number
  dataMovimentacao: string
  meioPagamento: MeioPagamento
  descricaoMeioPagamento: string | null
  pago: boolean
  dataPagamento: string | null
  clienteId: number | null
  servicoId: number | null
}

export type MovimentoCaixaRequest = {
  tipo: TipoMovimento
  descricao: string
  valor: number
  dataMovimentacao: string
  meioPagamento: MeioPagamento
  descricaoMeioPagamento: string | null
  pago: boolean
  dataPagamento: string | null
  clienteId: number | null
  servicoId: number | null
}

export const MEIOS_PAGAMENTO: Array<{ value: MeioPagamento; label: string }> = [
  { value: 'PIX', label: 'Pix' },
  { value: 'DINHEIRO', label: 'Dinheiro' },
  { value: 'CHEQUE', label: 'Cheque' },
  { value: 'CARTAO_CREDITO', label: 'Cartão de crédito' },
  { value: 'CARTAO_DEBITO', label: 'Cartão de débito' },
  { value: 'TRANSFERENCIA', label: 'Transferência' },
  { value: 'BOLETO', label: 'Boleto' },
  { value: 'OUTRO', label: 'Outro' },
]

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
