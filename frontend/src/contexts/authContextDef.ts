import { createContext } from 'react'
import type { LoginRequest, Usuario, UsuarioRequest } from '../types/api'

export type AuthContextValue = {
  usuario: Usuario | null
  token: string | null
  isAuthenticated: boolean
  carregandoSessao: boolean
  login: (dados: LoginRequest) => Promise<void>
  cadastrar: (dados: UsuarioRequest) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
