import type { MovimentoCaixa, MovimentoCaixaRequest } from '../types/api'
import { api } from './api'

export const livroCaixaService = {
  listar: () => api.get<MovimentoCaixa[]>('/livro-caixa').then((r) => r.data),
  criar: (dados: MovimentoCaixaRequest) =>
    api.post<MovimentoCaixa>('/livro-caixa', dados).then((r) => r.data),
  atualizar: (id: number, dados: MovimentoCaixaRequest) =>
    api.put<MovimentoCaixa>(`/livro-caixa/${id}`, dados).then((r) => r.data),
  excluir: (id: number) => api.delete(`/livro-caixa/${id}`),
}
