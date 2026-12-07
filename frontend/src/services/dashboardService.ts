import type { DashboardResumo } from '../types/api'
import { api } from './api'

export const dashboardService = {
  obterResumo: () => api.get<DashboardResumo>('/dashboard/resumo').then((r) => r.data),
}
