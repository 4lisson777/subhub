import { useState } from 'react'
import { Onboarding } from '@/components/Onboarding'
import { Dashboard } from '@/components/Dashboard'
import { SubscriptionList } from '@/components/SubscriptionList'
import { DataManagement } from '@/components/DataManagement'
import { LocalStorageWarning } from '@/components/LocalStorageWarning'
import { NotificationPermissionBanner } from '@/components/NotificationPermissionBanner'
import { NotificationInfo } from '@/components/NotificationInfo'
import { useOnboarding } from '@/hooks/useOnboarding'
import { useNotifications } from '@/hooks/useNotifications'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

function App() {
  const { showOnboarding, completeOnboarding } = useOnboarding()
  const [activeTab, setActiveTab] = useState('dashboard')
  
  // Enable global notification checking
  useNotifications()

  if (showOnboarding) {
    return <Onboarding onComplete={completeOnboarding} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <LocalStorageWarning />

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="subscriptions">Assinaturas</TabsTrigger>
            <TabsTrigger value="settings">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard />
          </TabsContent>

          <TabsContent value="subscriptions">
            <SubscriptionList />
          </TabsContent>

          <TabsContent value="settings">
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold">Configurações</h1>
                <p className="text-gray-600 mt-2">
                  Gerencie seus dados e preferências
                </p>
              </div>
              <NotificationPermissionBanner />
              <NotificationInfo />
              <DataManagement />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default App
