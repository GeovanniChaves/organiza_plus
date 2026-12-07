import type { Anotacao, AnotacaoRequest } from '../types/api'
import { api } from './api'

export const anotacaoService = {
  listar: () => api.get<Anotacao[]>('/anotacoes').then((r) => r.data),
  buscarPorId: (id: number) => api.get<Anotacao>(`/anotacoes/${id}`).then((r) => r.data),
  criar: (dados: AnotacaoRequest) =>
    api.post<Anotacao>('/anotacoes', dados).then((r) => r.data),
  atualizar: (id: number, dados: AnotacaoRequest) =>
    api.put<Anotacao>(`/anotacoes/${id}`, dados).then((r) => r.data),
  excluir: (id: number) => api.delete(`/anotacoes/${id}`),
}
