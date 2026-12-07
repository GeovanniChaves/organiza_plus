import { Calculator } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Field, Input, Select } from '../../components/ui/Field'
import { PageHeader } from '../../components/ui/PageHeader'
import { useToast } from '../../hooks/useToast'
import { calculoJurosService } from '../../services/calculoJurosService'
import { TIPOS_JUROS, type TipoJuros } from '../../types/api'
import { getErrorMessage } from '../../utils/errors'
import { formatarMoeda, parseNumeroBR } from '../../utils/format'

type UltimoCalculo = {
  valor: number
  taxa: number
  tipo: TipoJuros
  juros: number
}

export function CalculoJurosPage() {
  const toast = useToast()
  const [valor, setValor] = useState('1000')
  const [taxa, setTaxa] = useState('3')
  const [tipo, setTipo] = useState<TipoJuros>('SIMPLES')
  const [ultimoCalculo, setUltimoCalculo] = useState<UltimoCalculo | null>(null)
  const [calculando, setCalculando] = useState(false)
  const [erros, setErros] = useState<{ valor?: string; taxa?: string }>({})

  async function calcular() {
    const valorNumero = parseNumeroBR(valor)
    const taxaNumero = parseNumeroBR(taxa)
    const proximos: { valor?: string; taxa?: string } = {}
    if (Number.isNaN(valorNumero) || valorNumero <= 0) {
      proximos.valor = 'Informe um valor principal maior que zero.'
    }
    if (Number.isNaN(taxaNumero) || taxaNumero < 0) {
      proximos.taxa = 'Informe um percentual válido (igual ou maior que zero).'
    }
    setErros(proximos)
    if (Object.keys(proximos).length > 0) return

    setCalculando(true)
    try {
      const juros = await calculoJurosService.calcular(valorNumero, taxaNumero, tipo)
      setUltimoCalculo({
        valor: valorNumero,
        taxa: taxaNumero,
        tipo,
        juros: Number(juros),
      })
    } catch (error) {
      setUltimoCalculo(null)
      toast.error(getErrorMessage(error))
    } finally {
      setCalculando(false)
    }
  }

  return (
    <div className="animate-fade-in mx-auto max-w-3xl">
      <PageHeader
        title="Cálculo de Juros"
        description="Informe os dados abaixo para obter o valor dos juros diretamente pela API."
      />

      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <form
          className="space-y-4 rounded-3xl border border-line bg-surface p-6 shadow-[var(--shadow)]"
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            void calcular()
          }}
        >
          <Field label="Valor principal (R$) *" error={erros.valor}>
            <Input
              inputMode="decimal"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder="Ex.: 1000,00"
            />
          </Field>
          <Field label="Percentual de juros (%) *" error={erros.taxa}>
            <Input
              inputMode="decimal"
              value={taxa}
              onChange={(e) => setTaxa(e.target.value)}
              placeholder="Ex.: 3"
            />
          </Field>
          <Field label="Estratégia de cálculo">
            <Select value={tipo} onChange={(e) => setTipo(e.target.value as TipoJuros)}>
              {TIPOS_JUROS.map((opcao) => (
                <option key={opcao} value={opcao}>
                  {opcao}
                </option>
              ))}
            </Select>
          </Field>
          <Button
            type="submit"
            loading={calculando}
            icon={<Calculator className="h-4 w-4" />}
            className="w-full"
          >
            Calcular juros
          </Button>
        </form>

        <section className="flex flex-col justify-center rounded-3xl border border-line bg-surface p-6 text-center shadow-[var(--shadow)]">
          <p className="text-sm font-medium text-muted">Valor dos juros calculados</p>
          <p className="mt-3 text-4xl font-bold tracking-tight text-primary-strong">
            {ultimoCalculo === null ? '—' : formatarMoeda(ultimoCalculo.juros)}
          </p>

          {ultimoCalculo ? (
            <p className="mt-3 rounded-2xl border border-line bg-bg px-3 py-2 text-xs text-ink">
              Base: {formatarMoeda(ultimoCalculo.valor)} • Taxa: {ultimoCalculo.taxa}% • Tipo:{' '}
              <strong>{ultimoCalculo.tipo}</strong>
            </p>
          ) : null}

          <p className="mt-4 text-xs leading-5 text-muted">
            Resultado obtido diretamente de <code>GET /juros/calcular</code>. O valor exibido
            representa exclusivamente os juros calculados pela API.
          </p>
        </section>
      </div>
    </div>
  )
}
