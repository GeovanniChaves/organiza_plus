import type { Usuario, UsuarioRequest } from '../types/api'
import { api } from './api'

export const usuarioService = {
  listar: () => api.get<Usuario[]>('/usuarios').then((r) => r.data),
  criar: (dados: UsuarioRequest) => api.post<Usuario>('/usuarios', dados).then((r) => r.data),
}
