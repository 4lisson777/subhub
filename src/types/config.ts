export interface AppConfig {
  currency: CurrencyConfig
  notifications: NotificationConfig
  theme: ThemeConfig
  onboarding: OnboardingState
}

export interface CurrencyConfig {
  default: string // ISO currency code (e.g., 'BRL', 'USD')
  locale: string // BCP 47 language tag (e.g., 'pt-BR', 'en-US')
}

export interface NotificationConfig {
  enabled: boolean
  emailNotifications: boolean
  pushNotifications: boolean
  defaultReminderDays: number
}

export interface ThemeConfig {
  mode: 'light' | 'dark' | 'system'
}

export interface OnboardingState {
  completed: boolean
  currentStep: number
  skipped: boolean
}

export interface UserPreferences {
  defaultView: 'list' | 'grid' | 'calendar'
  sortBy: 'nome' | 'valor' | 'dataCobranca' | 'categoria'
  sortOrder: 'asc' | 'desc'
  showCancelledSubscriptions: boolean
  showArchivedSubscriptions: boolean
}

export const defaultConfig: AppConfig = {
  currency: {
    default: 'BRL',
    locale: 'pt-BR'
  },
  notifications: {
    enabled: true,
    emailNotifications: false,
    pushNotifications: true,
    defaultReminderDays: 3
  },
  theme: {
    mode: 'system'
  },
  onboarding: {
    completed: false,
    currentStep: 0,
    skipped: false
  }
}

export const defaultUserPreferences: UserPreferences = {
  defaultView: 'list',
  sortBy: 'dataCobranca',
  sortOrder: 'asc',
  showCancelledSubscriptions: false,
  showArchivedSubscriptions: false
}
