import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { ThemeProvider } from './contexts/ThemeContext'
import { ToastProvider } from './contexts/ToastContext'
import { AnotacoesPage } from './pages/Anotacoes/AnotacoesPage'
import { CalculoJurosPage } from './pages/CalculoJuros/CalculoJurosPage'
import { ClientesPage } from './pages/Clientes/ClientesPage'
import { DashboardPage } from './pages/Dashboard/DashboardPage'
import { ServicosPage } from './pages/Servicos/ServicosPage'
import { UsuariosPage } from './pages/Usuarios/UsuariosPage'

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="clientes" element={<ClientesPage />} />
              <Route path="servicos" element={<ServicosPage />} />
              <Route path="anotacoes" element={<AnotacoesPage />} />
              <Route path="juros" element={<CalculoJurosPage />} />
              <Route path="usuarios" element={<UsuariosPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  )
}
