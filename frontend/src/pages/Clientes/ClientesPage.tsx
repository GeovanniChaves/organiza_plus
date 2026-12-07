import { Eye, Pencil, Plus, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { DetailItem } from '../../components/ui/DetailItem'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorBanner } from '../../components/ui/ErrorBanner'
import { Field, Input, Textarea } from '../../components/ui/Field'
import { IconButton } from '../../components/ui/IconButton'
import { Modal } from '../../components/ui/Modal'
import { PageHeader } from '../../components/ui/PageHeader'
import { SearchInput } from '../../components/ui/SearchInput'
import { Spinner } from '../../components/ui/Spinner'
import { useApiData } from '../../hooks/useApiData'
import { useToast } from '../../hooks/useToast'
import { clienteService } from '../../services/clienteService'
import type { Cliente, ClienteRequest } from '../../types/api'
import { getErrorMessage } from '../../utils/errors'

type Modo = 'criar' | 'editar' | 'ver' | null

const vazio: ClienteRequest = {
  nome: '',
  telefone: '',
  email: '',
  observacoes: '',
}

export function ClientesPage() {
  const toast = useToast()
  const { data: clientes, carregando, erro, recarregar } = useApiData(clienteService.listar, [])
  const [busca, setBusca] = useState('')
  const [salvando, setSalvando] = useState(false)
  const [excluindo, setExcluindo] = useState(false)
  const [carregandoDetalhe, setCarregandoDetalhe] = useState(false)
  const [modo, setModo] = useState<Modo>(null)
  const [form, setForm] = useState<ClienteRequest>(vazio)
  const [erros, setErros] = useState<Partial<ClienteRequest>>({})
  const [selecionado, setSelecionado] = useState<Cliente | null>(null)
  const [excluirId, setExcluirId] = useState<number | null>(null)

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return clientes
    return clientes.filter((cliente) =>
      [cliente.nome, cliente.email, cliente.telefone, cliente.observacoes].some((campo) =>
        (campo ?? '').toLowerCase().includes(termo),
      ),
    )
  }, [busca, clientes])

  function abrirCriar() {
    setForm(vazio)
    setErros({})
    setSelecionado(null)
    setModo('criar')
  }

  async function abrirVisualizar(cliente: Cliente) {
    setSelecionado(cliente)
    setModo('ver')
    setCarregandoDetalhe(true)
    try {
      const atualizado = await clienteService.buscarPorId(cliente.id)
      setSelecionado(atualizado)
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setCarregandoDetalhe(false)
    }
  }

  async function abrirEditar(cliente: Cliente) {
    setForm({
      nome: cliente.nome ?? '',
      telefone: cliente.telefone ?? '',
      email: cliente.email ?? '',
      observacoes: cliente.observacoes ?? '',
    })
    setErros({})
    setSelecionado(cliente)
    setModo('editar')
    try {
      const atualizado = await clienteService.buscarPorId(cliente.id)
      setSelecionado(atualizado)
      setForm({
        nome: atualizado.nome ?? '',
        telefone: atualizado.telefone ?? '',
        email: atualizado.email ?? '',
        observacoes: atualizado.observacoes ?? '',
      })
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

  function validar(): boolean {
    const proximos: Partial<ClienteRequest> = {}
    if (!form.nome.trim()) proximos.nome = 'Informe o nome do cliente.'
    if (!form.email.trim()) proximos.email = 'Informe o e-mail do cliente.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      proximos.email = 'Informe um e-mail válido.'
    }
    setErros(proximos)
    return Object.keys(proximos).length === 0
  }

  async function salvar() {
    if (!validar()) return
    setSalvando(true)
    const dados: ClienteRequest = {
      nome: form.nome.trim(),
      telefone: form.telefone.trim(),
      email: form.email.trim(),
      observacoes: form.observacoes.trim(),
    }
    try {
      if (modo === 'editar' && selecionado) {
        await clienteService.atualizar(selecionado.id, dados)
        toast.success('Cliente atualizado com sucesso.')
      } else {
        await clienteService.criar(dados)
        toast.success('Cliente cadastrado com sucesso.')
      }
      setModo(null)
      await recarregar()
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setSalvando(false)
    }
  }

  async function confirmarExclusao() {
    if (excluirId === null) return
    setExcluindo(true)
    try {
      await clienteService.excluir(excluirId)
      toast.success('Cliente excluído com sucesso.')
      setExcluirId(null)
      await recarregar()
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setExcluindo(false)
    }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Clientes"
        description="Cadastre e mantenha os dados das pessoas atendidas."
        actions={
          <Button icon={<Plus className="h-4 w-4" />} onClick={abrirCriar}>
            Novo cliente
          </Button>
        }
      />

      <div className="mb-4">
        <SearchInput
          value={busca}
          onChange={setBusca}
          placeholder="Pesquisar por nome, e-mail, telefone ou observações"
        />
      </div>

      {carregando ? (
        <div className="flex items-center gap-2 rounded-3xl border border-line bg-surface p-6 text-muted shadow-[var(--shadow)]">
          <Spinner />
          <span className="text-sm">Carregando clientes...</span>
        </div>
      ) : erro ? (
        <ErrorBanner message={erro} onRetry={() => void recarregar()} />
      ) : filtrados.length === 0 ? (
        <EmptyState
          title={clientes.length === 0 ? 'Nenhum cliente cadastrado' : 'Nenhum resultado encontrado'}
          description={
            clientes.length === 0
              ? 'Comece cadastrando o primeiro cliente para organizar seus atendimentos.'
              : 'Tente buscar por outro nome, telefone ou e-mail.'
          }
          action={
            clientes.length === 0 ? (
              <Button icon={<Plus className="h-4 w-4" />} onClick={abrirCriar}>
                Novo cliente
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
                <th className="px-4 py-3.5 font-medium">Telefone</th>
                <th className="px-4 py-3.5 font-medium">E-mail</th>
                <th className="px-4 py-3.5 font-medium">Observações</th>
                <th className="px-4 py-3.5 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((cliente) => (
                <tr
                  key={cliente.id}
                  className="border-b border-line transition-colors last:border-0 hover:bg-bg/40"
                >
                  <td className="px-4 py-3.5 font-medium text-ink">{cliente.nome}</td>
                  <td className="px-4 py-3.5 text-muted">{cliente.telefone || '—'}</td>
                  <td className="px-4 py-3.5 text-muted">{cliente.email}</td>
                  <td className="max-w-xs truncate px-4 py-3.5 text-muted">
                    {cliente.observacoes || '—'}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex justify-end gap-1">
                      <IconButton label="Visualizar" onClick={() => void abrirVisualizar(cliente)}>
                        <Eye className="h-4 w-4" />
                      </IconButton>
                      <IconButton label="Editar" onClick={() => void abrirEditar(cliente)}>
                        <Pencil className="h-4 w-4" />
                      </IconButton>
                      <IconButton
                        label="Excluir"
                        tone="danger"
                        onClick={() => setExcluirId(cliente.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </IconButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={modo === 'criar' || modo === 'editar'}
        title={modo === 'editar' ? 'Editar cliente' : 'Novo cliente'}
        onClose={() => setModo(null)}
      >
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
              placeholder="Ex.: Maria Silva"
            />
          </Field>
          <Field label="Telefone">
            <Input
              value={form.telefone}
              onChange={(e) => setForm({ ...form, telefone: e.target.value })}
              placeholder="(00) 00000-0000"
            />
          </Field>
          <Field label="E-mail *" error={erros.email}>
            <Input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="cliente@exemplo.com"
            />
          </Field>
          <Field label="Observações">
            <Textarea
              value={form.observacoes}
              onChange={(e) => setForm({ ...form, observacoes: e.target.value })}
              placeholder="Informações adicionais sobre o cliente"
            />
          </Field>
          <div className="modal-actions sticky bottom-0 z-10 flex justify-end gap-2 border-t border-line bg-surface pb-1 pt-3">
            <Button variant="secondary" type="button" onClick={() => setModo(null)}>
              Cancelar
            </Button>
            <Button type="submit" loading={salvando}>
              Salvar
            </Button>
          </div>
        </form>
      </Modal>

      <Modal open={modo === 'ver'} title="Detalhes do cliente" onClose={() => setModo(null)}>
        {carregandoDetalhe ? (
          <div className="flex items-center gap-2 py-4 text-muted">
            <Spinner />
            <span className="text-sm">Consultando dados do cliente...</span>
          </div>
        ) : selecionado ? (
          <dl className="space-y-4">
            <DetailItem label="Nome" valor={selecionado.nome} />
            <DetailItem label="Telefone" valor={selecionado.telefone || '—'} />
            <DetailItem label="E-mail" valor={selecionado.email} />
            <DetailItem label="Observações" valor={selecionado.observacoes || '—'} />
          </dl>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={excluirId !== null}
        title="Excluir cliente"
        message="Esta ação não pode ser desfeita. Deseja realmente excluir este cliente?"
        loading={excluindo}
        onCancel={() => setExcluirId(null)}
        onConfirm={() => void confirmarExclusao()}
      />
    </div>
  )
}
