import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { Spinner } from './components/ui/Spinner'
import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { ToastProvider } from './contexts/ToastContext'
import { useAuth } from './hooks/useAuth'
import { AcessoPage } from './pages/Acesso/AcessoPage'
import { AnotacoesPage } from './pages/Anotacoes/AnotacoesPage'
import { LivroCaixaPage } from './pages/LivroCaixa/LivroCaixaPage'
import { CalculoJurosPage } from './pages/CalculoJuros/CalculoJurosPage'
import { ClientesPage } from './pages/Clientes/ClientesPage'
import { DashboardPage } from './pages/Dashboard/DashboardPage'
import { HomePage } from './pages/Home/HomePage'
import { ServicosPage } from './pages/Servicos/ServicosPage'

function ProtectedLayout() {
  const { isAuthenticated, carregandoSessao } = useAuth()
  const location = useLocation()

  if (carregandoSessao) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-2 bg-bg text-muted">
        <Spinner />
        <span className="text-sm">Verificando sessão...</span>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <AppLayout />
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/acesso" element={<AcessoPage key="acesso" />} />
              <Route path="/login" element={<AcessoPage key="login" initialTab="login" />} />
              <Route path="/cadastro" element={<AcessoPage key="cadastro" initialTab="cadastro" />} />
              <Route element={<ProtectedLayout />}>
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="clientes" element={<ClientesPage />} />
                <Route path="servicos" element={<ServicosPage />} />
                <Route path="anotacoes" element={<AnotacoesPage />} />
                <Route path="livro-caixa" element={<LivroCaixaPage />} />
                <Route path="juros" element={<CalculoJurosPage />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}
