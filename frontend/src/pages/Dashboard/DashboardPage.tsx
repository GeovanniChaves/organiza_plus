import { ArrowRight, FileText, Landmark, NotebookPen, TrendingDown, TrendingUp, Users } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ErrorBanner } from '../../components/ui/ErrorBanner'
import { Spinner } from '../../components/ui/Spinner'
import { useApiData } from '../../hooks/useApiData'
import { dashboardService } from '../../services/dashboardService'
import type { DashboardResumo } from '../../types/api'
import { formatarMoeda } from '../../utils/format'

const resumoVazio: DashboardResumo = {
  totalClientes: 0,
  totalServicos: 0,
  totalAnotacoes: 0,
  saldoCaixa: 0,
  entradasPagas: 0,
  saidasPagas: 0,
  pendenteReceber: 0,
}

export function DashboardPage() {
  const { data: resumo, carregando, erro, recarregar } = useApiData(
    dashboardService.obterResumo,
    resumoVazio,
  )

  return (
    <div className="animate-fade-in space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-[var(--shadow)] sm:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-gradient-to-br from-primary/20 to-accent/25 blur-2xl"
        />
        <p className="text-sm font-semibold text-primary-strong">Bem-vindo ao</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">
          Organiza<span className="text-primary-strong">+</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Centralize o controle de clientes, serviços, anotações e movimentações financeiras em um só lugar. Acompanhe os
          indicadores reais do seu negócio com praticidade, organização e confiança.
        </p>
      </section>

      {carregando ? (
        <div className="flex items-center gap-2 rounded-3xl border border-line bg-surface p-6 text-muted shadow-[var(--shadow)]">
          <Spinner />
          <span className="text-sm">Carregando resumo...</span>
        </div>
      ) : erro ? (
        <ErrorBanner message={erro} onRetry={() => void recarregar()} />
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <ResumoCard
            titulo="Total de clientes"
            valor={resumo.totalClientes}
            icone={<Users className="h-5 w-5" />}
            to="/clientes"
            acao="Gerenciar clientes"
          />
          <ResumoCard
            titulo="Total de serviços"
            valor={resumo.totalServicos}
            icone={<FileText className="h-5 w-5" />}
            to="/servicos"
            acao="Gerenciar serviços"
          />
          <ResumoCard
            titulo="Total de anotações"
            valor={resumo.totalAnotacoes}
            icone={<NotebookPen className="h-5 w-5" />}
            to="/anotacoes"
            acao="Gerenciar anotações"
          />
          <ResumoCard
            titulo="Saldo em caixa"
            valor={formatarMoeda(resumo.saldoCaixa)}
            icone={<Landmark className="h-5 w-5" />}
            to="/livro-caixa"
            acao="Abrir Livro Caixa"
          />
          <ResumoCard
            titulo="Entradas pagas"
            valor={formatarMoeda(resumo.entradasPagas)}
            icone={<TrendingUp className="h-5 w-5" />}
            to="/livro-caixa"
            acao="Ver entradas"
          />
          <ResumoCard
            titulo="Saídas pagas"
            valor={formatarMoeda(resumo.saidasPagas)}
            icone={<TrendingDown className="h-5 w-5" />}
            to="/livro-caixa"
            acao="Ver saídas"
          />
          <ResumoCard
            titulo="Pendente a receber"
            valor={formatarMoeda(resumo.pendenteReceber)}
            icone={<ArrowRight className="h-5 w-5" />}
            to="/livro-caixa"
            acao="Acompanhar pendências"
          />
        </section>
      )}
    </div>
  )
}

function ResumoCard({
  titulo,
  valor,
  icone,
  to,
  acao,
}: {
  titulo: string
  valor: number | string
  icone: ReactNode
  to: string
  acao: string
}) {
  return (
    <Link
      to={to}
      className="group rounded-3xl border border-line bg-surface p-5 shadow-[var(--shadow)] transition duration-200 hover:-translate-y-0.5 hover:border-primary/60"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="inline-flex rounded-2xl bg-primary/15 p-2.5 text-primary-strong transition group-hover:bg-primary/25">
          {icone}
        </div>
        <ArrowRight className="h-4 w-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-primary-strong" />
      </div>
      <p className="text-sm text-muted">{titulo}</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight text-ink">{valor}</p>
      <p className="mt-3 text-xs font-medium text-primary-strong">{acao}</p>
    </Link>
  )
}
