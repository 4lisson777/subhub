export type Periodicidade = 'mensal' | 'trimestral' | 'semestral' | 'anual'
export type Status = 'ativa' | 'cancelada' | 'arquivada'
export type Categoria = 'Streaming' | 'Música' | 'Software' | 'E-commerce' | 'Desenvolvimento' | 'Fitness' | 'Outro'

export interface Compartilhamento {
  totalPessoas: number
  valorIndividual: number
}

export interface Lembretes {
  ativo: boolean
  antecedencia: number // dias
}

export interface Assinatura {
  id: string
  nome: string
  valor: number
  moeda: string
  dataCobranca: string // ISO date string
  periodicidade: Periodicidade
  categoria: Categoria
  metodoPagamento?: string
  notasObservacoes?: string
  logoUrl?: string
  compartilhamento?: Compartilhamento
  lembretes: Lembretes
  status: Status
  criadoEm: string
  atualizadoEm: string
}
