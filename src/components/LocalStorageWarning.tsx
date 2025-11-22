import { useState } from 'react'
import { AlertTriangle, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const WARNING_DISMISSED_KEY = 'subscription_manager_warning_dismissed'

export function LocalStorageWarning() {
  const [isDismissed, setIsDismissed] = useState(() => {
    return localStorage.getItem(WARNING_DISMISSED_KEY) === 'true'
  })

  const handleDismiss = () => {
    localStorage.setItem(WARNING_DISMISSED_KEY, 'true')
    setIsDismissed(true)
  }

  if (isDismissed) {
    return null
  }

  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <AlertTriangle className="h-5 w-5 text-yellow-400" />
        </div>
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium text-yellow-800">
            Importante: Seus dados são armazenados localmente
          </h3>
          <div className="mt-2 text-sm text-yellow-700">
            <p>
              Suas assinaturas ficam salvas apenas no navegador. Limpar o cache
              ou usar outro dispositivo fará você perder acesso aos seus dados.
            </p>
            <p className="mt-1 font-medium">
              Recomendamos fazer backup regular usando a função de exportar
              dados.
            </p>
          </div>
        </div>
        <div className="ml-auto pl-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDismiss}
            className="h-6 w-6 p-0"
          >
            <X className="h-4 w-4 text-yellow-600" />
            <span className="sr-only">Fechar</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
