import {
  Calculator,
  ChevronLeft,
  ChevronRight,
  FileText,
  LayoutDashboard,
  Menu,
  Moon,
  NotebookPen,
  Sun,
  Users,
  UsersRound,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useTheme } from '../../hooks/useTheme'

const mainLinks = [
  { to: '/clientes', label: 'Clientes', icon: Users },
  { to: '/servicos', label: 'Serviços', icon: FileText },
  { to: '/anotacoes', label: 'Anotações', icon: NotebookPen },
  { to: '/juros', label: 'Cálculo de Juros', icon: Calculator },
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
]

const adminLinks = [{ to: '/usuarios', label: 'Usuários', icon: UsersRound }]

const titulos: Record<string, string> = {
  '/': 'Dashboard',
  '/clientes': 'Clientes',
  '/servicos': 'Serviços',
  '/anotacoes': 'Anotações',
  '/juros': 'Cálculo de Juros',
  '/usuarios': 'Usuários',
}

export function AppLayout() {
  const [abertoMobile, setAbertoMobile] = useState(false)
  const [recolhido, setRecolhido] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()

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
            to="/"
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
                  end={link.to === '/'}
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

          <div className="space-y-1 border-t border-line pt-4">
            <p
              className={`px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted/80 ${
                recolhido ? 'lg:hidden' : ''
              }`}
            >
              Administração
            </p>
            {adminLinks.map((link) => {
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

            <button
              type="button"
              onClick={() => setRecolhido((atual) => !atual)}
              className={`mt-2 hidden w-full items-center gap-3 rounded-2xl px-3 py-2 text-xs font-medium text-muted transition hover:bg-bg hover:text-ink lg:flex ${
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

      <div className={`transition-all duration-200 ${recolhido ? 'lg:pl-20' : 'lg:pl-72'}`}>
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

        <main className="mx-auto max-w-7xl px-4 py-6 pb-20 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        className="fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-[var(--shadow)] transition duration-200 hover:scale-105 hover:border-primary"
        aria-label={theme === 'dark' ? 'Ativar tema Aqua Claro' : 'Ativar tema Dark Aqua'}
        title={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
      >
        {theme === 'dark' ? (
          <Sun className="h-5 w-5 text-primary" />
        ) : (
          <Moon className="h-5 w-5 text-primary-strong" />
        )}
      </button>
    </div>
  )
}
