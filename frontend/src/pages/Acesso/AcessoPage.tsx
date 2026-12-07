import { ArrowLeft, Eye, EyeOff, LogIn, UserPlus } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Field, Input } from '../../components/ui/Field'
import { ThemeToggleFloat } from '../../components/ui/ThemeToggleFloat'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'
import type { LoginRequest, UsuarioRequest } from '../../types/api'
import { getErrorMessage } from '../../utils/errors'

type Tab = 'login' | 'cadastro'

const loginVazio: LoginRequest = { email: '', senha: '' }
const cadastroVazio: UsuarioRequest = { nome: '', email: '', senha: '' }

export function AcessoPage({ initialTab = 'login' }: { initialTab?: Tab }) {
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, carregandoSessao, login, cadastrar } = useAuth()

  const [tab, setTab] = useState<Tab>(initialTab)
  const [loginForm, setLoginForm] = useState<LoginRequest>(loginVazio)
  const [loginErros, setLoginErros] = useState<Partial<LoginRequest>>({})
  const [entrando, setEntrando] = useState(false)

  const [cadastroForm, setCadastroForm] = useState<UsuarioRequest>(cadastroVazio)
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [mostrarSenhas, setMostrarSenhas] = useState(false)
  const [cadastroErros, setCadastroErros] = useState<Partial<UsuarioRequest & { confirmarSenha: string }>>({})
  const [cadastrando, setCadastrando] = useState(false)

  const destino =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/dashboard'

  if (!carregandoSessao && isAuthenticated) {
    return <Navigate to={destino} replace />
  }

  function validarLogin(): boolean {
    const proximos: Partial<LoginRequest> = {}
    if (!loginForm.email.trim()) proximos.email = 'Informe o e-mail.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginForm.email.trim())) {
      proximos.email = 'Informe um e-mail válido.'
    }
    if (!loginForm.senha.trim()) proximos.senha = 'Informe a senha.'
    setLoginErros(proximos)
    return Object.keys(proximos).length === 0
  }

  async function enviarLogin() {
    if (!validarLogin()) return
    setEntrando(true)
    try {
      await login({
        email: loginForm.email.trim(),
        senha: loginForm.senha,
      })
      toast.success('Bem-vindo de volta ao Organiza+!')
      navigate(destino, { replace: true })
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setEntrando(false)
    }
  }

  function validarCadastro(): boolean {
    const proximos: Partial<UsuarioRequest & { confirmarSenha: string }> = {}
    if (!cadastroForm.nome.trim()) proximos.nome = 'Informe o seu nome.'
    if (!cadastroForm.email.trim()) proximos.email = 'Informe o e-mail.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cadastroForm.email.trim())) {
      proximos.email = 'Informe um e-mail válido.'
    }
    if (!cadastroForm.senha.trim()) proximos.senha = 'Informe uma senha.'
    else if (cadastroForm.senha.length < 6) {
      proximos.senha = 'Use pelo menos 6 caracteres.'
    }
    if (!confirmarSenha) proximos.confirmarSenha = 'Confirme a senha.'
    else if (confirmarSenha !== cadastroForm.senha) {
      proximos.confirmarSenha = 'As senhas não coincidem.'
    }
    setCadastroErros(proximos)
    return Object.keys(proximos).length === 0
  }

  async function enviarCadastro() {
    if (!validarCadastro()) return
    setCadastrando(true)
    try {
      await cadastrar({
        nome: cadastroForm.nome.trim(),
        email: cadastroForm.email.trim(),
        senha: cadastroForm.senha,
      })
      toast.success('Conta criada com sucesso!')
      navigate('/dashboard', { replace: true })
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setCadastrando(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-bg px-4 py-8 text-ink sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm font-medium text-muted transition hover:bg-surface hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para a página inicial
        </Link>
      </div>

      <main className="animate-fade-in mx-auto my-8 w-full max-w-md">
        <div className="mb-6 text-center">
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-sm font-bold text-white shadow-sm dark:text-[#101D25]">
              O+
            </span>
            <span className="text-2xl font-bold tracking-tight text-ink">
              Organiza<span className="text-primary-strong">+</span>
            </span>
          </Link>
          <p className="mt-2 text-sm text-muted">
            {tab === 'login'
              ? 'Entre na sua conta para acessar seus clientes e anotações.'
              : 'Crie sua conta pessoal no Organiza+.'}
          </p>
        </div>

        <section className="rounded-3xl border border-line bg-surface p-6 shadow-[var(--shadow)] sm:p-7">
          <div className="mb-6 grid grid-cols-2 gap-1.5 rounded-2xl border border-line bg-bg p-1">
            <button
              type="button"
              onClick={() => setTab('login')}
              className={`flex items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold transition ${
                tab === 'login'
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <LogIn className="h-4 w-4" />
              Entrar
            </button>
            <button
              type="button"
              onClick={() => setTab('cadastro')}
              className={`flex items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold transition ${
                tab === 'cadastro'
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <UserPlus className="h-4 w-4" />
              Cadastro
            </button>
          </div>

          {tab === 'login' ? (
            <form
              className="space-y-4"
              noValidate
              onSubmit={(event) => {
                event.preventDefault()
                void enviarLogin()
              }}
            >
              <Field label="E-mail *" error={loginErros.email}>
                <Input
                  type="email"
                  autoComplete="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  placeholder="seu@email.com"
                />
              </Field>
              <Field label="Senha *" error={loginErros.senha}>
                <Input
                  type="password"
                  autoComplete="current-password"
                  value={loginForm.senha}
                  onChange={(e) => setLoginForm({ ...loginForm, senha: e.target.value })}
                  placeholder="••••••••"
                />
              </Field>

              <Button
                type="submit"
                loading={entrando}
                icon={<LogIn className="h-4 w-4" />}
                className="w-full"
              >
                Entrar
              </Button>
            </form>
          ) : (
            <form
              className="space-y-4"
              noValidate
              onSubmit={(event) => {
                event.preventDefault()
                void enviarCadastro()
              }}
            >
              <Field label="Nome *" error={cadastroErros.nome}>
                <Input
                  value={cadastroForm.nome}
                  onChange={(e) => setCadastroForm({ ...cadastroForm, nome: e.target.value })}
                  placeholder="Ex.: Ana Souza"
                />
              </Field>
              <Field label="E-mail *" error={cadastroErros.email}>
                <Input
                  type="email"
                  autoComplete="email"
                  value={cadastroForm.email}
                  onChange={(e) => setCadastroForm({ ...cadastroForm, email: e.target.value })}
                  placeholder="usuario@exemplo.com"
                />
              </Field>
              <Field label="Senha *" error={cadastroErros.senha} hint="Mínimo de 6 caracteres">
                <div className="relative">
                  <Input
                    type={mostrarSenhas ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={cadastroForm.senha}
                    onChange={(e) => setCadastroForm({ ...cadastroForm, senha: e.target.value })}
                    placeholder="Crie uma senha"
                    className="w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 pr-11 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-4 focus:ring-[var(--ring)]"
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarSenhas((mostrar) => !mostrar)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted transition hover:bg-bg hover:text-ink"
                    aria-label={mostrarSenhas ? 'Ocultar senhas' : 'Mostrar senhas'}
                    title={mostrarSenhas ? 'Ocultar senhas' : 'Mostrar senhas'}
                  >
                    {mostrarSenhas ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </Field>

              <Field label="Confirmar senha *" error={cadastroErros.confirmarSenha}>
                <div className="relative">
                  <Input
                    type={mostrarSenhas ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmarSenha}
                    onChange={(e) => setConfirmarSenha(e.target.value)}
                    placeholder="Repita a senha"
                    className="w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 pr-11 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-4 focus:ring-[var(--ring)]"
                  />
                </div>
              </Field>

              <Button
                type="submit"
                loading={cadastrando}
                icon={<UserPlus className="h-4 w-4" />}
                className="w-full"
              >
                Criar conta
              </Button>
            </form>
          )}
        </section>
      </main>

      <div className="h-6" />
      <ThemeToggleFloat />
    </div>
  )
}
