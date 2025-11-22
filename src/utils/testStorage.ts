import { storage } from '@/lib/storage'
import { mockSubscriptions } from '@/data/mockSubscriptions'

/**
 * Test utility to verify storage functionality
 * This can be called from browser console: import('./utils/testStorage').then(m => m.runStorageTests())
 */
export function runStorageTests(): void {
  console.log('🧪 Running storage tests...\n')

  // Test 1: Clear and verify empty
  console.log('Test 1: Clear storage')
  storage.clearAll()
  const empty = storage.getSubscriptions()
  console.log('✓ Empty array:', empty.length === 0)

  // Test 2: Load mock data
  console.log('\nTest 2: Load mock data')
  const loadError = storage.loadMockData(mockSubscriptions)
  console.log('✓ Mock data loaded:', loadError === null)
  const loaded = storage.getSubscriptions()
  console.log('✓ Count matches:', loaded.length === mockSubscriptions.length)

  // Test 3: Add subscription
  console.log('\nTest 3: Add subscription')
  const newSub = {
    ...mockSubscriptions[0],
    id: 'test-new',
    nome: 'Test Subscription'
  }
  const addError = storage.addSubscription(newSub)
  console.log('✓ Add successful:', addError === null)
  const afterAdd = storage.getSubscriptions()
  console.log('✓ Count increased:', afterAdd.length === loaded.length + 1)

  // Test 4: Update subscription
  console.log('\nTest 4: Update subscription')
  const updateError = storage.updateSubscription('test-new', { valor: 99.99 })
  console.log('✓ Update successful:', updateError === null)
  const updated = storage.getSubscriptions().find(s => s.id === 'test-new')
  console.log('✓ Value updated:', updated?.valor === 99.99)
  console.log('✓ Timestamp updated:', updated?.atualizadoEm !== newSub.atualizadoEm)

  // Test 5: Delete subscription
  console.log('\nTest 5: Delete subscription')
  const deleteError = storage.deleteSubscription('test-new')
  console.log('✓ Delete successful:', deleteError === null)
  const afterDelete = storage.getSubscriptions()
  console.log('✓ Count decreased:', afterDelete.length === loaded.length)

  // Test 6: Export data
  console.log('\nTest 6: Export data')
  const exported = storage.exportData()
  const parsed = JSON.parse(exported)
  console.log('✓ Export successful:', Array.isArray(parsed))
  console.log('✓ Export count matches:', parsed.length === afterDelete.length)

  // Test 7: Import data
  console.log('\nTest 7: Import data')
  storage.clearAll()
  const importResult = storage.importData(exported)
  console.log('✓ Import successful:', importResult.success)
  const afterImport = storage.getSubscriptions()
  console.log('✓ Import count matches:', afterImport.length === parsed.length)

  // Test 8: Invalid import
  console.log('\nTest 8: Invalid import data')
  const invalidResult = storage.importData('{"invalid": "data"}')
  console.log('✓ Invalid data rejected:', !invalidResult.success)
  console.log('✓ Error type correct:', invalidResult.error?.type === 'validation')

  // Test 9: Storage info
  console.log('\nTest 9: Storage info')
  const info = storage.getStorageInfo()
  console.log('✓ Storage info available:', info.used > 0)
  console.log(`  Used: ${(info.used / 1024).toFixed(2)} KB`)
  console.log(`  Percentage: ${info.percentage.toFixed(2)}%`)

  console.log('\n✅ All storage tests completed!')
}
