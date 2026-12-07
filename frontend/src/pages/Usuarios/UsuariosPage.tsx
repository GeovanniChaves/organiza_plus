import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorBanner } from '../../components/ui/ErrorBanner'
import { Field, Input } from '../../components/ui/Field'
import { Modal } from '../../components/ui/Modal'
import { PageHeader } from '../../components/ui/PageHeader'
import { SearchInput } from '../../components/ui/SearchInput'
import { Spinner } from '../../components/ui/Spinner'
import { useApiData } from '../../hooks/useApiData'
import { useToast } from '../../hooks/useToast'
import { usuarioService } from '../../services/usuarioService'
import type { UsuarioRequest } from '../../types/api'
import { getErrorMessage } from '../../utils/errors'

const vazio: UsuarioRequest = { nome: '', email: '', senha: '' }

export function UsuariosPage() {
  const toast = useToast()
  const { data: usuarios, carregando, erro, recarregar } = useApiData(usuarioService.listar, [])
  const [busca, setBusca] = useState('')
  const [aberto, setAberto] = useState(false)
  const [form, setForm] = useState<UsuarioRequest>(vazio)
  const [erros, setErros] = useState<Partial<UsuarioRequest>>({})
  const [salvando, setSalvando] = useState(false)

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return usuarios
    return usuarios.filter((usuario) =>
      [usuario.nome, usuario.email].some((campo) => (campo ?? '').toLowerCase().includes(termo)),
    )
  }, [busca, usuarios])

  function abrirModal() {
    setForm(vazio)
    setErros({})
    setAberto(true)
  }

  function validar(): boolean {
    const proximos: Partial<UsuarioRequest> = {}
    if (!form.nome.trim()) proximos.nome = 'Informe o nome.'
    if (!form.email.trim()) proximos.email = 'Informe o e-mail.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      proximos.email = 'Informe um e-mail válido.'
    }
    if (!form.senha.trim()) proximos.senha = 'Informe a senha.'
    else if (form.senha.length < 6) proximos.senha = 'Use pelo menos 6 caracteres.'
    setErros(proximos)
    return Object.keys(proximos).length === 0
  }

  async function salvar() {
    if (!validar()) return
    setSalvando(true)
    try {
      await usuarioService.criar({
        nome: form.nome.trim(),
        email: form.email.trim(),
        senha: form.senha,
      })
      toast.success('Usuário cadastrado com sucesso.')
      setAberto(false)
      setForm(vazio)
      await recarregar()
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Usuários"
        description="Cadastro administrativo simples. Senhas não são exibidas nem retornadas pela API."
        actions={
          <Button icon={<Plus className="h-4 w-4" />} onClick={abrirModal}>
            Novo usuário
          </Button>
        }
      />

      <div className="mb-4">
        <SearchInput value={busca} onChange={setBusca} placeholder="Pesquisar por nome ou e-mail" />
      </div>

      {carregando ? (
        <div className="flex items-center gap-2 rounded-3xl border border-line bg-surface p-6 text-muted shadow-[var(--shadow)]">
          <Spinner />
          <span className="text-sm">Carregando usuários...</span>
        </div>
      ) : erro ? (
        <ErrorBanner message={erro} onRetry={() => void recarregar()} />
      ) : filtrados.length === 0 ? (
        <EmptyState
          title={usuarios.length === 0 ? 'Nenhum usuário cadastrado' : 'Nenhum resultado encontrado'}
          description={
            usuarios.length === 0
              ? 'Cadastro administrativo disponível na API, sem fluxo de login implementado.'
              : 'Tente buscar por outro nome ou e-mail.'
          }
          action={
            usuarios.length === 0 ? (
              <Button icon={<Plus className="h-4 w-4" />} onClick={abrirModal}>
                Novo usuário
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface shadow-[var(--shadow)]">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line bg-bg/50 text-muted">
              <tr>
                <th className="px-4 py-3.5 font-medium">Nome</th>
                <th className="px-4 py-3.5 font-medium">E-mail</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((usuario) => (
                <tr
                  key={usuario.id}
                  className="border-b border-line transition-colors last:border-0 hover:bg-bg/40"
                >
                  <td className="px-4 py-3.5 font-medium text-ink">{usuario.nome}</td>
                  <td className="px-4 py-3.5 text-muted">{usuario.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={aberto} title="Novo usuário" onClose={() => setAberto(false)}>
        <form
          className="space-y-4"
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            void salvar()
          }}
        >
          <Field label="Nome *" error={erros.nome}>
            <Input
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Ex.: Ana Souza"
            />
          </Field>
          <Field label="E-mail *" error={erros.email}>
            <Input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="usuario@exemplo.com"
            />
          </Field>
          <Field label="Senha *" error={erros.senha} hint="Mínimo de 6 caracteres">
            <Input
              type="password"
              autoComplete="new-password"
              value={form.senha}
              onChange={(e) => setForm({ ...form, senha: e.target.value })}
            />
          </Field>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" type="button" onClick={() => setAberto(false)}>
              Cancelar
            </Button>
            <Button type="submit" loading={salvando}>
              Salvar
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
