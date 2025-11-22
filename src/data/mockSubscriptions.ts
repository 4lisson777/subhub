import type { Assinatura } from '@/types/subscription'

export const mockSubscriptions: Assinatura[] = [
  {
    id: '1',
    nome: 'Netflix',
    valor: 55.90,
    moeda: 'BRL',
    dataCobranca: '2025-12-15',
    periodicidade: 'mensal',
    categoria: 'Streaming',
    metodoPagamento: 'Cartão de Crédito',
    compartilhamento: {
      totalPessoas: 4,
      valorIndividual: 13.98
    },
    lembretes: {
      ativo: true,
      antecedencia: 3
    },
    status: 'ativa',
    criadoEm: '2024-01-15T10:00:00.000Z',
    atualizadoEm: '2024-01-15T10:00:00.000Z'
  },
  {
    id: '2',
    nome: 'Spotify',
    valor: 21.90,
    moeda: 'BRL',
    dataCobranca: '2025-12-08',
    periodicidade: 'mensal',
    categoria: 'Música',
    metodoPagamento: 'Cartão de Crédito',
    lembretes: {
      ativo: true,
      antecedencia: 5
    },
    status: 'ativa',
    criadoEm: '2024-02-08T14:30:00.000Z',
    atualizadoEm: '2024-02-08T14:30:00.000Z'
  },
  {
    id: '3',
    nome: 'Adobe Creative Cloud',
    valor: 89.90,
    moeda: 'BRL',
    dataCobranca: '2025-12-20',
    periodicidade: 'mensal',
    categoria: 'Software',
    metodoPagamento: 'Cartão de Crédito',
    notasObservacoes: 'Plano Fotografia (Photoshop + Lightroom)',
    lembretes: {
      ativo: false,
      antecedencia: 0
    },
    status: 'ativa',
    criadoEm: '2024-03-20T09:15:00.000Z',
    atualizadoEm: '2024-03-20T09:15:00.000Z'
  },
  {
    id: '4',
    nome: 'Amazon Prime',
    valor: 178.80,
    moeda: 'BRL',
    dataCobranca: '2026-01-10',
    periodicidade: 'anual',
    categoria: 'E-commerce',
    metodoPagamento: 'Cartão de Crédito',
    notasObservacoes: 'Inclui frete grátis e Prime Video',
    lembretes: {
      ativo: true,
      antecedencia: 7
    },
    status: 'ativa',
    criadoEm: '2024-01-10T11:00:00.000Z',
    atualizadoEm: '2024-01-10T11:00:00.000Z'
  },
  {
    id: '5',
    nome: 'GitHub Copilot',
    valor: 59.00,
    moeda: 'BRL',
    dataCobranca: '2025-12-05',
    periodicidade: 'mensal',
    categoria: 'Desenvolvimento',
    metodoPagamento: 'Cartão de Crédito',
    lembretes: {
      ativo: true,
      antecedencia: 2
    },
    status: 'ativa',
    criadoEm: '2024-05-05T16:20:00.000Z',
    atualizadoEm: '2024-05-05T16:20:00.000Z'
  },
  {
    id: '6',
    nome: 'Xbox Game Pass',
    valor: 149.70,
    moeda: 'BRL',
    dataCobranca: '2026-03-15',
    periodicidade: 'trimestral',
    categoria: 'Streaming',
    metodoPagamento: 'Cartão de Débito',
    notasObservacoes: 'Plano Ultimate com EA Play',
    lembretes: {
      ativo: true,
      antecedencia: 5
    },
    status: 'ativa',
    criadoEm: '2024-06-15T13:45:00.000Z',
    atualizadoEm: '2024-06-15T13:45:00.000Z'
  },
  {
    id: '7',
    nome: 'Crunchyroll',
    valor: 119.40,
    moeda: 'BRL',
    dataCobranca: '2026-05-01',
    periodicidade: 'semestral',
    categoria: 'Streaming',
    metodoPagamento: 'Cartão de Crédito',
    compartilhamento: {
      totalPessoas: 2,
      valorIndividual: 59.70
    },
    lembretes: {
      ativo: true,
      antecedencia: 10
    },
    status: 'ativa',
    criadoEm: '2024-05-01T10:30:00.000Z',
    atualizadoEm: '2024-05-01T10:30:00.000Z'
  },
  {
    id: '8',
    nome: 'Strava Premium',
    valor: 179.90,
    moeda: 'BRL',
    dataCobranca: '2026-02-01',
    periodicidade: 'anual',
    categoria: 'Fitness',
    metodoPagamento: 'Cartão de Crédito',
    lembretes: {
      ativo: false,
      antecedencia: 0
    },
    status: 'ativa',
    criadoEm: '2024-02-01T08:00:00.000Z',
    atualizadoEm: '2024-02-01T08:00:00.000Z'
  },
  {
    id: '9',
    nome: 'YouTube Premium',
    valor: 27.90,
    moeda: 'BRL',
    dataCobranca: '2025-12-12',
    periodicidade: 'mensal',
    categoria: 'Streaming',
    metodoPagamento: 'Cartão de Crédito',
    compartilhamento: {
      totalPessoas: 5,
      valorIndividual: 5.58
    },
    lembretes: {
      ativo: true,
      antecedencia: 3
    },
    status: 'ativa',
    criadoEm: '2024-04-12T15:00:00.000Z',
    atualizadoEm: '2024-04-12T15:00:00.000Z'
  },
  {
    id: '10',
    nome: 'Microsoft 365',
    valor: 25.00,
    moeda: 'BRL',
    dataCobranca: '2024-11-20',
    periodicidade: 'mensal',
    categoria: 'Software',
    metodoPagamento: 'Cartão de Crédito',
    notasObservacoes: 'Cancelado - migrado para alternativa gratuita',
    lembretes: {
      ativo: false,
      antecedencia: 0
    },
    status: 'cancelada',
    criadoEm: '2024-01-20T12:00:00.000Z',
    atualizadoEm: '2024-11-20T12:00:00.000Z'
  }
]
