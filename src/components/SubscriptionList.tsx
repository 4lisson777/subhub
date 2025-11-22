import { useState, useEffect, useMemo } from 'react'
import type { Assinatura, Status, Categoria } from '@/types/subscription'
import { storage } from '@/lib/storage'
import { SubscriptionCard } from './SubscriptionCard'
import { SubscriptionForm } from './SubscriptionForm'
import { DeleteConfirmDialog } from './DeleteConfirmDialog'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'

type SortOption = 'nome' | 'valor' | 'dataCobranca'

export function SubscriptionList() {
  const [subscriptions, setSubscriptions] = useState<Assinatura[]>([])
  const [selectedSubscription, setSelectedSubscription] =
    useState<Assinatura | undefined>(undefined)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [deleteDialogSubscription, setDeleteDialogSubscription] =
    useState<Assinatura | undefined>(undefined)

  // Filter states
  const [statusFilter, setStatusFilter] = useState<Status | 'todas'>('todas')
  const [categoryFilter, setCategoryFilter] = useState<Categoria | 'todas'>(
    'todas'
  )
  const [sortBy, setSortBy] = useState<SortOption>('nome')
  
  const loadSubscriptions = () => {
    const subs = storage.getSubscriptions()
    setSubscriptions(subs)
  }

  useEffect(() => {
    loadSubscriptions()
  }, [])

  const filteredAndSortedSubscriptions = useMemo(() => {
    let filtered = subscriptions

    // Apply status filter
    if (statusFilter !== 'todas') {
      filtered = filtered.filter((sub) => sub.status === statusFilter)
    }

    // Apply category filter
    if (categoryFilter !== 'todas') {
      filtered = filtered.filter((sub) => sub.categoria === categoryFilter)
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'nome':
          return a.nome.localeCompare(b.nome)
        case 'valor':
          return b.valor - a.valor
        case 'dataCobranca':
          return parseInt(a.dataCobranca) - parseInt(b.dataCobranca)
        default:
          return 0
      }
    })

    return sorted
  }, [subscriptions, statusFilter, categoryFilter, sortBy])

  const handleAddNew = () => {
    setSelectedSubscription(undefined)
    setIsFormOpen(true)
  }

  const handleEdit = (subscription: Assinatura) => {
    setSelectedSubscription(subscription)
    setIsFormOpen(true)
  }

  const handleDelete = (subscription: Assinatura) => {
    setDeleteDialogSubscription(subscription)
  }

  const handleSave = () => {
    loadSubscriptions()
  }

  const handleFormClose = () => {
    setIsFormOpen(false)
    setSelectedSubscription(undefined)
  }

  return (
    <div className="space-y-6">
      {/* Header and Filters */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Minhas Assinaturas</h1>
          <Button onClick={handleAddNew}>Adicionar Assinatura</Button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="status-filter">Filtrar por Status</Label>
            <Select
              value={statusFilter}
              onValueChange={(value) => setStatusFilter(value as Status | 'todas')}
            >
              <SelectTrigger id="status-filter">
                <SelectValue placeholder="Todos os status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas</SelectItem>
                <SelectItem value="ativa">Ativas</SelectItem>
                <SelectItem value="cancelada">Canceladas</SelectItem>
                <SelectItem value="arquivada">Arquivadas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category-filter">Filtrar por Categoria</Label>
            <Select
              value={categoryFilter}
              onValueChange={(value) =>
                setCategoryFilter(value as Categoria | 'todas')
              }
            >
              <SelectTrigger id="category-filter">
                <SelectValue placeholder="Todas as categorias" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas</SelectItem>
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
            <Label htmlFor="sort-by">Ordenar por</Label>
            <Select
              value={sortBy}
              onValueChange={(value) => setSortBy(value as SortOption)}
            >
              <SelectTrigger id="sort-by">
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nome">Nome</SelectItem>
                <SelectItem value="valor">Valor</SelectItem>
                <SelectItem value="dataCobranca">Data de Cobrança</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Subscriptions Grid */}
      {filteredAndSortedSubscriptions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-lg text-gray-600">Nenhuma assinatura encontrada</p>
          <p className="text-sm text-gray-500 mt-2">
            {statusFilter !== 'todas' || categoryFilter !== 'todas'
              ? 'Tente ajustar os filtros'
              : 'Comece adicionando sua primeira assinatura'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredAndSortedSubscriptions.map((subscription) => (
            <SubscriptionCard
              key={subscription.id}
              subscription={subscription}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Form Dialog */}
      <SubscriptionForm
        subscription={selectedSubscription}
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSave={handleSave}
      />

      {/* Delete Dialog */}
      <DeleteConfirmDialog
        subscription={deleteDialogSubscription}
        isOpen={deleteDialogSubscription !== undefined}
        onClose={() => setDeleteDialogSubscription(undefined)}
        onConfirm={() => {
          if (deleteDialogSubscription) {
            storage.deleteSubscription(deleteDialogSubscription.id)
            setDeleteDialogSubscription(undefined)
            loadSubscriptions()
          }
        }}
      />
    </div>
  )
}
