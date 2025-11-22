import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Bell, BellOff, AlertCircle, CheckCircle, XCircle } from 'lucide-react'
import { 
  requestNotificationPermission, 
  isNotificationSupported, 
  getNotificationPermission 
} from '@/lib/notifications'

const DISMISS_KEY = 'notification_banner_dismissed'

export function NotificationPermissionBanner() {
  const [permission, setPermission] = useState<NotificationPermission>('default')
  const [dismissed, setDismissed] = useState(false)
  const [requesting, setRequesting] = useState(false)

  useEffect(() => {
    setPermission(getNotificationPermission())
    const wasDismissed = localStorage.getItem(DISMISS_KEY) === 'true'
    setDismissed(wasDismissed)
  }, [])

  const handleRequestPermission = async () => {
    setRequesting(true)
    const granted = await requestNotificationPermission()
    setPermission(granted ? 'granted' : 'denied')
    setRequesting(false)
  }

  const handleDismiss = () => {
    localStorage.setItem(DISMISS_KEY, 'true')
    setDismissed(true)
  }

  // Don't show banner if not supported, already granted, or dismissed
  if (!isNotificationSupported() || permission === 'granted' || dismissed) {
    return null
  }

  return (
    <Card className="border-blue-200 bg-blue-50">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-blue-600" />
            <CardTitle className="text-blue-900">Ativar Notificações</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={handleDismiss}>
            ✕
          </Button>
        </div>
        <CardDescription className="text-blue-800">
          Receba lembretes sobre renovações de assinaturas
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-blue-900">
          <p className="mb-2">
            Ative as notificações do navegador para ser alertado sobre renovações próximas.
          </p>
          <p className="text-xs text-blue-700 bg-blue-100 p-2 rounded">
            <AlertCircle className="inline h-3 w-3 mr-1" />
            <strong>Importante:</strong> As notificações só funcionam enquanto o navegador está aberto. 
            Para lembretes mais confiáveis, considere adicionar as datas ao seu calendário.
          </p>
        </div>

        {permission === 'denied' ? (
          <div className="bg-red-50 border border-red-200 p-3 rounded-md text-sm text-red-800">
            <XCircle className="inline h-4 w-4 mr-1" />
            Notificações foram bloqueadas. Para ativar, vá nas configurações do navegador e permita 
            notificações para este site.
          </div>
        ) : (
          <Button 
            onClick={handleRequestPermission} 
            disabled={requesting}
            className="w-full"
          >
            {requesting ? 'Solicitando...' : 'Ativar Notificações'}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export function NotificationStatusIndicator() {
  const [permission, setPermission] = useState<NotificationPermission>('default')

  useEffect(() => {
    setPermission(getNotificationPermission())
  }, [])

  if (!isNotificationSupported()) {
    return (
      <Badge variant="outline" className="gap-1">
        <BellOff className="h-3 w-3" />
        Não suportado
      </Badge>
    )
  }

  const statusMap = {
    granted: {
      icon: <CheckCircle className="h-3 w-3" />,
      text: 'Ativado',
      variant: 'default' as const,
    },
    denied: {
      icon: <XCircle className="h-3 w-3" />,
      text: 'Bloqueado',
      variant: 'destructive' as const,
    },
    default: {
      icon: <Bell className="h-3 w-3" />,
      text: 'Inativo',
      variant: 'outline' as const,
    },
  }

  const status = statusMap[permission]

  return (
    <Badge variant={status.variant} className="gap-1">
      {status.icon}
      {status.text}
    </Badge>
  )
}

