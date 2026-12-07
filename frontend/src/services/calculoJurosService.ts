import type { TipoJuros } from '../types/api'
import { api } from './api'

export const calculoJurosService = {
  calcular: (valor: number, taxaPercentual: number, tipo: TipoJuros) =>
    api
      .get<number>('/juros/calcular', {
        params: { valor, taxaPercentual, tipo },
      })
      .then((r) => r.data),
}
