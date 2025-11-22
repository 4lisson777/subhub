import { useEffect } from 'react'
import { useSubscriptions } from './useSubscriptions'
import { checkAllRenewalNotifications } from '@/lib/notifications'

/**
 * Hook to automatically check for and send renewal notifications
 * This should be called at the app level to enable global notification checking
 */
export function useNotifications() {
  const { subscriptions } = useSubscriptions()

  useEffect(() => {
    // Check for pending notifications on app load and when subscriptions change
    if (subscriptions.length > 0) {
      checkAllRenewalNotifications(subscriptions)
    }
  }, [subscriptions])
}

