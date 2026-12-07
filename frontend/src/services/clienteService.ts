import type { Cliente, ClienteRequest } from '../types/api'
import { api } from './api'

export const clienteService = {
  listar: () => api.get<Cliente[]>('/clientes').then((r) => r.data),
  buscarPorId: (id: number) => api.get<Cliente>(`/clientes/${id}`).then((r) => r.data),
  criar: (dados: ClienteRequest) => api.post<Cliente>('/clientes', dados).then((r) => r.data),
  atualizar: (id: number, dados: ClienteRequest) =>
    api.put<Cliente>(`/clientes/${id}`, dados).then((r) => r.data),
  excluir: (id: number) => api.delete(`/clientes/${id}`),
}
