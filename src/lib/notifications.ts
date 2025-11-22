import type { Assinatura } from '@/types/subscription'
import { parseISO, differenceInDays } from 'date-fns'

/**
 * Check if browser supports notifications and request permission if needed
 * @returns Promise<boolean> - true if permission is granted
 */
export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) {
    console.warn('Browser does not support notifications')
    return false
  }

  if (Notification.permission === 'granted') {
    return true
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission()
    return permission === 'granted'
  }

  return false
}

/**
 * Check if notifications are supported by the browser
 */
export function isNotificationSupported(): boolean {
  return 'Notification' in window
}

/**
 * Get current notification permission status
 */
export function getNotificationPermission(): NotificationPermission {
  if (!isNotificationSupported()) {
    return 'denied'
  }
  return Notification.permission
}

/**
 * Send a browser notification
 * @param title - Notification title
 * @param options - Notification options
 */
export function sendNotification(title: string, options?: NotificationOptions): void {
  if (!isNotificationSupported()) {
    console.warn('Notifications not supported')
    return
  }

  if (Notification.permission === 'granted') {
    new Notification(title, options)
  } else {
    console.warn('Notification permission not granted')
  }
}

/**
 * Check if a subscription should trigger a notification
 * @param subscription - The subscription to check
 * @returns boolean - true if notification should be sent
 */
export function shouldNotify(subscription: Assinatura): boolean {
  if (subscription.status !== 'ativa' || !subscription.lembretes.ativo) {
    return false
  }

  try {
    const renewalDate = parseISO(subscription.dataCobranca)
    const now = new Date()
    const daysUntil = differenceInDays(renewalDate, now)

    // Notify if within reminder window (0 to antecedencia days)
    return daysUntil >= 0 && daysUntil <= subscription.lembretes.antecedencia
  } catch (error) {
    console.error('Error parsing date for subscription:', subscription.id, error)
    return false
  }
}

/**
 * Schedule and send a renewal notification for a subscription
 * @param subscription - The subscription to notify about
 */
export function scheduleRenewalNotification(subscription: Assinatura): void {
  if (!shouldNotify(subscription)) {
    return
  }

  try {
    const renewalDate = parseISO(subscription.dataCobranca)
    const now = new Date()
    const daysUntil = differenceInDays(renewalDate, now)

    const dayText = daysUntil === 0 ? 'hoje' : daysUntil === 1 ? 'amanhã' : `em ${daysUntil} dia(s)`
    
    sendNotification(
      `Renovação: ${subscription.nome}`,
      {
        body: `Sua assinatura será renovada ${dayText} por R$ ${subscription.valor.toFixed(2)}`,
        icon: subscription.logoUrl,
        tag: subscription.id,
        requireInteraction: false,
      }
    )
  } catch (error) {
    console.error('Error scheduling notification for subscription:', subscription.id, error)
  }
}

/**
 * Check all subscriptions and send notifications for upcoming renewals
 * @param subscriptions - Array of subscriptions to check
 */
export function checkAllRenewalNotifications(subscriptions: Assinatura[]): void {
  if (Notification.permission !== 'granted') {
    return
  }

  subscriptions
    .filter(sub => sub.status === 'ativa')
    .forEach(subscription => {
      scheduleRenewalNotification(subscription)
    })
}

