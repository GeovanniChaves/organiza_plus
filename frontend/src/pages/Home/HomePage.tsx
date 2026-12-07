import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  FileText,
  LogIn,
  NotebookPen,
  UserPlus,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { ThemeToggleFloat } from '../../components/ui/ThemeToggleFloat'
import { useAuth } from '../../hooks/useAuth'

const recursos = [
  {
    titulo: 'Gestão de Clientes',
    descricao:
      'Mantenha contatos, e-mails e observações centralizados com busca rápida e privacidade na sua conta.',
    icone: Users,
  },
  {
    titulo: 'Controle de Serviços',
    descricao:
      'Acompanhe títulos, descrições, valores em reais, status e prazos de cada atendimento.',
    icone: FileText,
  },
  {
    titulo: 'Anotações Integradas',
    descricao:
      'Registre lembretes e detalhes vinculados aos seus clientes e, opcionalmente, a serviços específicos.',
    icone: NotebookPen,
  },
  {
    titulo: 'Cálculo de Juros',
    descricao:
      'Simule juros pelas estratégias SIMPLES e ESPECIAL dentro do seu painel com retorno direto da API.',
    icone: Calculator,
  },
]

const diferenciais = [
  'Cada usuário possui sua própria conta isolada e segura',
  'Visual minimalista nos temas Aqua Claro e Dark Aqua',
  'Interface responsiva para computador, tablet e celular',
]

export function HomePage() {
  const { isAuthenticated, usuario } = useAuth()

  return (
    <div className="min-h-screen bg-bg text-ink">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-sm font-bold text-white shadow-sm dark:text-[#101D25]">
              O+
            </span>
            <div>
              <p className="text-lg font-bold tracking-tight text-ink">
                Organiza<span className="text-primary-strong">+</span>
              </p>
              <p className="hidden text-xs text-muted sm:block">Gestão para o seu negócio</p>
            </div>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-primary-strong dark:text-[#101D25]"
              >
                <span>Acessar minha conta</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-muted transition hover:bg-bg hover:text-ink"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Entrar</span>
                </Link>
                <Link
                  to="/cadastro"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-primary-strong dark:text-[#101D25]"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Criar conta</span>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
        <section className="animate-fade-in relative overflow-hidden rounded-3xl border border-line bg-surface p-7 shadow-[var(--shadow)] sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gradient-to-br from-primary/25 to-accent/30 blur-3xl"
          />

          <div className="relative max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/12 px-3 py-1 text-xs font-semibold text-primary-strong">
              Organização, produtividade e confiança
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-[1.15]">
              Organize seus clientes, serviços e anotações com o{' '}
              <span className="text-primary-strong">Organiza+</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
              Crie sua conta pessoal para gerenciar atendimentos, acompanhar serviços, guardar
              anotações importantes e realizar cálculos de juros com total privacidade.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-primary-strong dark:text-[#101D25]"
                >
                  <span>Ir para meu painel ({usuario?.nome})</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/cadastro"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-primary-strong dark:text-[#101D25]"
                  >
                    <UserPlus className="h-4 w-4" />
                    Criar conta grátis
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg px-5 py-3 text-sm font-semibold text-ink transition duration-200 hover:border-primary"
                  >
                    <LogIn className="h-4 w-4" />
                    Já tenho conta
                  </Link>
                </>
              )}
            </div>

            <ul className="mt-8 grid gap-2.5 text-sm text-muted sm:grid-cols-3">
              {diferenciais.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-strong" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-6">
            <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              Tudo o que você precisa no dia a dia
            </h2>
            <p className="mt-1 text-sm text-muted">
              Cada conta mantém seus próprios dados de forma independente.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recursos.map((recurso) => {
              const Icon = recurso.icone
              return (
                <article
                  key={recurso.titulo}
                  className="rounded-3xl border border-line bg-surface p-5 shadow-[var(--shadow)] transition duration-200 hover:-translate-y-0.5 hover:border-primary/50"
                >
                  <div className="mb-4 inline-flex rounded-2xl bg-primary/15 p-2.5 text-primary-strong">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-ink">{recurso.titulo}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{recurso.descricao}</p>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-surface/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-muted sm:flex-row sm:px-6">
          <p>
            <strong className="font-semibold text-ink">Organiza+</strong> — Gestão individual de
            clientes, serviços e anotações.
          </p>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Link to="/dashboard" className="transition hover:text-ink">
                Meu painel
              </Link>
            ) : (
              <>
                <Link to="/login" className="transition hover:text-ink">
                  Entrar
                </Link>
                <Link to="/cadastro" className="transition hover:text-ink">
                  Criar conta
                </Link>
              </>
            )}
          </div>
        </div>
      </footer>

      <ThemeToggleFloat />
    </div>
  )
}
