import { useState } from 'react'
import type { Assinatura } from '@/types/subscription'
import { storage } from '@/lib/storage'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Bell, BellOff } from 'lucide-react'

interface NotificationSettingsProps {
  subscription: Assinatura
  onUpdate: () => void
}

export function NotificationSettings({ subscription, onUpdate }: NotificationSettingsProps) {
  const [ativo, setAtivo] = useState(subscription.lembretes.ativo)
  const [antecedencia, setAntecedencia] = useState(subscription.lembretes.antecedencia)
  const [error, setError] = useState<string>('')

  const handleSave = () => {
    // Validate antecedencia
    if (antecedencia < 0) {
      setError('A antecedência deve ser um número positivo')
      return
    }

    if (antecedencia > 30) {
      setError('A antecedência máxima é de 30 dias')
      return
    }

    setError('')

    // Update subscription
    storage.updateSubscription(subscription.id, {
      lembretes: {
        ativo,
        antecedencia,
      },
    })

    onUpdate()
  }

  const handleToggle = () => {
    setAtivo(!ativo)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {ativo ? <Bell className="h-5 w-5" /> : <BellOff className="h-5 w-5" />}
          Lembretes de Renovação
        </CardTitle>
        <CardDescription>
          Configure quando você deseja ser lembrado sobre a renovação desta assinatura
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <Label htmlFor="ativo-toggle">Ativar lembretes</Label>
          <Button
            id="ativo-toggle"
            variant={ativo ? 'default' : 'outline'}
            size="sm"
            onClick={handleToggle}
          >
            {ativo ? 'Ativado' : 'Desativado'}
          </Button>
        </div>

        {ativo && (
          <div className="space-y-2">
            <Label htmlFor="antecedencia">Avisar com quantos dias de antecedência?</Label>
            <Input
              id="antecedencia"
              type="number"
              min="0"
              max="30"
              value={antecedencia}
              onChange={(e) => setAntecedencia(parseInt(e.target.value) || 0)}
              placeholder="3"
            />
            <p className="text-sm text-muted-foreground">
              Você será notificado quando faltarem {antecedencia} dia(s) ou menos para a renovação
            </p>
            {error && <p className="text-sm text-red-600">{error}</p>}
          </div>
        )}

        <Button onClick={handleSave} className="w-full">
          Salvar Configurações
        </Button>
      </CardContent>
    </Card>
  )
}

