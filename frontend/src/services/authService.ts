import type { AuthResponse, LoginRequest, Usuario, UsuarioRequest } from '../types/api'
import { api } from './api'

export const authService = {
  login: (dados: LoginRequest) =>
    api.post<AuthResponse>('/auth/login', dados).then((r) => r.data),
  cadastrar: (dados: UsuarioRequest) =>
    api.post<AuthResponse>('/auth/cadastro', dados).then((r) => r.data),
  obterPerfil: () => api.get<Usuario>('/auth/me').then((r) => r.data),
}
