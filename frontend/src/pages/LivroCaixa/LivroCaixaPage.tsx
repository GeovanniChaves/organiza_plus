import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorBanner } from '../../components/ui/ErrorBanner'
import { Field, Input, Select } from '../../components/ui/Field'
import { IconButton } from '../../components/ui/IconButton'
import { Modal } from '../../components/ui/Modal'
import { PageHeader } from '../../components/ui/PageHeader'
import { SearchInput } from '../../components/ui/SearchInput'
import { Spinner } from '../../components/ui/Spinner'
import { useApiData } from '../../hooks/useApiData'
import { useToast } from '../../hooks/useToast'
import { clienteService } from '../../services/clienteService'
import { livroCaixaService } from '../../services/livroCaixaService'
import { servicoService } from '../../services/servicoService'
import {
  MEIOS_PAGAMENTO,
  type Cliente,
  type MovimentoCaixa,
  type MovimentoCaixaRequest,
  type Servico,
  type TipoMovimento,
} from '../../types/api'
import { getErrorMessage } from '../../utils/errors'
import { formatarData, formatarMoeda, hojeISO, parseNumeroBR } from '../../utils/format'

type FormMovimento = {
  tipo: TipoMovimento
  descricao: string
  valor: string
  dataMovimentacao: string
  meioPagamento: MovimentoCaixaRequest['meioPagamento']
  descricaoMeioPagamento: string
  pago: boolean
  dataPagamento: string
  clienteId: string
  servicoId: string
}

type DadosLivroCaixa = {
  movimentos: MovimentoCaixa[]
  clientes: Cliente[]
  servicos: Servico[]
}

const vazio = (): FormMovimento => ({
  tipo: 'ENTRADA',
  descricao: '',
  valor: '',
  dataMovimentacao: hojeISO(),
  meioPagamento: 'PIX',
  descricaoMeioPagamento: '',
  pago: true,
  dataPagamento: hojeISO(),
  clienteId: '',
  servicoId: '',
})

export function LivroCaixaPage() {
  const toast = useToast()
  const fetchDados = useCallback(async (): Promise<DadosLivroCaixa> => {
    const [movimentos, clientes, servicos] = await Promise.all([
      livroCaixaService.listar(),
      clienteService.listar(),
      servicoService.listar(),
    ])
    return { movimentos, clientes, servicos }
  }, [])
  const { data, carregando, erro, recarregar } = useApiData(fetchDados, {
    movimentos: [],
    clientes: [],
    servicos: [],
  })

  const [busca, setBusca] = useState('')
  const [modo, setModo] = useState<'criar' | 'editar' | null>(null)
  const [form, setForm] = useState<FormMovimento>(vazio())
  const [erros, setErros] = useState<Partial<Record<keyof FormMovimento, string>>>({})
  const [selecionado, setSelecionado] = useState<MovimentoCaixa | null>(null)
  const [salvando, setSalvando] = useState(false)
  const [excluirId, setExcluirId] = useState<number | null>(null)
  const [excluindo, setExcluindo] = useState(false)

  const nomesClientes = useMemo(
    () => new Map(data.clientes.map((cliente) => [cliente.id, cliente.nome])),
    [data.clientes],
  )
  const nomesServicos = useMemo(
    () => new Map(data.servicos.map((servico) => [servico.id, servico.titulo])),
    [data.servicos],
  )
  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return data.movimentos
    return data.movimentos.filter((movimento) => {
      const meio = MEIOS_PAGAMENTO.find((item) => item.value === movimento.meioPagamento)?.label ?? ''
      const textoMeio = movimento.descricaoMeioPagamento ?? meio
      const cliente = movimento.clienteId ? nomesClientes.get(movimento.clienteId) ?? '' : ''
      const servico = movimento.servicoId ? nomesServicos.get(movimento.servicoId) ?? '' : ''
      return [movimento.descricao, meio, textoMeio, cliente, servico].some((campo) =>
        campo.toLowerCase().includes(termo),
      )
    })
  }, [busca, data.movimentos, nomesClientes, nomesServicos])

  function abrirCriar() {
    setForm(vazio())
    setErros({})
    setSelecionado(null)
    setModo('criar')
  }

  function abrirEditar(movimento: MovimentoCaixa) {
    setForm({
      tipo: movimento.tipo,
      descricao: movimento.descricao,
      valor: String(movimento.valor),
      dataMovimentacao: movimento.dataMovimentacao,
      meioPagamento: movimento.meioPagamento,
      descricaoMeioPagamento: movimento.descricaoMeioPagamento ?? '',
      pago: movimento.pago,
      dataPagamento: movimento.dataPagamento ?? movimento.dataMovimentacao,
      clienteId: movimento.clienteId ? String(movimento.clienteId) : '',
      servicoId: movimento.servicoId ? String(movimento.servicoId) : '',
    })
    setErros({})
    setSelecionado(movimento)
    setModo('editar')
  }

  function validar() {
    const proximos: Partial<Record<keyof FormMovimento, string>> = {}
    if (!form.descricao.trim()) proximos.descricao = 'Informe a descrição.'
    const valor = parseNumeroBR(form.valor)
    if (!form.valor.trim() || Number.isNaN(valor) || valor <= 0) {
      proximos.valor = 'Informe um valor maior que zero.'
    }
    if (!form.dataMovimentacao) proximos.dataMovimentacao = 'Informe a data.'
    if (form.meioPagamento === 'OUTRO' && !form.descricaoMeioPagamento.trim()) {
      proximos.descricaoMeioPagamento = 'Informe o nome do meio de pagamento.'
    }
    if (form.pago && form.dataPagamento && form.dataPagamento < form.dataMovimentacao) {
      proximos.dataPagamento = 'A data não pode ser anterior à movimentação.'
    }
    setErros(proximos)
    return Object.keys(proximos).length === 0
  }

  async function salvar() {
    if (!validar()) return
    setSalvando(true)
    const dados: MovimentoCaixaRequest = {
      tipo: form.tipo,
      descricao: form.descricao.trim(),
      valor: parseNumeroBR(form.valor),
      dataMovimentacao: form.dataMovimentacao,
      meioPagamento: form.meioPagamento,
      descricaoMeioPagamento:
        form.meioPagamento === 'OUTRO' ? form.descricaoMeioPagamento.trim() : null,
      pago: form.pago,
      dataPagamento: form.pago ? form.dataPagamento || form.dataMovimentacao : null,
      clienteId: form.clienteId ? Number(form.clienteId) : null,
      servicoId: form.servicoId ? Number(form.servicoId) : null,
    }
    try {
      if (modo === 'editar' && selecionado) {
        await livroCaixaService.atualizar(selecionado.id, dados)
        toast.success('Movimentação atualizada com sucesso.')
      } else {
        await livroCaixaService.criar(dados)
        toast.success('Movimentação cadastrada com sucesso.')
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
      await livroCaixaService.excluir(excluirId)
      toast.success('Movimentação excluída com sucesso.')
      setExcluirId(null)
      await recarregar()
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setExcluindo(false)
    }
  }

  function rotuloMeio(movimento: MovimentoCaixa) {
    if (movimento.meioPagamento === 'OUTRO') {
      return movimento.descricaoMeioPagamento ?? 'Outro'
    }
    return MEIOS_PAGAMENTO.find((item) => item.value === movimento.meioPagamento)?.label ?? movimento.meioPagamento
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Livro Caixa"
        description="Registre entradas e saídas, vincule clientes ou serviços e acompanhe o que já foi pago."
        actions={
          <Button icon={<Plus className="h-4 w-4" />} onClick={abrirCriar}>
            Nova movimentação
          </Button>
        }
      />

      <div className="mb-4">
        <SearchInput
          value={busca}
          onChange={setBusca}
          placeholder="Pesquisar descrição, pagamento, cliente ou serviço"
        />
      </div>

      {carregando ? (
        <div className="flex items-center gap-2 rounded-3xl border border-line bg-surface p-6 text-muted shadow-[var(--shadow)]">
          <Spinner />
          <span className="text-sm">Carregando movimentações...</span>
        </div>
      ) : erro ? (
        <ErrorBanner message={erro} onRetry={() => void recarregar()} />
      ) : filtrados.length === 0 ? (
        <EmptyState
          title={data.movimentos.length === 0 ? 'Nenhuma movimentação cadastrada' : 'Nenhum resultado encontrado'}
          description={
            data.movimentos.length === 0
              ? 'Crie a primeira entrada ou saída para começar o controle financeiro.'
              : 'Tente buscar por outro texto, meio de pagamento, cliente ou serviço.'
          }
          action={
            data.movimentos.length === 0 ? (
              <Button icon={<Plus className="h-4 w-4" />} onClick={abrirCriar}>
                Nova movimentação
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface shadow-[var(--shadow)]">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line bg-bg/50 text-muted">
              <tr>
                <th className="px-4 py-3.5 font-medium">Movimentação</th>
                <th className="px-4 py-3.5 font-medium">Tipo</th>
                <th className="px-4 py-3.5 font-medium">Valor</th>
                <th className="px-4 py-3.5 font-medium">Pagamento</th>
                <th className="px-4 py-3.5 font-medium">Data</th>
                <th className="px-4 py-3.5 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((movimento) => (
                <tr key={movimento.id} className="border-b border-line last:border-0 hover:bg-bg/40">
                  <td className="max-w-xs px-4 py-3.5">
                    <p className="font-medium text-ink">{movimento.descricao}</p>
                    <p className="mt-0.5 truncate text-xs text-muted">
                      {movimento.clienteId
                        ? nomesClientes.get(movimento.clienteId) ?? `Cliente #${movimento.clienteId}`
                        : 'Sem vínculo de cliente'}
                    </p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-semibold ${movimento.tipo === 'ENTRADA' ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
                      {movimento.tipo === 'ENTRADA' ? 'Entrada' : 'Saída'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-medium text-ink">{formatarMoeda(movimento.valor)}</td>
                  <td className="px-4 py-3.5">
                    <p className="text-ink">{rotuloMeio(movimento)}</p>
                    <p className={`mt-0.5 text-xs ${movimento.pago ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}`}>
                      {movimento.pago ? 'Pago' : 'Pendente'}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 text-muted">{formatarData(movimento.dataMovimentacao)}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex justify-end gap-1">
                      <IconButton label="Editar" onClick={() => abrirEditar(movimento)}>
                        <Pencil className="h-4 w-4" />
                      </IconButton>
                      <IconButton label="Excluir" tone="danger" onClick={() => setExcluirId(movimento.id)}>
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
        title={modo === 'editar' ? 'Editar movimentação' : 'Nova movimentação'}
        onClose={() => setModo(null)}
      >
        <form className="grid gap-4 sm:grid-cols-2" noValidate onSubmit={(event) => { event.preventDefault(); void salvar() }}>
          <Field label="Tipo *" error={erros.tipo}>
            <Select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value as TipoMovimento })}>
              <option value="ENTRADA">Entrada</option>
              <option value="SAIDA">Saída</option>
            </Select>
          </Field>
          <Field label="Valor *" error={erros.valor}>
            <Input value={form.valor} inputMode="decimal" onChange={(e) => setForm({ ...form, valor: e.target.value })} placeholder="Ex.: 150,00" />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Descrição *" error={erros.descricao}>
              <Input value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} placeholder="Ex.: Pagamento de serviço" />
            </Field>
          </div>
          <Field label="Data da movimentação *" error={erros.dataMovimentacao}>
            <Input type="date" value={form.dataMovimentacao} onChange={(e) => setForm({ ...form, dataMovimentacao: e.target.value })} />
          </Field>
          <Field label="Meio de pagamento *" error={erros.meioPagamento}>
            <Select value={form.meioPagamento} onChange={(e) => setForm({ ...form, meioPagamento: e.target.value as MovimentoCaixaRequest['meioPagamento'] })}>
              {MEIOS_PAGAMENTO.map((meio) => <option key={meio.value} value={meio.value}>{meio.label}</option>)}
            </Select>
          </Field>
          {form.meioPagamento === 'OUTRO' ? (
            <div className="sm:col-span-2">
              <Field label="Nome do meio de pagamento *" error={erros.descricaoMeioPagamento}>
                <Input value={form.descricaoMeioPagamento} onChange={(e) => setForm({ ...form, descricaoMeioPagamento: e.target.value })} placeholder="Ex.: Vale, boleto local, crédito da loja" />
              </Field>
            </div>
          ) : null}
          <Field label="Cliente" error={erros.clienteId}>
            <Select value={form.clienteId} onChange={(e) => setForm({ ...form, clienteId: e.target.value, servicoId: '' })}>
              <option value="">Sem vínculo</option>
              {data.clientes.map((cliente) => <option key={cliente.id} value={cliente.id}>{cliente.nome}</option>)}
            </Select>
          </Field>
          <Field label="Serviço" error={erros.servicoId}>
            <Select value={form.servicoId} onChange={(e) => setForm({ ...form, servicoId: e.target.value })}>
              <option value="">Sem vínculo</option>
              {data.servicos
                .filter((servico) => !form.clienteId || servico.clienteId === Number(form.clienteId))
                .map((servico) => <option key={servico.id} value={servico.id}>{servico.titulo}</option>)}
            </Select>
          </Field>
          <label className="flex items-center gap-2 text-sm text-ink sm:col-span-2">
            <input type="checkbox" checked={form.pago} onChange={(e) => setForm({ ...form, pago: e.target.checked })} className="h-4 w-4 accent-[var(--primary)]" />
            Já foi pago
          </label>
          {form.pago ? (
            <div className="sm:col-span-2">
              <Field label="Data do pagamento" error={erros.dataPagamento}>
                <Input type="date" value={form.dataPagamento} onChange={(e) => setForm({ ...form, dataPagamento: e.target.value })} />
              </Field>
            </div>
          ) : null}
          <div className="modal-actions sticky bottom-0 z-10 flex justify-end gap-2 border-t border-line bg-surface pb-1 pt-3 sm:col-span-2">
            <Button variant="secondary" type="button" onClick={() => setModo(null)}>Cancelar</Button>
            <Button type="submit" loading={salvando} icon={<Plus className="h-4 w-4" />}>
              {modo === 'editar' ? 'Salvar alterações' : 'Cadastrar movimentação'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={excluirId !== null}
        title="Excluir movimentação"
        message="Esta movimentação será removida permanentemente do Livro Caixa."
        loading={excluindo}
        onCancel={() => setExcluirId(null)}
        onConfirm={() => void confirmarExclusao()}
      />
    </div>
  )
}
