import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Bell, AlertCircle, Calendar, Smartphone } from 'lucide-react'
import { NotificationStatusIndicator } from './NotificationPermissionBanner'

export function NotificationInfo() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <CardTitle>Sobre as Notificações</CardTitle>
          </div>
          <NotificationStatusIndicator />
        </div>
        <CardDescription>
          Como funcionam os lembretes de renovação
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3 text-sm">
          <div className="flex gap-3">
            <Calendar className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold mb-1">Lembretes Personalizados</h4>
              <p className="text-gray-600">
                Configure quantos dias antes da renovação você quer ser notificado. 
                Você pode definir isso individualmente para cada assinatura.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <Bell className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold mb-1">Notificações do Navegador</h4>
              <p className="text-gray-600">
                As notificações aparecem diretamente no seu navegador quando você tem o 
                aplicativo aberto. Você receberá alertas para assinaturas que estão próximas 
                da data de renovação.
              </p>
            </div>
          </div>

          <div className="flex gap-3 bg-amber-50 border border-amber-200 p-3 rounded-md">
            <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold mb-1 text-amber-900">Limitações Importantes</h4>
              <ul className="text-amber-800 space-y-1 list-disc list-inside">
                <li>As notificações só funcionam quando o navegador está aberto</li>
                <li>Se você fechar o navegador, não receberá notificações</li>
                <li>Não é uma solução substituta para lembretes no calendário</li>
              </ul>
            </div>
          </div>

          <div className="flex gap-3 bg-blue-50 border border-blue-200 p-3 rounded-md">
            <Smartphone className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold mb-1 text-blue-900">Dica: Use seu Calendário</h4>
              <p className="text-blue-800">
                Para lembretes mais confiáveis, recomendamos também adicionar as datas de 
                renovação ao calendário do seu celular ou usar os lembretes nativos do seu sistema.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          <h4 className="font-semibold mb-2 text-sm">Como Configurar</h4>
          <ol className="text-sm text-gray-600 space-y-2 list-decimal list-inside">
            <li>Clique em "Ativar Notificações" acima para permitir notificações no navegador</li>
            <li>Ao adicionar ou editar uma assinatura, marque "Ativar lembretes"</li>
            <li>Defina quantos dias antes você quer ser avisado (padrão: 3 dias)</li>
            <li>Mantenha o navegador aberto para receber as notificações</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  )
}

