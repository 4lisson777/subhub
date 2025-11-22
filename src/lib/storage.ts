import type { Assinatura } from '@/types/subscription'

const STORAGE_KEY = 'subscription_manager_data'
const SCHEMA_VERSION = 1
const VERSION_KEY = 'subscription_manager_version'

interface StorageError {
  type: 'quota' | 'parse' | 'validation' | 'unknown'
  message: string
}

export class StorageService {
  private handleError(error: unknown, type: StorageError['type'] = 'unknown'): StorageError {
    const message = error instanceof Error ? error.message : 'Unknown error occurred'
    console.error(`Storage error (${type}):`, message)
    return { type, message }
  }

  private validateSubscription(data: unknown): data is Assinatura {
    if (!data || typeof data !== 'object') return false
    const sub = data as Record<string, unknown>

    return (
      typeof sub.id === 'string' &&
      typeof sub.nome === 'string' &&
      typeof sub.valor === 'number' &&
      typeof sub.moeda === 'string' &&
      typeof sub.dataCobranca === 'string' &&
      typeof sub.periodicidade === 'string' &&
      typeof sub.categoria === 'string' &&
      typeof sub.status === 'string' &&
      typeof sub.criadoEm === 'string' &&
      typeof sub.atualizadoEm === 'string'
    )
  }

  getSubscriptions(): Assinatura[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (!data) return []

      const parsed = JSON.parse(data)
      if (!Array.isArray(parsed)) {
        console.warn('Stored data is not an array, returning empty array')
        return []
      }

      return parsed.filter(item => this.validateSubscription(item))
    } catch (error) {
      this.handleError(error, 'parse')
      return []
    }
  }

  saveSubscriptions(subscriptions: Assinatura[]): StorageError | null {
    try {
      const jsonData = JSON.stringify(subscriptions)
      localStorage.setItem(STORAGE_KEY, jsonData)
      localStorage.setItem(VERSION_KEY, String(SCHEMA_VERSION))
      return null
    } catch (error) {
      if (error instanceof Error && error.name === 'QuotaExceededError') {
        return this.handleError(error, 'quota')
      }
      return this.handleError(error, 'unknown')
    }
  }

  addSubscription(subscription: Assinatura): StorageError | null {
    const subscriptions = this.getSubscriptions()
    subscriptions.push(subscription)
    return this.saveSubscriptions(subscriptions)
  }

  updateSubscription(id: string, updates: Partial<Assinatura>): StorageError | null {
    const subscriptions = this.getSubscriptions()
    const index = subscriptions.findIndex(s => s.id === id)

    if (index === -1) {
      return {
        type: 'validation',
        message: `Subscription with id "${id}" not found`
      }
    }

    subscriptions[index] = {
      ...subscriptions[index],
      ...updates,
      atualizadoEm: new Date().toISOString()
    }

    return this.saveSubscriptions(subscriptions)
  }

  deleteSubscription(id: string): StorageError | null {
    const subscriptions = this.getSubscriptions().filter(s => s.id !== id)
    return this.saveSubscriptions(subscriptions)
  }

  exportData(): string {
    return localStorage.getItem(STORAGE_KEY) || '[]'
  }

  importData(jsonData: string): { success: boolean; error?: StorageError } {
    try {
      const data = JSON.parse(jsonData)

      if (!Array.isArray(data)) {
        return {
          success: false,
          error: {
            type: 'validation',
            message: 'Import data must be an array'
          }
        }
      }

      const validSubscriptions = data.filter(item => {
        const isValid = this.validateSubscription(item)
        if (!isValid) {
          console.warn('Skipping invalid subscription:', item)
        }
        return isValid
      })

      if (validSubscriptions.length === 0) {
        return {
          success: false,
          error: {
            type: 'validation',
            message: 'No valid subscriptions found in import data'
          }
        }
      }

      const saveError = this.saveSubscriptions(validSubscriptions)
      if (saveError) {
        return { success: false, error: saveError }
      }

      return { success: true }
    } catch (error) {
      return {
        success: false,
        error: this.handleError(error, 'parse')
      }
    }
  }

  loadMockData(mockData: Assinatura[]): StorageError | null {
    return this.saveSubscriptions(mockData)
  }

  clearAll(): void {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(VERSION_KEY)
  }

  getStorageInfo(): { used: number; available: number; percentage: number } {
    try {
      // Estimate localStorage usage
      let used = 0
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key) {
          used += key.length + (localStorage.getItem(key)?.length || 0)
        }
      }

      // Most browsers support 5-10MB, we'll use 5MB as conservative estimate
      const available = 5 * 1024 * 1024 // 5MB in bytes
      const percentage = (used / available) * 100

      return { used, available, percentage }
    } catch {
      return { used: 0, available: 0, percentage: 0 }
    }
  }

  migrateData(): void {
    try {
      const currentVersion = parseInt(localStorage.getItem(VERSION_KEY) || '0')

      if (currentVersion < SCHEMA_VERSION) {
        // Future migration logic goes here
        console.log(`Migrating from version ${currentVersion} to ${SCHEMA_VERSION}`)
        localStorage.setItem(VERSION_KEY, String(SCHEMA_VERSION))
      }
    } catch (error) {
      console.error('Migration failed:', error)
    }
  }
}

export const storage = new StorageService()
