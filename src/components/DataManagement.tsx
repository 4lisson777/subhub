import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { storage } from '@/lib/storage'
import { Download, Upload } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export function DataManagement() {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [pendingFile, setPendingFile] = useState<File | null>(null)

  const handleExport = () => {
    try {
      const data = storage.exportData()
      const blob = new Blob([data], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `subscriptions-backup-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      alert('Erro ao exportar dados. Tente novamente.')
      console.error('Export error:', error)
    }
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setPendingFile(file)
    setShowConfirmDialog(true)
    // Reset input so the same file can be selected again
    event.target.value = ''
  }

  const handleImportConfirm = () => {
    if (!pendingFile) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const jsonData = e.target?.result as string
        const result = storage.importData(jsonData)

        if (result.success) {
          alert('Dados importados com sucesso!')
          window.location.reload()
        } else {
          const errorMsg = result.error?.message || 'Erro ao importar dados'
          alert(`Erro ao importar dados: ${errorMsg}`)
        }
      } catch (error) {
        alert('Erro ao ler arquivo. Verifique se o arquivo é um JSON válido.')
        console.error('Import error:', error)
      } finally {
        setShowConfirmDialog(false)
        setPendingFile(null)
      }
    }

    reader.onerror = () => {
      alert('Erro ao ler arquivo.')
      setShowConfirmDialog(false)
      setPendingFile(null)
    }

    reader.readAsText(pendingFile)
  }

  const handleImportCancel = () => {
    setShowConfirmDialog(false)
    setPendingFile(null)
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Gerenciar Dados</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Export Section */}
          <div className="space-y-2">
            <h3 className="font-medium">Exportar Dados</h3>
            <p className="text-sm text-gray-600">
              Exporte seus dados regularmente para criar backups. Seus dados
              ficam salvos apenas neste navegador.
            </p>
            <Button onClick={handleExport} className="w-full">
              <Download className="mr-2 h-4 w-4" />
              Exportar Dados (JSON)
            </Button>
          </div>

          {/* Import Section */}
          <div className="space-y-2">
            <h3 className="font-medium">Importar Dados</h3>
            <p className="text-sm text-gray-600">
              Importe dados de um backup anterior. Isso substituirá todos os
              dados atuais.
            </p>
            <label htmlFor="import-file">
              <Button variant="outline" className="w-full" asChild>
                <span className="cursor-pointer">
                  <Upload className="mr-2 h-4 w-4" />
                  Importar Dados (JSON)
                </span>
              </Button>
            </label>
            <input
              id="import-file"
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={handleFileSelect}
            />
          </div>

          {/* Warning */}
          <div className="rounded-md bg-yellow-50 p-3 border border-yellow-200">
            <p className="text-xs text-yellow-800">
              <strong>Importante:</strong> Os dados são armazenados apenas no
              navegador. Limpar o cache do navegador apagará todas as suas
              assinaturas. Faça backups regulares!
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Importação</DialogTitle>
            <DialogDescription>
              Esta ação substituirá todos os seus dados atuais pelos dados do
              arquivo. Deseja continuar?
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={handleImportCancel}>
              Cancelar
            </Button>
            <Button onClick={handleImportConfirm}>Confirmar Importação</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
