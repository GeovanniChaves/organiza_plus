import axios from 'axios'

type ApiErrorBody = {
  mensagem?: string
  message?: string
  error?: string
}

const TECHNICAL_PATTERNS = [
  /could not execute statement/i,
  /hibernate/i,
  /jdbc/i,
  /sql/i,
  /org\.springframework/i,
  /java\./i,
  /exception/i,
  /stacktrace/i,
  /json parse error/i,
  /cannot deserialize/i,
]

function traduzirMensagemTecnica(mensagem: string): string | null {
  const texto = mensagem.trim()
  if (!texto) return null

  if (/duplicate key|unique constraint|uk_/i.test(texto)) {
    return 'Já existe um registro cadastrado com este e-mail.'
  }

  if (/foreign key constraint|violates foreign key|referential integrity/i.test(texto)) {
    return 'Não é possível excluir este registro pois existem serviços ou anotações vinculados a ele.'
  }

  if (/not-null|null value in column|cannot be null/i.test(texto)) {
    return 'Preencha todos os campos obrigatórios antes de continuar.'
  }

  if (TECHNICAL_PATTERNS.some((pattern) => pattern.test(texto))) {
    return null
  }

  return texto
}

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return 'O servidor demorou para responder. Tente novamente em instantes.'
    }

    if (!error.response) {
      return 'Não foi possível conectar à API. Verifique se o backend Spring Boot está em execução.'
    }

    const status = error.response.status
    const data = error.response.data as ApiErrorBody | string | undefined

    const rawMessage =
      typeof data === 'string'
        ? data
        : data && typeof data === 'object'
          ? (data.mensagem ?? data.message ?? '')
          : ''

    if (rawMessage) {
      const amigavel = traduzirMensagemTecnica(rawMessage)
      if (amigavel) return amigavel
    }

    if (status === 401) {
      return 'Sessão inválida ou expirada. Faça login novamente.'
    }

    if (status === 400 || status === 422) {
      return 'Dados inválidos. Revise os campos obrigatórios e tente novamente.'
    }

    if (status === 404) {
      return 'Registro não encontrado.'
    }

    if (status === 409) {
      return 'Conflito ao salvar os dados. Verifique se o registro já existe ou possui vínculos.'
    }

    if (status >= 500) {
      return 'Ocorreu uma falha interna ao processar a solicitação. Verifique se o backend e o banco de dados estão ativos.'
    }

    return 'Não foi possível concluir esta operação.'
  }

  return 'Ocorreu um erro inesperado. Tente novamente.'
}
