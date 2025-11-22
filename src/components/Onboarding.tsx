import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { storage } from '@/lib/storage'
import { mockSubscriptions } from '@/data/mockSubscriptions'

interface OnboardingProps {
  onComplete: () => void
}

interface TutorialStep {
  title: string
  content: string
  description?: string
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0)

  const handleLoadMockData = () => {
    storage.loadMockData(mockSubscriptions)
    onComplete()
  }

  const handleStartFresh = () => {
    storage.clearAll()
    onComplete()
  }

  const steps: TutorialStep[] = [
    {
      title: 'Bem-vindo ao Gerenciador de Assinaturas!',
      content:
        'Gerencie todas as suas assinaturas em um só lugar e mantenha suas finanças sob controle.',
      description:
        'Adicione suas assinaturas de streaming, software, academias e muito mais.',
    },
    {
      title: 'Controle seus gastos',
      content:
        'Visualize quanto você gasta mensalmente e organize suas assinaturas por categoria.',
      description:
        'Acompanhe gastos totais, compartilhe assinaturas com amigos e veja relatórios detalhados.',
    },
    {
      title: 'Nunca perca uma renovação',
      content:
        'Configure lembretes personalizados e receba notificações antes das datas de cobrança.',
      description:
        'Defina quantos dias antes você quer ser avisado sobre cada renovação.',
    },
  ]

  // Tutorial steps
  if (step < steps.length) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-center">
              {steps[step].title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-3">
              <p className="text-lg text-gray-700">{steps[step].content}</p>
              {steps[step].description && (
                <p className="text-sm text-gray-600">
                  {steps[step].description}
                </p>
              )}
            </div>

            {/* Progress indicator */}
            <div className="flex justify-center gap-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    index === step ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <div className="flex justify-between pt-4">
              {step > 0 && (
                <Button
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                >
                  Anterior
                </Button>
              )}
              <Button
                onClick={() => setStep(step + 1)}
                className={step === 0 ? 'w-full' : 'ml-auto'}
              >
                {step === steps.length - 1 ? 'Começar' : 'Próximo'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Data initialization screen
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Como deseja começar?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Button
              onClick={handleLoadMockData}
              className="w-full h-auto py-4"
              size="lg"
            >
              <div className="text-left w-full">
                <div className="font-semibold text-base">
                  Carregar Dados de Exemplo
                </div>
                <div className="text-xs opacity-90 font-normal mt-1">
                  Explore o app com 10 assinaturas pré-configuradas
                </div>
              </div>
            </Button>
          </div>

          <div className="space-y-2">
            <Button
              onClick={handleStartFresh}
              variant="outline"
              className="w-full h-auto py-4"
              size="lg"
            >
              <div className="text-left w-full">
                <div className="font-semibold text-base">
                  Começar do Zero
                </div>
                <div className="text-xs opacity-70 font-normal mt-1">
                  Adicione suas próprias assinaturas manualmente
                </div>
              </div>
            </Button>
          </div>

          <p className="text-xs text-gray-500 text-center pt-2">
            Você poderá importar e exportar seus dados a qualquer momento
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
