import { useMemo } from 'react'
import { useSubscriptions } from '@/hooks/useSubscriptions'
import {
  calculateMonthlyTotal,
  calculateByCategory,
  getUpcomingRenewals,
} from '@/lib/calculations'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function Dashboard() {
  const { subscriptions, loading } = useSubscriptions()

  const monthlyTotal = useMemo(
    () => calculateMonthlyTotal(subscriptions),
    [subscriptions]
  )

  const categoryBreakdown = useMemo(
    () => calculateByCategory(subscriptions),
    [subscriptions]
  )

  const upcomingRenewals = useMemo(
    () => getUpcomingRenewals(subscriptions, 30),
    [subscriptions]
  )

  const activeCount = useMemo(
    () => subscriptions.filter((s) => s.status === 'ativa').length,
    [subscriptions]
  )

  const totalSubscriptions = subscriptions.length

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-600">Carregando...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Visão geral das suas assinaturas
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Gasto Mensal Total
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
              R$ {monthlyTotal.toFixed(2)}
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Convertido para valores mensais
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Total de Assinaturas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{totalSubscriptions}</p>
            <p className="text-xs text-gray-500 mt-2">
              {activeCount} ativas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Assinaturas Ativas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{activeCount}</p>
            <p className="text-xs text-gray-500 mt-2">
              {totalSubscriptions - activeCount} inativas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Próximas Renovações
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{upcomingRenewals.length}</p>
            <p className="text-xs text-gray-500 mt-2">
              Nos próximos 30 dias
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Renewals and Category Breakdown */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Upcoming Renewals Card */}
        <Card>
          <CardHeader>
            <CardTitle>Próximas Renovações</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingRenewals.length === 0 ? (
              <p className="text-sm text-gray-500">
                Nenhuma renovação nos próximos 30 dias
              </p>
            ) : (
              <div className="space-y-3">
                {upcomingRenewals.slice(0, 5).map((sub) => (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between border-b pb-2 last:border-b-0"
                  >
                    <div>
                      <p className="font-medium">{sub.nome}</p>
                      <p className="text-sm text-gray-600">
                        Dia {sub.dataCobranca}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        R${' '}
                        {sub.compartilhamento
                          ? sub.compartilhamento.valorIndividual.toFixed(2)
                          : sub.valor.toFixed(2)}
                      </p>
                      <Badge variant="secondary" className="mt-1 text-xs">
                        {sub.periodicidade}
                      </Badge>
                    </div>
                  </div>
                ))}
                {upcomingRenewals.length > 5 && (
                  <p className="text-xs text-gray-500 text-center pt-2">
                    +{upcomingRenewals.length - 5} mais
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Category Breakdown Card - will be enhanced in next subtask */}
        <Card>
          <CardHeader>
            <CardTitle>Gastos por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            {Object.keys(categoryBreakdown).length === 0 ? (
              <p className="text-sm text-gray-500">
                Nenhuma assinatura ativa
              </p>
            ) : (
              <div className="space-y-3">
                {Object.entries(categoryBreakdown)
                  .sort(([, a], [, b]) => b - a)
                  .map(([category, amount]) => (
                    <div key={category} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{category}</span>
                        <span className="text-sm font-semibold">
                          R$ {amount.toFixed(2)}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{
                            width: `${(amount / monthlyTotal) * 100}%`,
                          }}
                        />
                      </div>
                      <p className="text-xs text-gray-500">
                        {((amount / monthlyTotal) * 100).toFixed(1)}% do total
                      </p>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
