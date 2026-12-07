import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { AUTH_TOKEN_KEY, api } from '../services/api'
import { authService } from '../services/authService'
import type { LoginRequest, Usuario, UsuarioRequest } from '../types/api'
import { AuthContext } from './authContextDef'

const AUTH_USER_KEY = 'organiza-plus-user'

function lerTokenSalvo(): string | null {
  try {
    return localStorage.getItem(AUTH_TOKEN_KEY)
  } catch {
    return null
  }
}

function lerUsuarioSalvo(): Usuario | null {
  try {
    const raw = localStorage.getItem(AUTH_USER_KEY)
    return raw ? (JSON.parse(raw) as Usuario) : null
  } catch {
    return null
  }
}

function salvarSessao(token: string, usuario: Usuario) {
  try {
    localStorage.setItem(AUTH_TOKEN_KEY, token)
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(usuario))
  } catch {
    // ignora erro de armazenamento
  }
}

function limparSessaoStorage() {
  try {
    localStorage.removeItem(AUTH_TOKEN_KEY)
    localStorage.removeItem(AUTH_USER_KEY)
  } catch {
    // ignora erro de armazenamento
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => lerTokenSalvo())
  const [usuario, setUsuario] = useState<Usuario | null>(() =>
    lerTokenSalvo() ? lerUsuarioSalvo() : null,
  )
  const [carregandoSessao, setCarregandoSessao] = useState<boolean>(() => Boolean(lerTokenSalvo()))

  const logout = useCallback(() => {
    limparSessaoStorage()
    setToken(null)
    setUsuario(null)
  }, [])

  useEffect(() => {
    const interceptorId = api.interceptors.response.use(
      (response) => response,
      (error) => {
        const status = error?.response?.status
        const url: string = error?.config?.url ?? ''
        const ehRotaAuth = url.includes('/auth/login') || url.includes('/auth/cadastro')
        if (status === 401 && !ehRotaAuth) {
          logout()
        }
        return Promise.reject(error)
      },
    )
    return () => {
      api.interceptors.response.eject(interceptorId)
    }
  }, [logout])

  useEffect(() => {
    if (!token) {
      return
    }

    let ativo = true
    authService
      .obterPerfil()
      .then((perfil) => {
        if (!ativo) return
        setUsuario(perfil)
        salvarSessao(token, perfil)
      })
      .catch(() => {
        if (!ativo) return
        logout()
      })
      .finally(() => {
        if (!ativo) return
        setCarregandoSessao(false)
      })

    return () => {
      ativo = false
    }
  }, [token, logout])

  const login = useCallback(async (dados: LoginRequest) => {
    const resposta = await authService.login(dados)
    salvarSessao(resposta.token, resposta.usuario)
    setToken(resposta.token)
    setUsuario(resposta.usuario)
  }, [])

  const cadastrar = useCallback(async (dados: UsuarioRequest) => {
    const resposta = await authService.cadastrar(dados)
    salvarSessao(resposta.token, resposta.usuario)
    setToken(resposta.token)
    setUsuario(resposta.usuario)
  }, [])

  const value = useMemo(
    () => ({
      usuario,
      token,
      isAuthenticated: Boolean(token && usuario),
      carregandoSessao,
      login,
      cadastrar,
      logout,
    }),
    [usuario, token, carregandoSessao, login, cadastrar, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
