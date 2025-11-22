import type { Assinatura } from '@/types/subscription'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface SubscriptionCardProps {
  subscription: Assinatura
  onEdit: (subscription: Assinatura) => void
  onDelete: (subscription: Assinatura) => void
}

const getCategoryColor = (
  categoria: string
): 'default' | 'secondary' | 'destructive' | 'outline' => {
  const colorMap: Record<
    string,
    'default' | 'secondary' | 'destructive' | 'outline'
  > = {
    Streaming: 'default',
    Música: 'secondary',
    Software: 'outline',
    'E-commerce': 'default',
    Desenvolvimento: 'secondary',
    Fitness: 'outline',
    Outro: 'outline',
  }
  return colorMap[categoria] || 'outline'
}

const getStatusColor = (
  status: string
): 'default' | 'secondary' | 'destructive' | 'outline' => {
  const statusMap: Record<
    string,
    'default' | 'secondary' | 'destructive' | 'outline'
  > = {
    ativa: 'default',
    cancelada: 'destructive',
    arquivada: 'secondary',
  }
  return statusMap[status] || 'outline'
}

const getStatusLabel = (status: string): string => {
  const labelMap: Record<string, string> = {
    ativa: 'Ativa',
    cancelada: 'Cancelada',
    arquivada: 'Arquivada',
  }
  return labelMap[status] || status
}

const getPeriodicidadeLabel = (periodicidade: string): string => {
  const labelMap: Record<string, string> = {
    mensal: 'Mensal',
    trimestral: 'Trimestral',
    semestral: 'Semestral',
    anual: 'Anual',
  }
  return labelMap[periodicidade] || periodicidade
}

export function SubscriptionCard({
  subscription,
  onEdit,
  onDelete,
}: SubscriptionCardProps) {
  const displayValue = subscription.compartilhamento
    ? subscription.compartilhamento.valorIndividual
    : subscription.valor

  const isShared = subscription.compartilhamento !== undefined

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-xl">{subscription.nome}</CardTitle>
          <Badge variant={getStatusColor(subscription.status)}>
            {getStatusLabel(subscription.status)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-2">
        <div className="text-2xl font-bold">
          R$ {displayValue.toFixed(2)}
          {isShared && (
            <span className="ml-2 text-sm font-normal text-gray-600">
              (compartilhado)
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600">
          Próxima cobrança: dia {subscription.dataCobranca}
        </p>
        <div className="flex gap-2 pt-2">
          <Badge variant="secondary">
            {getPeriodicidadeLabel(subscription.periodicidade)}
          </Badge>
          <Badge variant={getCategoryColor(subscription.categoria)}>
            {subscription.categoria}
          </Badge>
        </div>
        {isShared && (
          <p className="text-xs text-gray-500 pt-2">
            {subscription.compartilhamento!.totalPessoas} pessoas compartilhando
            • Valor total: R$ {subscription.valor.toFixed(2)}
          </p>
        )}
        {subscription.metodoPagamento && (
          <p className="text-xs text-gray-500 pt-1">
            {subscription.metodoPagamento}
          </p>
        )}
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(subscription)}
          className="flex-1"
        >
          Editar
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onDelete(subscription)}
          className="flex-1"
        >
          Excluir
        </Button>
      </CardFooter>
    </Card>
  )
}
