import { Eye, Pencil, Plus, Trash2 } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { DetailItem } from '../../components/ui/DetailItem'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorBanner } from '../../components/ui/ErrorBanner'
import { Field, Input, Select, Textarea } from '../../components/ui/Field'
import { IconButton } from '../../components/ui/IconButton'
import { Modal } from '../../components/ui/Modal'
import { PageHeader } from '../../components/ui/PageHeader'
import { SearchInput } from '../../components/ui/SearchInput'
import { Spinner } from '../../components/ui/Spinner'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { useApiData } from '../../hooks/useApiData'
import { useToast } from '../../hooks/useToast'
import { clienteService } from '../../services/clienteService'
import { servicoService } from '../../services/servicoService'
import { STATUS_SERVICO, type Cliente, type Servico, type ServicoRequest } from '../../types/api'
import { getErrorMessage } from '../../utils/errors'
import { formatarData, formatarMoeda, hojeISO, parseNumeroBR } from '../../utils/format'

type Modo = 'criar' | 'editar' | 'ver' | null

type FormServico = {
  titulo: string
  descricao: string
  valor: string
  status: string
  dataCriacao: string
  dataConclusao: string
  clienteId: string
}

type DadosServicos = {
  servicos: Servico[]
  clientes: Cliente[]
}

const vazio = (): FormServico => ({
  titulo: '',
  descricao: '',
  valor: '',
  status: 'Pendente',
  dataCriacao: hojeISO(),
  dataConclusao: '',
  clienteId: '',
})

export function ServicosPage() {
  const toast = useToast()
  const fetchDados = useCallback(async (): Promise<DadosServicos> => {
    const [servicos, clientes] = await Promise.all([
      servicoService.listar(),
      clienteService.listar(),
    ])
    return { servicos, clientes }
  }, [])

  const { data, carregando, erro, recarregar } = useApiData(fetchDados, {
    servicos: [],
    clientes: [],
  })
  const { servicos, clientes } = data

  const [busca, setBusca] = useState('')
  const [salvando, setSalvando] = useState(false)
  const [excluindo, setExcluindo] = useState(false)
  const [carregandoDetalhe, setCarregandoDetalhe] = useState(false)
  const [modo, setModo] = useState<Modo>(null)
  const [form, setForm] = useState<FormServico>(vazio())
  const [erros, setErros] = useState<Partial<Record<keyof FormServico, string>>>({})
  const [selecionado, setSelecionado] = useState<Servico | null>(null)
  const [excluirId, setExcluirId] = useState<number | null>(null)

  const nomes = useMemo(() => {
    return new Map(clientes.map((cliente) => [cliente.id, cliente.nome]))
  }, [clientes])

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return servicos
    return servicos.filter((servico) => {
      const cliente = nomes.get(servico.clienteId) ?? ''
      return [servico.titulo, servico.descricao, servico.status, cliente].some((campo) =>
        (campo ?? '').toLowerCase().includes(termo),
      )
    })
  }, [busca, nomes, servicos])

  function abrirCriar() {
    setForm(vazio())
    setErros({})
    setSelecionado(null)
    setModo('criar')
  }

  async function abrirVisualizar(servico: Servico) {
    setSelecionado(servico)
    setModo('ver')
    setCarregandoDetalhe(true)
    try {
      const atualizado = await servicoService.buscarPorId(servico.id)
      setSelecionado(atualizado)
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setCarregandoDetalhe(false)
    }
  }

  async function abrirEditar(servico: Servico) {
    setForm({
      titulo: servico.titulo ?? '',
      descricao: servico.descricao ?? '',
      valor: String(servico.valor ?? ''),
      status: servico.status ?? 'Pendente',
      dataCriacao: servico.dataCriacao ?? hojeISO(),
      dataConclusao: servico.dataConclusao ?? '',
      clienteId: String(servico.clienteId ?? ''),
    })
    setErros({})
    setSelecionado(servico)
    setModo('editar')
    try {
      const atualizado = await servicoService.buscarPorId(servico.id)
      setSelecionado(atualizado)
      setForm({
        titulo: atualizado.titulo ?? '',
        descricao: atualizado.descricao ?? '',
        valor: String(atualizado.valor ?? ''),
        status: atualizado.status ?? 'Pendente',
        dataCriacao: atualizado.dataCriacao ?? hojeISO(),
        dataConclusao: atualizado.dataConclusao ?? '',
        clienteId: String(atualizado.clienteId ?? ''),
      })
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

  function validar(): boolean {
    const proximos: Partial<Record<keyof FormServico, string>> = {}
    if (!form.titulo.trim()) proximos.titulo = 'Informe o título do serviço.'
    if (!form.clienteId) proximos.clienteId = 'Selecione um cliente.'
    if (!form.status.trim()) proximos.status = 'Selecione o status.'
    if (!form.dataCriacao) proximos.dataCriacao = 'Informe a data de criação.'
    if (form.dataConclusao && form.dataCriacao && form.dataConclusao < form.dataCriacao) {
      proximos.dataConclusao = 'A conclusão não pode ser anterior à criação.'
    }
    const valor = parseNumeroBR(form.valor)
    if (Number.isNaN(valor) || valor < 0) {
      proximos.valor = 'Informe um valor válido (igual ou maior que zero).'
    }
    setErros(proximos)
    return Object.keys(proximos).length === 0
  }

  async function salvar() {
    if (!validar()) return
    setSalvando(true)
    const dados: ServicoRequest = {
      titulo: form.titulo.trim(),
      descricao: form.descricao.trim(),
      valor: parseNumeroBR(form.valor),
      status: form.status.trim(),
      dataCriacao: form.dataCriacao,
      dataConclusao: form.dataConclusao || null,
      clienteId: Number(form.clienteId),
    }
    try {
      if (modo === 'editar' && selecionado) {
        await servicoService.atualizar(selecionado.id, dados)
        toast.success('Serviço atualizado com sucesso.')
      } else {
        await servicoService.criar(dados)
        toast.success('Serviço cadastrado com sucesso.')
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
      await servicoService.excluir(excluirId)
      toast.success('Serviço excluído com sucesso.')
      setExcluirId(null)
      await recarregar()
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setExcluindo(false)
    }
  }

  const statusOpcoes = useMemo(() => {
    const extra =
      form.status && !STATUS_SERVICO.includes(form.status as (typeof STATUS_SERVICO)[number])
        ? [form.status]
        : []
    return [...STATUS_SERVICO, ...extra]
  }, [form.status])

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Serviços"
        description="Controle títulos, descrições, valores, status e o cliente de cada serviço."
        actions={
          <Button icon={<Plus className="h-4 w-4" />} onClick={abrirCriar}>
            Novo serviço
          </Button>
        }
      />

      <div className="mb-4">
        <SearchInput
          value={busca}
          onChange={setBusca}
          placeholder="Pesquisar por título, descrição, status ou cliente"
        />
      </div>

      {carregando ? (
        <div className="flex items-center gap-2 rounded-3xl border border-line bg-surface p-6 text-muted shadow-[var(--shadow)]">
          <Spinner />
          <span className="text-sm">Carregando serviços...</span>
        </div>
      ) : erro ? (
        <ErrorBanner message={erro} onRetry={() => void recarregar()} />
      ) : filtrados.length === 0 ? (
        <EmptyState
          title={servicos.length === 0 ? 'Nenhum serviço cadastrado' : 'Nenhum resultado encontrado'}
          description={
            servicos.length === 0
              ? 'Cadastre um serviço vinculado a um cliente existente.'
              : 'Tente buscar por outro título, descrição, status ou cliente.'
          }
          action={
            servicos.length === 0 ? (
              <Button icon={<Plus className="h-4 w-4" />} onClick={abrirCriar}>
                Novo serviço
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface shadow-[var(--shadow)]">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line bg-bg/50 text-muted">
              <tr>
                <th className="px-4 py-3.5 font-medium">Serviço</th>
                <th className="px-4 py-3.5 font-medium">Cliente</th>
                <th className="px-4 py-3.5 font-medium">Valor</th>
                <th className="px-4 py-3.5 font-medium">Status</th>
                <th className="px-4 py-3.5 font-medium">Criação</th>
                <th className="px-4 py-3.5 font-medium">Conclusão</th>
                <th className="px-4 py-3.5 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((servico) => (
                <tr
                  key={servico.id}
                  className="border-b border-line transition-colors last:border-0 hover:bg-bg/40"
                >
                  <td className="max-w-xs px-4 py-3.5">
                    <p className="font-medium text-ink">{servico.titulo}</p>
                    {servico.descricao ? (
                      <p className="mt-0.5 truncate text-xs text-muted">{servico.descricao}</p>
                    ) : null}
                  </td>
                  <td className="px-4 py-3.5 text-muted">
                    {nomes.get(servico.clienteId) ?? `#${servico.clienteId}`}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-ink">
                    {formatarMoeda(servico.valor)}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={servico.status} />
                  </td>
                  <td className="px-4 py-3.5 text-muted">{formatarData(servico.dataCriacao)}</td>
                  <td className="px-4 py-3.5 text-muted">{formatarData(servico.dataConclusao)}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex justify-end gap-1">
                      <IconButton label="Visualizar" onClick={() => void abrirVisualizar(servico)}>
                        <Eye className="h-4 w-4" />
                      </IconButton>
                      <IconButton label="Editar" onClick={() => void abrirEditar(servico)}>
                        <Pencil className="h-4 w-4" />
                      </IconButton>
                      <IconButton
                        label="Excluir"
                        tone="danger"
                        onClick={() => setExcluirId(servico.id)}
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
        wide
        open={modo === 'criar' || modo === 'editar'}
        title={modo === 'editar' ? 'Editar serviço' : 'Novo serviço'}
        onClose={() => setModo(null)}
      >
        <form
          className="grid gap-4 sm:grid-cols-2"
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            void salvar()
          }}
        >
          {clientes.length === 0 ? (
            <p className="rounded-2xl border border-line bg-bg px-4 py-3 text-xs text-muted sm:col-span-2">
              Nenhum cliente encontrado. Cadastre um cliente na aba Clientes antes de vincular um
              serviço.
            </p>
          ) : null}

          <div className="sm:col-span-2">
            <Field label="Título *" error={erros.titulo}>
              <Input
                value={form.titulo}
                onChange={(e) => setForm({ ...form, titulo: e.target.value })}
                placeholder="Ex.: Consultoria financeira"
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Descrição">
              <Textarea
                value={form.descricao}
                onChange={(e) => setForm({ ...form, descricao: e.target.value })}
                placeholder="Detalhes do escopo do serviço"
              />
            </Field>
          </div>
          <Field label="Cliente *" error={erros.clienteId}>
            <Select
              value={form.clienteId}
              onChange={(e) => setForm({ ...form, clienteId: e.target.value })}
            >
              <option value="">Selecione um cliente</option>
              {clientes.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nome}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Status *" error={erros.status}>
            <Select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              {statusOpcoes.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Valor (R$) *" error={erros.valor}>
            <Input
              inputMode="decimal"
              value={form.valor}
              onChange={(e) => setForm({ ...form, valor: e.target.value })}
              placeholder="0,00"
            />
          </Field>
          <Field label="Data de criação *" error={erros.dataCriacao}>
            <Input
              type="date"
              value={form.dataCriacao}
              onChange={(e) => setForm({ ...form, dataCriacao: e.target.value })}
            />
          </Field>
          <Field label="Data de conclusão" hint="Opcional" error={erros.dataConclusao}>
            <Input
              type="date"
              value={form.dataConclusao}
              onChange={(e) => setForm({ ...form, dataConclusao: e.target.value })}
            />
          </Field>
          <div className="modal-actions sticky bottom-0 z-10 flex justify-end gap-2 border-t border-line bg-surface pb-1 pt-3 sm:col-span-2">
            <Button variant="secondary" type="button" onClick={() => setModo(null)}>
              Cancelar
            </Button>
            <Button type="submit" loading={salvando}>
              Salvar
            </Button>
          </div>
        </form>
      </Modal>

      <Modal open={modo === 'ver'} title="Detalhes do serviço" onClose={() => setModo(null)} wide>
        {carregandoDetalhe ? (
          <div className="flex items-center gap-2 py-4 text-muted">
            <Spinner />
            <span className="text-sm">Consultando dados do serviço...</span>
          </div>
        ) : selecionado ? (
          <dl className="grid gap-4 sm:grid-cols-2">
            <DetailItem label="Título" valor={selecionado.titulo} />
            <DetailItem
              label="Cliente"
              valor={nomes.get(selecionado.clienteId) ?? `#${selecionado.clienteId}`}
            />
            <DetailItem label="Valor" valor={formatarMoeda(selecionado.valor)} />
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-muted">Status</dt>
              <dd className="mt-1">
                <StatusBadge status={selecionado.status} />
              </dd>
            </div>
            <DetailItem label="Data de criação" valor={formatarData(selecionado.dataCriacao)} />
            <DetailItem label="Data de conclusão" valor={formatarData(selecionado.dataConclusao)} />
            <div className="sm:col-span-2">
              <DetailItem label="Descrição" valor={selecionado.descricao || '—'} />
            </div>
          </dl>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={excluirId !== null}
        title="Excluir serviço"
        message="Esta ação não pode ser desfeita. Deseja realmente excluir este serviço?"
        loading={excluindo}
        onCancel={() => setExcluirId(null)}
        onConfirm={() => void confirmarExclusao()}
      />
    </div>
  )
}
