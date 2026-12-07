import type { Servico, ServicoRequest } from '../types/api'
import { api } from './api'

export const servicoService = {
  listar: () => api.get<Servico[]>('/servicos').then((r) => r.data),
  buscarPorId: (id: number) => api.get<Servico>(`/servicos/${id}`).then((r) => r.data),
  criar: (dados: ServicoRequest) => api.post<Servico>('/servicos', dados).then((r) => r.data),
  atualizar: (id: number, dados: ServicoRequest) =>
    api.put<Servico>(`/servicos/${id}`, dados).then((r) => r.data),
  excluir: (id: number) => api.delete(`/servicos/${id}`),
}
