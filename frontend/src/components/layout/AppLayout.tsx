import {
  Calculator,
  ChevronLeft,
  ChevronRight,
  FileText,
  Home,
  LayoutDashboard,
  Landmark,
  LogOut,
  Menu,
  NotebookPen,
  Users,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { ThemeToggleFloat } from '../ui/ThemeToggleFloat'

const mainLinks = [
  { to: '/clientes', label: 'Clientes', icon: Users },
  { to: '/servicos', label: 'Serviços', icon: FileText },
  { to: '/anotacoes', label: 'Anotações', icon: NotebookPen },
  { to: '/livro-caixa', label: 'Livro Caixa', icon: Landmark },
  { to: '/juros', label: 'Cálculo de Juros', icon: Calculator },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
]

const titulos: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/clientes': 'Clientes',
  '/servicos': 'Serviços',
  '/anotacoes': 'Anotações',
  '/livro-caixa': 'Livro Caixa',
  '/juros': 'Cálculo de Juros',
}

export function AppLayout() {
  const [abertoMobile, setAbertoMobile] = useState(false)
  const [recolhido, setRecolhido] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { usuario, logout } = useAuth()

  function sair() {
    logout()
    navigate('/', { replace: true })
  }

  const navLinkClass = (isActive: boolean) =>
    `flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition duration-200 ${
      isActive
        ? 'bg-primary/15 text-primary-strong shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--primary)_25%,transparent)]'
        : 'text-muted hover:bg-bg hover:text-ink'
    } ${recolhido ? 'lg:justify-center lg:px-2.5' : ''}`

  return (
    <div className="min-h-screen bg-bg text-ink">
      {abertoMobile ? (
        <button
          type="button"
          className="fixed inset-0 z-20 bg-[#263C42]/35 backdrop-blur-[1px] lg:hidden"
          aria-label="Fechar menu"
          onClick={() => setAbertoMobile(false)}
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-30 flex flex-col border-r border-line bg-surface px-3.5 py-5 transition-all duration-200 lg:translate-x-0 ${
          recolhido ? 'w-72 lg:w-20' : 'w-72'
        } ${abertoMobile ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className={`mb-7 flex items-center ${recolhido ? 'lg:justify-center' : 'justify-between'} px-1.5`}>
          <NavLink
            to="/dashboard"
            onClick={() => setAbertoMobile(false)}
            className="flex items-center gap-3 overflow-hidden"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-sm font-bold text-white shadow-sm dark:text-[#101D25]">
              O+
            </span>
            <div className={recolhido ? 'lg:hidden' : ''}>
              <p className="text-lg font-bold tracking-tight text-ink">
                Organiza<span className="text-primary-strong">+</span>
              </p>
              <p className="text-xs text-muted">Gestão inteligente</p>
            </div>
          </NavLink>

          <button
            type="button"
            className="rounded-xl p-2 text-muted transition hover:bg-bg hover:text-ink lg:hidden"
            onClick={() => setAbertoMobile(false)}
            aria-label="Fechar menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-between gap-6 overflow-y-auto">
          <div className="flex flex-col gap-1">
            {mainLinks.map((link) => {
              const Icon = link.icon
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  title={recolhido ? link.label : undefined}
                  onClick={() => setAbertoMobile(false)}
                  className={({ isActive }) => navLinkClass(isActive)}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className={recolhido ? 'lg:hidden' : ''}>{link.label}</span>
                </NavLink>
              )
            })}
          </div>

          <div className="space-y-2 border-t border-line pt-4">
            {usuario ? (
              <div
                className={`rounded-2xl border border-line bg-bg/70 px-3 py-2.5 ${
                  recolhido ? 'lg:hidden' : ''
                }`}
              >
                <p className="truncate text-xs font-semibold text-ink">{usuario.nome}</p>
                <p className="truncate text-[11px] text-muted">{usuario.email}</p>
              </div>
            ) : null}

            <NavLink
              to="/"
              title={recolhido ? 'Página inicial' : undefined}
              onClick={() => setAbertoMobile(false)}
              className={({ isActive }) => navLinkClass(isActive)}
            >
              <Home className="h-5 w-5 shrink-0" />
              <span className={recolhido ? 'lg:hidden' : ''}>Página inicial</span>
            </NavLink>

            <button
              type="button"
              onClick={sair}
              title={recolhido ? 'Sair da conta' : undefined}
              className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-muted transition duration-200 hover:bg-rose-500/10 hover:text-rose-500 ${
                recolhido ? 'lg:justify-center lg:px-2.5' : ''
              }`}
            >
              <LogOut className="h-5 w-5 shrink-0" />
              <span className={recolhido ? 'lg:hidden' : ''}>Sair</span>
            </button>

            <button
              type="button"
              onClick={() => setRecolhido((atual) => !atual)}
              className={`hidden w-full items-center gap-3 rounded-2xl px-3 py-2 text-xs font-medium text-muted transition hover:bg-bg hover:text-ink lg:flex ${
                recolhido ? 'justify-center px-2.5' : ''
              }`}
              aria-label={recolhido ? 'Expandir menu lateral' : 'Recolher menu lateral'}
              title={recolhido ? 'Expandir menu' : 'Recolher menu'}
            >
              {recolhido ? (
                <ChevronRight className="h-4 w-4 shrink-0" />
              ) : (
                <>
                  <ChevronLeft className="h-4 w-4 shrink-0" />
                  <span>Recolher menu</span>
                </>
              )}
            </button>
          </div>
        </nav>
      </aside>

      <div className={`min-w-0 transition-all duration-200 ${recolhido ? 'lg:pl-20' : 'lg:pl-72'}`}>
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-surface/90 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-xl p-2 text-ink transition hover:bg-bg lg:hidden"
              onClick={() => setAbertoMobile(true)}
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <p className="text-sm font-semibold text-ink">{titulos[location.pathname] ?? 'Organiza+'}</p>
          </div>
        </header>

        <main className="mx-auto min-w-0 max-w-7xl px-4 py-6 pb-6 sm:px-6 sm:pb-8 lg:px-8">
          <Outlet />
        </main>
      </div>

      <ThemeToggleFloat />
    </div>
  )
}
