import type { Assinatura, Periodicidade } from '@/types/subscription'

export function convertToMonthly(
  valor: number,
  periodicidade: Periodicidade
): number {
  const multipliers: Record<Periodicidade, number> = {
    mensal: 1,
    trimestral: 1 / 3,
    semestral: 1 / 6,
    anual: 1 / 12,
  }
  return valor * (multipliers[periodicidade] || 1)
}

export function calculateMonthlyTotal(subscriptions: Assinatura[]): number {
  return subscriptions
    .filter((s) => s.status === 'ativa')
    .reduce((total, sub) => {
      const monthlyValue = convertToMonthly(sub.valor, sub.periodicidade)
      const individualValue = sub.compartilhamento
        ? sub.compartilhamento.valorIndividual
        : monthlyValue
      return total + individualValue
    }, 0)
}

export function calculateByCategory(
  subscriptions: Assinatura[]
): Record<string, number> {
  const categories: Record<string, number> = {}

  subscriptions
    .filter((s) => s.status === 'ativa')
    .forEach((sub) => {
      const monthly = convertToMonthly(sub.valor, sub.periodicidade)
      const value = sub.compartilhamento
        ? sub.compartilhamento.valorIndividual
        : monthly
      categories[sub.categoria] = (categories[sub.categoria] || 0) + value
    })

  return categories
}

export function getUpcomingRenewals(
  subscriptions: Assinatura[],
  days: number = 30
): Assinatura[] {
  const now = new Date()
  const currentDay = now.getDate()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()

  return subscriptions
    .filter((s) => s.status === 'ativa')
    .filter((sub) => {
      const billingDay = parseInt(sub.dataCobranca)

      // Check if billing day is in the current month (after today)
      if (billingDay > currentDay && billingDay <= currentDay + days) {
        return true
      }

      // Check if billing day is in the next month (within days window)
      const nextMonthDate = new Date(currentYear, currentMonth + 1, billingDay)
      const diffTime = nextMonthDate.getTime() - now.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

      return diffDays <= days && diffDays > 0
    })
    .sort((a, b) => {
      const dayA = parseInt(a.dataCobranca)
      const dayB = parseInt(b.dataCobranca)

      // If both are in current month or both in next month, sort by day
      if (dayA > currentDay && dayB > currentDay) {
        return dayA - dayB
      }
      if (dayA <= currentDay && dayB <= currentDay) {
        return dayA - dayB
      }

      // If one is in current month and one in next, current month comes first
      return dayA > currentDay ? -1 : 1
    })
}
