import { Eye, Pencil, Plus, Trash2 } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { DetailItem } from '../../components/ui/DetailItem'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorBanner } from '../../components/ui/ErrorBanner'
import { Field, Select, Textarea } from '../../components/ui/Field'
import { IconButton } from '../../components/ui/IconButton'
import { Modal } from '../../components/ui/Modal'
import { PageHeader } from '../../components/ui/PageHeader'
import { SearchInput } from '../../components/ui/SearchInput'
import { Spinner } from '../../components/ui/Spinner'
import { useApiData } from '../../hooks/useApiData'
import { useToast } from '../../hooks/useToast'
import { anotacaoService } from '../../services/anotacaoService'
import { clienteService } from '../../services/clienteService'
import { servicoService } from '../../services/servicoService'
import type { Anotacao, AnotacaoRequest, Cliente, Servico } from '../../types/api'
import { getErrorMessage } from '../../utils/errors'
import { formatarDataHora } from '../../utils/format'

type Modo = 'criar' | 'editar' | 'ver' | null

type FormAnotacao = {
  texto: string
  clienteId: string
  servicoId: string
}

type DadosAnotacoes = {
  anotacoes: Anotacao[]
  clientes: Cliente[]
  servicos: Servico[]
}

const vazio: FormAnotacao = { texto: '', clienteId: '', servicoId: '' }

export function AnotacoesPage() {
  const toast = useToast()
  const fetchDados = useCallback(async (): Promise<DadosAnotacoes> => {
    const [anotacoes, clientes, servicos] = await Promise.all([
      anotacaoService.listar(),
      clienteService.listar(),
      servicoService.listar(),
    ])
    return { anotacoes, clientes, servicos }
  }, [])

  const { data, carregando, erro, recarregar } = useApiData(fetchDados, {
    anotacoes: [],
    clientes: [],
    servicos: [],
  })
  const { anotacoes, clientes, servicos } = data

  const [busca, setBusca] = useState('')
  const [salvando, setSalvando] = useState(false)
  const [excluindo, setExcluindo] = useState(false)
  const [carregandoDetalhe, setCarregandoDetalhe] = useState(false)
  const [modo, setModo] = useState<Modo>(null)
  const [form, setForm] = useState<FormAnotacao>(vazio)
  const [erros, setErros] = useState<Partial<FormAnotacao>>({})
  const [selecionada, setSelecionada] = useState<Anotacao | null>(null)
  const [excluirId, setExcluirId] = useState<number | null>(null)

  const nomesClientes = useMemo(
    () => new Map(clientes.map((cliente) => [cliente.id, cliente.nome])),
    [clientes],
  )
  const titulosServicos = useMemo(
    () => new Map(servicos.map((servico) => [servico.id, servico.titulo])),
    [servicos],
  )

  const servicosDoCliente = useMemo(() => {
    if (!form.clienteId) return []
    return servicos.filter((servico) => String(servico.clienteId) === form.clienteId)
  }, [form.clienteId, servicos])

  const filtradas = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return anotacoes
    return anotacoes.filter((anotacao) => {
      const cliente = nomesClientes.get(anotacao.clienteId) ?? ''
      const servico = anotacao.servicoId ? (titulosServicos.get(anotacao.servicoId) ?? '') : ''
      return [anotacao.texto, cliente, servico].some((campo) => campo.toLowerCase().includes(termo))
    })
  }, [anotacoes, busca, nomesClientes, titulosServicos])

  function abrirCriar() {
    setForm(vazio)
    setErros({})
    setSelecionada(null)
    setModo('criar')
  }

  async function abrirVisualizar(anotacao: Anotacao) {
    setSelecionada(anotacao)
    setModo('ver')
    setCarregandoDetalhe(true)
    try {
      const atualizada = await anotacaoService.buscarPorId(anotacao.id)
      setSelecionada(atualizada)
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setCarregandoDetalhe(false)
    }
  }

  async function abrirEditar(anotacao: Anotacao) {
    setForm({
      texto: anotacao.texto ?? '',
      clienteId: String(anotacao.clienteId ?? ''),
      servicoId: anotacao.servicoId ? String(anotacao.servicoId) : '',
    })
    setErros({})
    setSelecionada(anotacao)
    setModo('editar')
    try {
      const atualizada = await anotacaoService.buscarPorId(anotacao.id)
      setSelecionada(atualizada)
      setForm({
        texto: atualizada.texto ?? '',
        clienteId: String(atualizada.clienteId ?? ''),
        servicoId: atualizada.servicoId ? String(atualizada.servicoId) : '',
      })
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

  function validar(): boolean {
    const proximos: Partial<FormAnotacao> = {}
    if (!form.texto.trim()) proximos.texto = 'Informe o texto da anotação.'
    if (!form.clienteId) proximos.clienteId = 'Selecione um cliente.'
    setErros(proximos)
    return Object.keys(proximos).length === 0
  }

  async function salvar() {
    if (!validar()) return
    setSalvando(true)
    const dados: AnotacaoRequest = {
      texto: form.texto.trim(),
      clienteId: Number(form.clienteId),
      servicoId: form.servicoId ? Number(form.servicoId) : null,
    }
    try {
      if (modo === 'editar' && selecionada) {
        await anotacaoService.atualizar(selecionada.id, dados)
        toast.success('Anotação atualizada com sucesso.')
      } else {
        await anotacaoService.criar(dados)
        toast.success('Anotação cadastrada com sucesso.')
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
      await anotacaoService.excluir(excluirId)
      toast.success('Anotação excluída com sucesso.')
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
        title="Anotações"
        description="Registre observações ligadas a clientes e, opcionalmente, a um serviço."
        actions={
          <Button icon={<Plus className="h-4 w-4" />} onClick={abrirCriar}>
            Nova anotação
          </Button>
        }
      />

      <div className="mb-4">
        <SearchInput
          value={busca}
          onChange={setBusca}
          placeholder="Pesquisar anotações, clientes ou serviços"
        />
      </div>

      {carregando ? (
        <div className="flex items-center gap-2 rounded-3xl border border-line bg-surface p-6 text-muted shadow-[var(--shadow)]">
          <Spinner />
          <span className="text-sm">Carregando anotações...</span>
        </div>
      ) : erro ? (
        <ErrorBanner message={erro} onRetry={() => void recarregar()} />
      ) : filtradas.length === 0 ? (
        <EmptyState
          title={anotacoes.length === 0 ? 'Nenhuma anotação cadastrada' : 'Nenhum resultado encontrado'}
          description={
            anotacoes.length === 0
              ? 'Crie a primeira anotação para acompanhar detalhes dos atendimentos.'
              : 'Tente buscar por outro texto, cliente ou serviço.'
          }
          action={
            anotacoes.length === 0 ? (
              <Button icon={<Plus className="h-4 w-4" />} onClick={abrirCriar}>
                Nova anotação
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="grid gap-4">
          {filtradas.map((anotacao) => (
            <article
              key={anotacao.id}
              className="rounded-3xl border border-line bg-surface p-5 shadow-[var(--shadow)] transition duration-200 hover:border-primary/40"
            >
              <p className="whitespace-pre-wrap text-sm leading-6 text-ink">{anotacao.texto}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-3 text-xs text-muted">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span>
                    <strong className="font-medium text-ink">Cliente:</strong>{' '}
                    {nomesClientes.get(anotacao.clienteId) ?? `#${anotacao.clienteId}`}
                  </span>
                  <span>
                    <strong className="font-medium text-ink">Serviço:</strong>{' '}
                    {anotacao.servicoId
                      ? (titulosServicos.get(anotacao.servicoId) ?? `#${anotacao.servicoId}`)
                      : 'Nenhum'}
                  </span>
                  <span>
                    <strong className="font-medium text-ink">Criada em:</strong>{' '}
                    {formatarDataHora(anotacao.dataCriacao)}
                  </span>
                </div>
                <div className="flex gap-1">
                  <IconButton label="Visualizar" onClick={() => void abrirVisualizar(anotacao)}>
                    <Eye className="h-4 w-4" />
                  </IconButton>
                  <IconButton label="Editar" onClick={() => void abrirEditar(anotacao)}>
                    <Pencil className="h-4 w-4" />
                  </IconButton>
                  <IconButton
                    label="Excluir"
                    tone="danger"
                    onClick={() => setExcluirId(anotacao.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </IconButton>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal
        open={modo === 'criar' || modo === 'editar'}
        title={modo === 'editar' ? 'Editar anotação' : 'Nova anotação'}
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
          {clientes.length === 0 ? (
            <p className="rounded-2xl border border-line bg-bg px-4 py-3 text-xs text-muted">
              Nenhum cliente encontrado. Cadastre um cliente na aba Clientes antes de criar uma
              anotação.
            </p>
          ) : null}

          <Field label="Texto *" error={erros.texto}>
            <Textarea
              value={form.texto}
              onChange={(e) => setForm({ ...form, texto: e.target.value })}
              placeholder="Escreva os detalhes da anotação..."
            />
          </Field>
          <Field label="Cliente *" error={erros.clienteId}>
            <Select
              value={form.clienteId}
              onChange={(e) => setForm({ ...form, clienteId: e.target.value, servicoId: '' })}
            >
              <option value="">Selecione um cliente</option>
              {clientes.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nome}
                </option>
              ))}
            </Select>
          </Field>
          <Field
            label="Serviço"
            hint={
              form.clienteId
                ? 'Opcional — exibe serviços vinculados ao cliente selecionado'
                : 'Opcional — selecione um cliente para filtrar seus serviços'
            }
          >
            <Select
              value={form.servicoId}
              disabled={!form.clienteId}
              onChange={(e) => setForm({ ...form, servicoId: e.target.value })}
            >
              <option value="">
                {form.clienteId
                  ? servicosDoCliente.length > 0
                    ? 'Nenhum serviço vinculado'
                    : 'Cliente sem serviços cadastrados'
                  : 'Selecione um cliente primeiro'}
              </option>
              {servicosDoCliente.map((servico) => (
                <option key={servico.id} value={servico.id}>
                  {servico.titulo}
                </option>
              ))}
            </Select>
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

      <Modal open={modo === 'ver'} title="Detalhes da anotação" onClose={() => setModo(null)}>
        {carregandoDetalhe ? (
          <div className="flex items-center gap-2 py-4 text-muted">
            <Spinner />
            <span className="text-sm">Consultando anotação...</span>
          </div>
        ) : selecionada ? (
          <dl className="space-y-4">
            <DetailItem label="Texto" valor={selecionada.texto} />
            <DetailItem
              label="Cliente"
              valor={nomesClientes.get(selecionada.clienteId) ?? `#${selecionada.clienteId}`}
            />
            <DetailItem
              label="Serviço relacionado"
              valor={
                selecionada.servicoId
                  ? (titulosServicos.get(selecionada.servicoId) ?? `#${selecionada.servicoId}`)
                  : 'Nenhum'
              }
            />
            <DetailItem label="Data de criação" valor={formatarDataHora(selecionada.dataCriacao)} />
          </dl>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={excluirId !== null}
        title="Excluir anotação"
        message="Esta ação não pode ser desfeita. Deseja realmente excluir esta anotação?"
        loading={excluindo}
        onCancel={() => setExcluirId(null)}
        onConfirm={() => void confirmarExclusao()}
      />
    </div>
  )
}
