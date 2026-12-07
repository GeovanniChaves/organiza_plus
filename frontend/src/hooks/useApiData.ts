import { useCallback, useEffect, useState } from 'react'
import { getErrorMessage } from '../utils/errors'

type AsyncState<T> = {
  data: T
  carregando: boolean
  erro: string
  recarregar: () => Promise<void>
}

export function useApiData<T>(fetcher: () => Promise<T>, initialValue: T): AsyncState<T> {
  const [data, setData] = useState<T>(initialValue)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const recarregar = useCallback(async () => {
    setCarregando(true)
    setErro('')
    try {
      const resultado = await fetcher()
      setData(resultado)
    } catch (error) {
      setErro(getErrorMessage(error))
    } finally {
      setCarregando(false)
    }
  }, [fetcher])

  useEffect(() => {
    let ativo = true
    fetcher()
      .then((resultado) => {
        if (!ativo) return
        setData(resultado)
        setErro('')
      })
      .catch((error) => {
        if (!ativo) return
        setErro(getErrorMessage(error))
      })
      .finally(() => {
        if (!ativo) return
        setCarregando(false)
      })
    return () => {
      ativo = false
    }
  }, [fetcher])

  return { data, carregando, erro, recarregar }
}
