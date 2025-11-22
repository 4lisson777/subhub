import { useState, useEffect, useCallback } from 'react'
import type { Assinatura } from '@/types/subscription'
import { storage } from '@/lib/storage'

interface UseSubscriptionsReturn {
  subscriptions: Assinatura[]
  loading: boolean
  error: string | null
  refresh: () => void
  addSubscription: (subscription: Assinatura) => boolean
  updateSubscription: (id: string, updates: Partial<Assinatura>) => boolean
  deleteSubscription: (id: string) => boolean
  clearError: () => void
}

export function useSubscriptions(): UseSubscriptionsReturn {
  const [subscriptions, setSubscriptions] = useState<Assinatura[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(() => {
    try {
      setLoading(true)
      setError(null)
      const data = storage.getSubscriptions()
      setSubscriptions(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load subscriptions')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const addSubscription = useCallback((subscription: Assinatura): boolean => {
    const saveError = storage.addSubscription(subscription)
    if (saveError) {
      setError(saveError.message)
      return false
    }
    refresh()
    return true
  }, [refresh])

  const updateSubscription = useCallback((id: string, updates: Partial<Assinatura>): boolean => {
    const saveError = storage.updateSubscription(id, updates)
    if (saveError) {
      setError(saveError.message)
      return false
    }
    refresh()
    return true
  }, [refresh])

  const deleteSubscription = useCallback((id: string): boolean => {
    const saveError = storage.deleteSubscription(id)
    if (saveError) {
      setError(saveError.message)
      return false
    }
    refresh()
    return true
  }, [refresh])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    subscriptions,
    loading,
    error,
    refresh,
    addSubscription,
    updateSubscription,
    deleteSubscription,
    clearError
  }
}
