import { useState, useEffect } from 'react'
import type { Assinatura, Periodicidade, Categoria } from '@/types/subscription'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { storage } from '@/lib/storage'

interface SubscriptionFormProps {
  subscription?: Assinatura
  isOpen: boolean
  onClose: () => void
  onSave: () => void
}

interface FormErrors {
  nome?: string
  valor?: string
  dataCobranca?: string
  compartilhamentoTotalPessoas?: string
}

export function SubscriptionForm({
  subscription,
  isOpen,
  onClose,
  onSave,
}: SubscriptionFormProps) {
  const [formData, setFormData] = useState({
    nome: subscription?.nome || '',
    valor: subscription?.valor || 0,
    dataCobranca: subscription?.dataCobranca || '',
    periodicidade: subscription?.periodicidade || ('mensal' as Periodicidade),
    categoria: subscription?.categoria || ('Outro' as Categoria),
    metodoPagamento: subscription?.metodoPagamento || '',
    notasObservacoes: subscription?.notasObservacoes || '',
    compartilhamentoAtivo: subscription?.compartilhamento !== undefined,
    compartilhamentoTotalPessoas:
      subscription?.compartilhamento?.totalPessoas || 2,
    lembretesAtivo: subscription?.lembretes?.ativo ?? true,
    lembretesAntecedencia: subscription?.lembretes?.antecedencia || 3,
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (subscription) {
      setFormData({
        nome: subscription.nome,
        valor: subscription.valor,
        dataCobranca: subscription.dataCobranca,
        periodicidade: subscription.periodicidade,
        categoria: subscription.categoria,
        metodoPagamento: subscription.metodoPagamento || '',
        notasObservacoes: subscription.notasObservacoes || '',
        compartilhamentoAtivo: subscription.compartilhamento !== undefined,
        compartilhamentoTotalPessoas:
          subscription.compartilhamento?.totalPessoas || 2,
        lembretesAtivo: subscription.lembretes.ativo,
        lembretesAntecedencia: subscription.lembretes.antecedencia,
      })
    } else {
      setFormData({
        nome: '',
        valor: 0,
        dataCobranca: '',
        periodicidade: 'mensal',
        categoria: 'Outro',
        metodoPagamento: '',
        notasObservacoes: '',
        compartilhamentoAtivo: false,
        compartilhamentoTotalPessoas: 2,
        lembretesAtivo: true,
        lembretesAntecedencia: 3,
      })
    }
    setErrors({})
    setTouched({})
  }, [subscription])

  const validateField = (
    name: keyof FormErrors,
    value: string | number
  ): string | undefined => {
    switch (name) {
      case 'nome':
        if (!value || (typeof value === 'string' && value.trim().length === 0)) {
          return 'Nome do serviço é obrigatório'
        }
        break
      case 'valor':
        if (typeof value === 'number') {
          if (isNaN(value) || value <= 0) {
            return 'Valor deve ser um número positivo'
          }
        }
        break
      case 'dataCobranca':
        const day = parseInt(String(value))
        if (isNaN(day) || day < 1 || day > 31) {
          return 'Dia da cobrança deve estar entre 1 e 31'
        }
        break
      case 'compartilhamentoTotalPessoas':
        const numPessoas = typeof value === 'number' ? value : parseInt(String(value))
        if (formData.compartilhamentoAtivo && (isNaN(numPessoas) || numPessoas < 2)) {
          return 'Número de pessoas deve ser no mínimo 2'
        }
        break
    }
    return undefined
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    newErrors.nome = validateField('nome', formData.nome)
    newErrors.valor = validateField('valor', formData.valor)
    newErrors.dataCobranca = validateField('dataCobranca', formData.dataCobranca)

    if (formData.compartilhamentoAtivo) {
      newErrors.compartilhamentoTotalPessoas = validateField(
        'compartilhamentoTotalPessoas',
        formData.compartilhamentoTotalPessoas
      )
    }

    setErrors(newErrors)
    return !Object.values(newErrors).some((error) => error !== undefined)
  }

  const handleBlur = (field: keyof FormErrors) => {
    setTouched({ ...touched, [field]: true })
    const value = formData[field as keyof typeof formData]
    // validateField only handles string | number, not boolean
    if (typeof value === 'string' || typeof value === 'number') {
      const error = validateField(field, value)
      setErrors({ ...errors, [field]: error })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      setTouched({
        nome: true,
        valor: true,
        dataCobranca: true,
        compartilhamentoTotalPessoas: formData.compartilhamentoAtivo,
      })
      return
    }

    const subscriptionData: Assinatura = {
      id: subscription?.id || crypto.randomUUID(),
      nome: formData.nome,
      valor: formData.valor,
      moeda: 'BRL',
      dataCobranca: formData.dataCobranca,
      periodicidade: formData.periodicidade,
      categoria: formData.categoria,
      metodoPagamento: formData.metodoPagamento || undefined,
      notasObservacoes: formData.notasObservacoes || undefined,
      compartilhamento: formData.compartilhamentoAtivo
        ? {
            totalPessoas: formData.compartilhamentoTotalPessoas,
            valorIndividual:
              formData.valor / formData.compartilhamentoTotalPessoas,
          }
        : undefined,
      lembretes: {
        ativo: formData.lembretesAtivo,
        antecedencia: formData.lembretesAntecedencia,
      },
      status: subscription?.status || 'ativa',
      criadoEm: subscription?.criadoEm || new Date().toISOString(),
      atualizadoEm: new Date().toISOString(),
    }

    if (subscription) {
      storage.updateSubscription(subscription.id, subscriptionData)
    } else {
      storage.addSubscription(subscriptionData)
    }

    onSave()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {subscription ? 'Editar' : 'Adicionar'} Assinatura
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nome">Nome do Serviço *</Label>
            <Input
              id="nome"
              required
              value={formData.nome}
              onChange={(e) => {
                setFormData({ ...formData, nome: e.target.value })
                if (touched.nome) {
                  setErrors({
                    ...errors,
                    nome: validateField('nome', e.target.value),
                  })
                }
              }}
              onBlur={() => handleBlur('nome')}
              placeholder="Ex: Netflix, Spotify, etc."
              className={touched.nome && errors.nome ? 'border-red-500' : ''}
            />
            {touched.nome && errors.nome && (
              <p className="text-sm text-red-600">{errors.nome}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="valor">Valor (R$) *</Label>
            <Input
              id="valor"
              type="number"
              step="0.01"
              min="0"
              required
              value={formData.valor}
              onChange={(e) => {
                const newValor = parseFloat(e.target.value)
                setFormData({ ...formData, valor: newValor })
                if (touched.valor) {
                  setErrors({
                    ...errors,
                    valor: validateField('valor', newValor),
                  })
                }
              }}
              onBlur={() => handleBlur('valor')}
              placeholder="0.00"
              className={touched.valor && errors.valor ? 'border-red-500' : ''}
            />
            {touched.valor && errors.valor && (
              <p className="text-sm text-red-600">{errors.valor}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="dataCobranca">Dia da Cobrança *</Label>
            <Input
              id="dataCobranca"
              type="number"
              min="1"
              max="31"
              required
              value={formData.dataCobranca}
              onChange={(e) => {
                setFormData({ ...formData, dataCobranca: e.target.value })
                if (touched.dataCobranca) {
                  setErrors({
                    ...errors,
                    dataCobranca: validateField('dataCobranca', e.target.value),
                  })
                }
              }}
              onBlur={() => handleBlur('dataCobranca')}
              placeholder="1-31"
              className={
                touched.dataCobranca && errors.dataCobranca
                  ? 'border-red-500'
                  : ''
              }
            />
            {touched.dataCobranca && errors.dataCobranca && (
              <p className="text-sm text-red-600">{errors.dataCobranca}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="periodicidade">Periodicidade *</Label>
            <Select
              value={formData.periodicidade}
              onValueChange={(value) =>
                setFormData({
                  ...formData,
                  periodicidade: value as Periodicidade,
                })
              }
            >
              <SelectTrigger id="periodicidade">
                <SelectValue placeholder="Selecione a periodicidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mensal">Mensal</SelectItem>
                <SelectItem value="trimestral">Trimestral</SelectItem>
                <SelectItem value="semestral">Semestral</SelectItem>
                <SelectItem value="anual">Anual</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="categoria">Categoria *</Label>
            <Select
              value={formData.categoria}
              onValueChange={(value) =>
                setFormData({ ...formData, categoria: value as Categoria })
              }
            >
              <SelectTrigger id="categoria">
                <SelectValue placeholder="Selecione a categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Streaming">Streaming</SelectItem>
                <SelectItem value="Música">Música</SelectItem>
                <SelectItem value="Software">Software</SelectItem>
                <SelectItem value="E-commerce">E-commerce</SelectItem>
                <SelectItem value="Desenvolvimento">Desenvolvimento</SelectItem>
                <SelectItem value="Fitness">Fitness</SelectItem>
                <SelectItem value="Outro">Outro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="metodoPagamento">Método de Pagamento</Label>
            <Input
              id="metodoPagamento"
              value={formData.metodoPagamento}
              onChange={(e) =>
                setFormData({ ...formData, metodoPagamento: e.target.value })
              }
              placeholder="Ex: Cartão de crédito, débito automático, etc."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notasObservacoes">Notas e Observações</Label>
            <Input
              id="notasObservacoes"
              value={formData.notasObservacoes}
              onChange={(e) =>
                setFormData({ ...formData, notasObservacoes: e.target.value })
              }
              placeholder="Anotações adicionais sobre a assinatura"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <input
                id="compartilhamentoAtivo"
                type="checkbox"
                checked={formData.compartilhamentoAtivo}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    compartilhamentoAtivo: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded border-gray-300"
              />
              <Label htmlFor="compartilhamentoAtivo" className="cursor-pointer">
                Assinatura compartilhada
              </Label>
            </div>

            {formData.compartilhamentoAtivo && (
              <div className="space-y-2 pl-6">
                <Label htmlFor="compartilhamentoTotalPessoas">
                  Número de pessoas compartilhando
                </Label>
                <Input
                  id="compartilhamentoTotalPessoas"
                  type="number"
                  min="2"
                  value={formData.compartilhamentoTotalPessoas}
                  onChange={(e) => {
                    const newValue = parseInt(e.target.value)
                    setFormData({
                      ...formData,
                      compartilhamentoTotalPessoas: newValue,
                    })
                    if (touched.compartilhamentoTotalPessoas) {
                      setErrors({
                        ...errors,
                        compartilhamentoTotalPessoas: validateField(
                          'compartilhamentoTotalPessoas',
                          newValue
                        ),
                      })
                    }
                  }}
                  onBlur={() => handleBlur('compartilhamentoTotalPessoas')}
                  className={
                    touched.compartilhamentoTotalPessoas &&
                    errors.compartilhamentoTotalPessoas
                      ? 'border-red-500'
                      : ''
                  }
                />
                {touched.compartilhamentoTotalPessoas &&
                  errors.compartilhamentoTotalPessoas && (
                    <p className="text-sm text-red-600">
                      {errors.compartilhamentoTotalPessoas}
                    </p>
                  )}
                <p className="text-sm text-gray-600">
                  Valor individual: R${' '}
                  {(
                    formData.valor / formData.compartilhamentoTotalPessoas
                  ).toFixed(2)}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <input
                id="lembretesAtivo"
                type="checkbox"
                checked={formData.lembretesAtivo}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    lembretesAtivo: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded border-gray-300"
              />
              <Label htmlFor="lembretesAtivo" className="cursor-pointer">
                Ativar lembretes
              </Label>
            </div>

            {formData.lembretesAtivo && (
              <div className="space-y-2 pl-6">
                <Label htmlFor="lembretesAntecedencia">
                  Dias de antecedência
                </Label>
                <Input
                  id="lembretesAntecedencia"
                  type="number"
                  min="1"
                  value={formData.lembretesAntecedencia}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      lembretesAntecedencia: parseInt(e.target.value),
                    })
                  }
                />
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">Salvar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
