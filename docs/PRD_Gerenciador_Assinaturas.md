# Product Requirements Document (PRD)
## Gerenciador de Assinaturas

> **NOTA IMPORTANTE - ESCOPO DO MVP:**  
> Este PRD descreve a visão completa do produto, porém **o MVP (Fase 1) será desenvolvido exclusivamente como uma aplicação web frontend-only**, utilizando dados mockados e armazenamento local (localStorage). Não haverá backend, autenticação de usuários, nem recursos de acessibilidade na versão inicial. As fases subsequentes incluirão backend, mobile apps e features avançadas.

---

## 1. Visão Geral do Produto

### 1.1 Resumo Executivo
O Gerenciador de Assinaturas é uma aplicação projetada para ajudar usuários a organizar, monitorar e controlar seus gastos com serviços de assinatura recorrentes. Com o crescimento exponencial de serviços por assinatura (streaming, software, academias, etc.), muitos usuários perdem o controle de quanto gastam mensalmente e quando devem renovar cada serviço.

### 1.2 Problema
- Usuários esquecem de cancelar assinaturas que não usam mais
- Falta de visibilidade sobre o gasto total mensal com assinaturas
- Dificuldade em rastrear datas de renovação e pagamento
- Complexidade ao gerenciar assinaturas compartilhadas com outras pessoas

### 1.3 Solução
Uma plataforma intuitiva que centraliza todas as informações de assinaturas do usuário, oferecendo lembretes automáticos, visualização de gastos e controle de compartilhamentos.

---

## 2. Objetivos do Produto

### 2.1 Decisão Estratégica: MVP Frontend-Only

**Vantagens da Abordagem:**
- ✅ **Time-to-Market Rápido:** Lançamento em 6-8 semanas vs 12+ com backend
- ✅ **Custo Zero de Infraestrutura:** Hospedagem gratuita (Vercel, Netlify, GitHub Pages)
- ✅ **Simplicidade Técnica:** Menor complexidade, foco total em UX
- ✅ **Validação Rápida:** Testar viabilidade do produto antes de investir em backend
- ✅ **Iteração Ágil:** Mudanças rápidas sem deploy de servidor
- ✅ **Privacidade Total:** Dados ficam apenas no dispositivo do usuário

**Trade-offs Conhecidos:**
- ⚠️ **Sem Sincronização:** Dados não sincronizam entre dispositivos
- ⚠️ **Notificações Limitadas:** Dependência do navegador estar aberto
- ⚠️ **Risco de Perda:** Dados podem ser perdidos se navegador for limpo
- ⚠️ **Escalabilidade Limitada:** Features avançadas requerem backend

**Estratégia de Migração:**
- Fase 2 introduzirá backend mantendo compatibilidade
- Feature de exportar/importar facilita migração de dados
- Código frontend será reutilizado na versão com backend

### 2.2 Objetivos de Negócio
- Reduzir gastos desnecessários dos usuários com assinaturas não utilizadas
- Aumentar a consciência financeira sobre despesas recorrentes
- Facilitar o compartilhamento econômico de assinaturas entre usuários

### 2.3 Objetivos do Usuário
- Nunca mais esquecer uma data de renovação importante
- Ter visibilidade completa dos gastos mensais com assinaturas
- Otimizar custos através do compartilhamento de assinaturas

### 2.4 Métricas de Sucesso (MVP)
- Taxa de adoção: 100+ usuários testando na primeira semana
- Engajamento: 70% dos usuários cadastram pelo menos 3 assinaturas
- Satisfação: Feedback positivo de 80%+ dos beta testers
- Retenção: 60%+ dos usuários retornam após 1 semana
- Feature adoption: 50%+ usam exportar/importar dados

---

## 3. Público-Alvo

### 3.1 Persona Primária: "Ana, a Consumidora Consciente"
- **Idade:** 28-35 anos
- **Ocupação:** Profissional urbana
- **Comportamento:** Assina múltiplos serviços de streaming, software e bem-estar
- **Dor:** Perde o controle de quantas assinaturas tem e quanto gasta
- **Objetivo:** Organizar suas finanças e economizar dinheiro

### 3.2 Persona Secundária: "Carlos, o Compartilhador"
- **Idade:** 22-28 anos
- **Ocupação:** Estudante/Jovem profissional
- **Comportamento:** Divide assinaturas com amigos e família
- **Dor:** Dificuldade em rastrear quem deve pagar o quê
- **Objetivo:** Maximizar o valor das assinaturas dividindo custos

---

## 4. Requisitos Funcionais

### 4.1 Feature: Cadastro e Gerenciamento de Assinaturas

#### 4.1.1 Adicionar Assinatura
- **Descrição:** Permitir que o usuário cadastre uma nova assinatura no sistema
- **Campos obrigatórios:**
  - Nome do serviço
  - Valor da assinatura
  - Data de cobrança
  - Periodicidade (mensal, trimestral, anual, etc.)
- **Campos opcionais:**
  - Categoria (streaming, software, fitness, etc.)
  - Método de pagamento
  - Notas/observações
  - Logo/ícone do serviço

#### 4.1.2 Editar Assinatura
- Permitir modificação de qualquer informação cadastrada
- Histórico de alterações (ex: mudanças de preço)

#### 4.1.3 Excluir Assinatura
- Opção de arquivar (manter histórico) ou deletar permanentemente
- Confirmação antes da exclusão

#### 4.1.4 Visualizar Assinaturas
- Lista de todas as assinaturas ativas
- Filtros por categoria, valor, data de renovação
- Ordenação personalizável

### 4.2 Feature: Sistema de Lembretes

#### 4.2.1 Notificações de Renovação
- **Descrição:** Alertar o usuário antes da data de cobrança de cada assinatura
- **Requisitos para MVP (Web Notifications API):**
  - Configuração de antecedência do lembrete (1 dia, 3 dias, 1 semana, etc.)
  - Notificações do navegador (requer permissão do usuário)
  - Opção de ativar/desativar lembretes por assinatura
  - Verificação de notificações ao abrir a aplicação
- **Limitações do MVP:**
  - Notificações só funcionam quando o navegador está aberto
  - Requer permissão do navegador
  - Sem notificações por email ou SMS (requer backend - Fase 2+)

#### 4.2.2 Lembretes de Avaliação
- Sugestão periódica (ao abrir a aplicação) para avaliar se o usuário ainda está usando a assinatura
- Baseado em tempo desde o cadastro

### 4.3 Feature: Controle de Gastos

#### 4.3.1 Dashboard Financeiro
- **Descrição:** Visualização consolidada dos gastos com assinaturas
- **Componentes:**
  - Gasto total mensal
  - Gasto total anual (projeção)
  - Gráfico de evolução de gastos ao longo do tempo
  - Breakdown por categoria
  - Comparação mês a mês

#### 4.3.2 Relatórios
- Relatório mensal de gastos
- Relatório anual com insights
- Exportação em PDF/CSV

#### 4.3.3 Orçamento
- Definição de meta de gastos mensais com assinaturas
- Alertas quando próximo ou acima da meta

### 4.4 Feature: Compartilhamento de Assinaturas

#### 4.4.1 Configurar Compartilhamento
- **Descrição:** Indicar com quantas pessoas o usuário divide cada assinatura
- **Requisitos:**
  - Número de pessoas compartilhando
  - Cálculo automático do custo individual
  - Indicação de quem paga a assinatura

#### 4.4.2 Gestão de Divisão de Custos
- Visualizar custo real por pessoa
- Histórico de quem pagou em cada período
- Opção de alternar quem paga (rodízio)

#### 4.4.3 Lembretes de Cobrança (opcional para MVP)
- Notificar participantes quando é hora de contribuir
- Registro de pagamentos recebidos/realizados

---

## 5. Requisitos Não-Funcionais

### 5.1 Usabilidade
- Interface intuitiva e limpa
- Onboarding simplificado (máximo 3 passos)
- Tempo de cadastro de assinatura < 30 segundos

### 5.2 Performance
- Carregamento da tela principal < 2 segundos
- Persistência de dados usando localStorage
- Interface responsiva e fluida

### 5.3 Segurança
- Armazenamento local seguro (localStorage) dos dados
- **Nota:** Para MVP, não haverá autenticação de usuários (dados locais apenas)
- **Nota:** Recursos avançados de segurança (criptografia, backup) serão implementados quando houver backend

### 5.4 Compatibilidade
- Aplicação web responsiva
- Suporte aos principais navegadores (Chrome, Firefox, Safari, Edge)
- Responsividade em diferentes tamanhos de tela (desktop, tablet, mobile)

### 5.5 Acessibilidade
- **Nota:** Recursos de acessibilidade serão implementados em fases posteriores ao MVP
- Previsto para Fase 2: Conformidade com WCAG 2.1 nível AA, suporte a leitores de tela, contraste adequado de cores

---

## 6. User Stories

### Epic 1: Gerenciamento Básico de Assinaturas

**US1.1** - Como usuário, quero adicionar uma nova assinatura com informações básicas (nome, valor, data), para começar a organizar minhas assinaturas.
- **Critérios de Aceitação:**
  - Formulário de cadastro com validação de campos
  - Confirmação visual após salvar
  - Assinatura aparece na lista principal

**US1.2** - Como usuário, quero visualizar todas as minhas assinaturas em uma lista, para ter uma visão geral do que estou pagando.
- **Critérios de Aceitação:**
  - Lista ordenada por data de renovação
  - Exibição de nome, valor e próxima data de cobrança
  - Indicador visual de status (ativa, próxima renovação, vencida)

**US1.3** - Como usuário, quero editar uma assinatura existente, para manter as informações atualizadas quando houver mudanças.
- **Critérios de Aceitação:**
  - Acesso fácil à edição (botão/ícone)
  - Todos os campos editáveis
  - Salvamento instantâneo com feedback

**US1.4** - Como usuário, quero excluir uma assinatura que cancelei, para manter minha lista organizada.
- **Critérios de Aceitação:**
  - Confirmação antes da exclusão
  - Opção de arquivar em vez de deletar
  - Remoção imediata da lista principal

**US1.5** - Como usuário, quero exportar meus dados em JSON, para ter um backup local e poder migrar para outro navegador.
- **Critérios de Aceitação:**
  - Botão "Exportar Dados" visível nas configurações
  - Download automático de arquivo JSON
  - Arquivo contém todas as assinaturas e configurações

**US1.6** - Como usuário, quero importar dados de um arquivo JSON, para restaurar minhas assinaturas após limpar o navegador ou mudar de dispositivo.
- **Critérios de Aceitação:**
  - Botão "Importar Dados" nas configurações
  - Upload e validação de arquivo JSON
  - Confirmação antes de sobrescrever dados existentes
  - Feedback de sucesso/erro

### Epic 2: Lembretes e Notificações

**US2.1** - Como usuário, quero receber um lembrete (notificação do navegador) antes da data de renovação de cada assinatura, para decidir se vou manter ou cancelar.
- **Critérios de Aceitação:**
  - Solicitação de permissão de notificações ao usuário
  - Notificação enviada na antecedência configurada (quando app estiver aberto ou navegador permitir)
  - Mensagem clara com nome da assinatura e valor
  - Clicar na notificação abre a aplicação
- **Limitação do MVP:** Notificações funcionam apenas quando o navegador está aberto ou com permissões avançadas

**US2.2** - Como usuário, quero configurar quando receber lembretes (1 dia, 3 dias, 1 semana antes), para adequar ao meu fluxo de decisão.
- **Critérios de Aceitação:**
  - Opções pré-definidas de antecedência
  - Configuração individual por assinatura
  - Opção de desativar lembretes específicos

### Epic 3: Controle Financeiro

**US3.1** - Como usuário, quero ver quanto estou gastando no total com assinaturas por mês, para ter consciência do meu gasto recorrente.
- **Critérios de Aceitação:**
  - Dashboard com valor total mensal destacado
  - Atualização automática ao adicionar/editar assinaturas
  - Conversão automática de assinaturas anuais para valor mensal

**US3.2** - Como usuário, quero visualizar meus gastos por categoria, para entender onde está concentrado meu gasto.
- **Critérios de Aceitação:**
  - Gráfico de pizza ou barras por categoria
  - Percentual de cada categoria sobre o total
  - Possibilidade de criar categorias personalizadas

**US3.3** - Como usuário, quero comparar meus gastos mês a mês, para identificar tendências de aumento ou redução.
- **Critérios de Aceitação:**
  - Gráfico de linha temporal
  - Indicador de variação percentual
  - Histórico de pelo menos 6 meses

### Epic 4: Compartilhamento

**US4.1** - Como usuário, quero indicar com quantas pessoas compartilho cada assinatura, para saber meu custo real individual.
- **Critérios de Aceitação:**
  - Campo numérico para número de pessoas
  - Cálculo automático do valor por pessoa
  - Exibição clara do custo individual

**US4.2** - Como usuário, quero ver meu gasto total considerando apenas minha parte nas assinaturas compartilhadas, para ter uma visão realista do meu gasto.
- **Critérios de Aceitação:**
  - Dois totais: valor integral e valor com divisão
  - Possibilidade de alternar entre visualizações
  - Indicação clara de assinaturas compartilhadas

---

## 7. Fluxos de Usuário

### 7.1 Fluxo: Primeiro Acesso (Onboarding) - MVP
1. Usuário acessa a aplicação web
2. Tela de boas-vindas explicando o valor do produto
3. Tutorial rápido (3-4 telas) mostrando funcionalidades principais
4. Opção de "Carregar Dados de Exemplo" ou "Começar do Zero"
5. Se escolher dados de exemplo: dashboard carregado com assinaturas mockadas
6. Se começar do zero: sugestão de adicionar primeira assinatura
7. Chegada ao dashboard principal

**Nota:** No MVP não há cadastro/login - os dados são salvos localmente no navegador

### 7.2 Fluxo: Adicionar Assinatura
1. Usuário clica no botão "+" ou "Adicionar Assinatura"
2. Formulário de cadastro aparece
3. Usuário preenche campos obrigatórios (nome, valor, data)
4. Opcionalmente preenche informações adicionais
5. Clica em "Salvar"
6. Confirmação visual e retorno à lista de assinaturas

### 7.3 Fluxo: Receber e Interagir com Lembrete
1. Sistema identifica que faltam X dias para renovação
2. Notificação é enviada ao usuário
3. Usuário clica na notificação
4. App abre diretamente na tela da assinatura
5. Usuário pode: visualizar detalhes, editar, marcar como renovada ou excluir

### 7.4 Fluxo: Configurar Compartilhamento
1. Usuário acessa uma assinatura específica
2. Clica em "Compartilhar" ou edita a assinatura
3. Informa número de pessoas compartilhando
4. Sistema recalcula e exibe custo individual
5. Usuário confirma e salva
6. Dashboard atualiza com valores recalculados

---

## 8. Wireframes e Design (Referências)

### 8.1 Telas Principais (Web Interface)
- **Dashboard:** Visão geral com gasto total, próximas renovações e gráficos
  - Layout responsivo (desktop, tablet, mobile)
  - Cards destacando métricas principais
- **Lista de Assinaturas:** Grid ou lista com todas as assinaturas
  - Filtros e ordenação
  - Cards visuais com logos/ícones
- **Detalhes da Assinatura:** Modal ou página com informações completas e opções de ação
- **Adicionar/Editar:** Formulário em modal ou página dedicada
- **Relatórios:** Página com gráficos e análises detalhadas
- **Configurações:** Preferências de notificação e dados

### 8.2 Elementos de Design
- **Paleta de cores:** Tons de azul/verde para confiança e economia
- **Tipografia:** Fonte clara e legível (ex: Inter, Roboto, Poppins)
- **Ícones:** Conjunto consistente para categorias e ações (ex: Lucide, Heroicons)
- **Cards:** Componente principal para exibir assinaturas com hover states
- **Responsividade:** Design mobile-first que escala para desktop

### 8.3 Referências de UI/UX
- Dashboard minimalista e clean
- Uso de cores para indicar status (verde: ok, amarelo: próximo vencimento, vermelho: vencido)
- Micro-interações para feedback (animações sutis)
- Empty states informativos

### 8.4 Considerações de UX para Frontend-Only

**Transparência com o Usuário:**
- Avisos claros sobre armazenamento local ao invés de nuvem
- Mensagens educativas sobre backup de dados
- Tooltip explicando limitações das notificações web

**Prevenção de Perda de Dados:**
- Banner destacado sugerindo exportar dados regularmente
- Confirmações antes de ações destrutivas
- Auto-save constante no localStorage

**Onboarding Efetivo:**
- Explicar claramente que dados ficam no navegador
- Demonstrar feature de exportar/importar logo no início
- Opção de carregar dados de exemplo para exploração

**Feedback Visual:**
- Indicador de "Dados salvos localmente" sempre visível
- Animações de salvamento automático
- Alertas de suporte do navegador para notificações

---

## 9. Considerações Técnicas

### 9.1 Stack Tecnológico (Frontend Only - MVP)
- **Frontend Framework:** React ou Vue.js
- **Armazenamento:** localStorage para persistência de dados
- **Notificações:** Web Notifications API (notificações do navegador)
- **Dados Mockados:** JSON estático para dados de exemplo/demonstração
- **Hospedagem:** Vercel, Netlify ou GitHub Pages (hospedagem estática)
- **Estilização:** Tailwind CSS, Material-UI ou styled-components
- **State Management:** Context API, Redux ou Zustand

**Nota:** Backend será desenvolvido em fases futuras quando necessário para:
- Sincronização entre dispositivos
- Sistema de autenticação robusto
- Backup em nuvem
- Integrações com serviços externos

### 9.2 Integrações Futuras (Pós-MVP)
**Nota:** Estas integrações requerem backend e serão implementadas em fases posteriores:
- APIs de bancos para importação automática de assinaturas (Fase 3)
- Calendário (Google Calendar, Apple Calendar) para sincronizar datas (Fase 2)
- Plataformas de pagamento para rastrear cobranças automaticamente (Fase 3)
- Serviços de email para notificações (Fase 2)

### 9.3 Estrutura de Dados

#### Modelo: Assinatura
```
{
  id: string,
  userId: string,
  nome: string,
  valor: number,
  moeda: string,
  dataCobranca: date,
  periodicidade: enum (mensal, trimestral, semestral, anual),
  categoria: string,
  metodoPagamento: string,
  notasObservacoes: string,
  logoUrl: string,
  compartilhamento: {
    totalPessoas: number,
    valorIndividual: number
  },
  lembretes: {
    ativo: boolean,
    antecedencia: number,
    canais: array
  },
  status: enum (ativa, cancelada, arquivada),
  criadoEm: timestamp,
  atualizadoEm: timestamp
}
```

### 9.4 Dados Mockados para MVP

Para facilitar a demonstração e testes iniciais, o MVP incluirá dados mockados de exemplo que podem ser carregados opcionalmente pelo usuário:

**Assinaturas de Exemplo:**
```json
[
  {
    "id": "1",
    "nome": "Netflix",
    "valor": 55.90,
    "moeda": "BRL",
    "dataCobranca": "2025-12-15",
    "periodicidade": "mensal",
    "categoria": "Streaming",
    "compartilhamento": {
      "totalPessoas": 4,
      "valorIndividual": 13.98
    }
  },
  {
    "id": "2",
    "nome": "Spotify",
    "valor": 21.90,
    "moeda": "BRL",
    "dataCobranca": "2025-12-01",
    "periodicidade": "mensal",
    "categoria": "Música"
  },
  {
    "id": "3",
    "nome": "Adobe Creative Cloud",
    "valor": 239.00,
    "moeda": "BRL",
    "dataCobranca": "2025-12-20",
    "periodicidade": "mensal",
    "categoria": "Software"
  },
  {
    "id": "4",
    "nome": "Amazon Prime",
    "valor": 14.90,
    "moeda": "BRL",
    "dataCobranca": "2025-12-10",
    "periodicidade": "mensal",
    "categoria": "E-commerce"
  },
  {
    "id": "5",
    "nome": "GitHub Pro",
    "valor": 29.00,
    "moeda": "USD",
    "dataCobranca": "2025-12-25",
    "periodicidade": "mensal",
    "categoria": "Desenvolvimento"
  }
]
```

**Funcionalidades com Dados Mockados:**
- Opção "Carregar Dados de Exemplo" no primeiro acesso
- Permite ao usuário testar todas as features sem precisar cadastrar manualmente
- Dados podem ser editados ou deletados normalmente
- Facilita demonstrações e apresentações do produto

### 9.5 Persistência de Dados (localStorage)

**Armazenamento Local:**
- Todos os dados do usuário são salvos no localStorage do navegador
- Persistência automática a cada alteração
- Capacidade: ~5-10MB (suficiente para centenas de assinaturas)

**Limitações Importantes:**
- Dados ficam vinculados ao navegador específico
- Limpar dados do navegador apaga as assinaturas
- Não há sincronização entre dispositivos ou navegadores diferentes
- Sem backup automático em nuvem

**Solução de Contingência - Exportar/Importar:**
Para mitigar as limitações do localStorage, o MVP deve incluir:
- **Exportar Dados:** Botão para baixar JSON com todas as assinaturas
- **Importar Dados:** Upload de arquivo JSON para restaurar assinaturas
- **Backup Manual:** Usuário pode salvar seus dados localmente
- **Migração:** Facilita mudança de navegador ou dispositivo

**Exemplo de Implementação:**
```javascript
// Exportar
function exportarDados() {
  const dados = localStorage.getItem('assinaturas');
  const blob = new Blob([dados], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  // Criar link de download
}

// Importar
function importarDados(arquivo) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const dados = JSON.parse(e.target.result);
    localStorage.setItem('assinaturas', JSON.stringify(dados));
  };
  reader.readAsText(arquivo);
}
```

---

## 10. Roadmap e Fases de Desenvolvimento

### Fase 1: MVP (Minimum Viable Product) - 6-8 semanas
**Objetivo:** Lançar versão web funcional com features essenciais

**Features incluídas:**
- Interface web responsiva (sem necessidade de login - dados locais)
- CRUD completo de assinaturas (adicionar, visualizar, editar, excluir)
- Dashboard com gasto total mensal
- Sistema básico de lembretes (Web Notifications API)
- Configuração de compartilhamento simples
- Dados mockados de exemplo para demonstração
- Persistência usando localStorage
- Gráficos básicos de gastos

**Limitações do MVP:**
- Dados armazenados apenas localmente (sem sincronização)
- Sem autenticação de usuários
- Sem recursos de acessibilidade (WCAG)
- Notificações limitadas às capacidades do navegador
- Apenas plataforma web (sem apps mobile)

**Critério de sucesso:** 100 usuários testando e fornecendo feedback positivo

### Fase 2: Backend e Aprimoramento - 8-10 semanas
**Objetivo:** Adicionar backend, melhorar experiência e expandir features

**Features incluídas:**
- **Implementação de backend** (Node.js ou Python)
- Sistema de autenticação e cadastro de usuários
- Banco de dados para sincronização
- Gráficos e relatórios detalhados
- Categorização avançada
- Múltiplos métodos de notificação (email)
- Configuração de orçamento
- Exportação de relatórios
- **Recursos de acessibilidade** (WCAG 2.1 AA)
- Backup em nuvem

**Critério de sucesso:** 1.000 usuários ativos, NPS > 40

### Fase 3: Mobile e Expansão - 10-14 semanas
**Objetivo:** Lançar apps mobile e features avançadas

**Features incluídas:**
- **Aplicativos mobile nativos** (iOS e Android)
- Sincronização entre dispositivos (web e mobile)
- Integração com bancos para importação automática
- Compartilhamento colaborativo (convidar pessoas)
- Histórico de pagamentos e rastreamento
- Recomendações de economia baseadas em IA
- Modo família/grupo
- Notificações push mobile
- Marketplace de descontos em assinaturas

**Critério de sucesso:** 10.000 usuários ativos, NPS > 50

### Fase 4: Monetização e Escala - Contínuo
**Objetivo:** Modelo de receita sustentável

**Estratégias:**
- Versão gratuita (até 5 assinaturas)
- Plano premium (assinaturas ilimitadas + features avançadas)
- Programa de afiliados com serviços parceiros
- API para desenvolvedores

---

## 11. Riscos e Mitigações

### 11.1 Riscos Técnicos
| Risco | Impacto | Probabilidade | Mitigação |
|-------|---------|---------------|-----------|
| Perda de dados ao limpar navegador | Alto | Médio | Feature de exportar/importar, avisos claros ao usuário |
| Notificações web não funcionam em todos browsers | Médio | Alto | Fallback para alertas na aplicação, documentar limitações |
| Limite de localStorage excedido | Baixo | Baixo | Implementar limpeza de dados antigos, alertar usuário |
| Incompatibilidade entre navegadores | Médio | Médio | Testes cross-browser, uso de polyfills |
| Usuário acessa de navegador diferente | Médio | Alto | Feature de exportar/importar, orientação clara |

### 11.2 Riscos de Negócio
| Risco | Impacto | Probabilidade | Mitigação |
|-------|---------|---------------|-----------|
| Baixa adoção inicial | Alto | Médio | Marketing direcionado, programa de indicação |
| Concorrência | Médio | Alto | Diferenciação por UX, features únicas |
| Dificuldade em monetizar | Alto | Médio | Múltiplas estratégias de receita |

---

## 12. Critérios de Sucesso e KPIs

### 12.1 Métricas de Produto
- **Adoção:** Número de novos usuários por semana/mês
- **Engajamento:** DAU/MAU (Daily/Monthly Active Users)
- **Retenção:** % de usuários ativos após 1, 7, 30 dias
- **Assinaturas cadastradas:** Média por usuário
- **Feature adoption:** % de usuários usando cada feature

### 12.2 Métricas de Valor para o Usuário
- **Economia gerada:** Valor médio economizado por usuário
- **Tempo economizado:** Redução de esquecimentos/multas
- **Satisfação:** NPS, avaliações nas lojas de apps
- **Assinaturas canceladas:** Taxa de cancelamentos após usar o app

### 12.3 Métricas de Negócio (pós-monetização)
- **MRR:** Monthly Recurring Revenue
- **CAC:** Customer Acquisition Cost
- **LTV:** Lifetime Value
- **Churn rate:** Taxa de cancelamento de assinantes premium

---

## 13. Próximos Passos

### Fase MVP (Frontend-Only Web)

1. **Validação de Conceito (Semana 1-2)**
   - Realizar entrevistas com 15-20 usuários potenciais
   - Validar problema e solução proposta
   - Confirmar features prioritárias

2. **Design e Prototipagem (Semana 2-3)**
   - Criar wireframes de baixa fidelidade
   - Desenvolver protótipo interativo no Figma
   - Teste de usabilidade com 5-10 usuários

3. **Setup Técnico (Semana 3-4)**
   - Escolher stack (React/Vue + Tailwind/Material-UI)
   - Configurar projeto e hospedagem (Vercel/Netlify)
   - Definir estrutura de dados e localStorage
   - Preparar dados mockados

4. **Desenvolvimento MVP (Semana 4-7)**
   - Sprint 1: CRUD de assinaturas + localStorage
   - Sprint 2: Dashboard e cálculos financeiros
   - Sprint 3: Sistema de notificações web
   - Sprint 4: Compartilhamento e exportar/importar

5. **Testes e Ajustes (Semana 7-8)**
   - Testes em diferentes navegadores
   - Testes de responsividade
   - Correção de bugs
   - Ajustes de UX baseados em feedback

6. **Soft Launch (Semana 8)**
   - Lançamento para grupo fechado de 30-50 beta testers
   - Coleta intensiva de feedback
   - Monitoramento de uso e erros

7. **Lançamento Público (Semana 9-10)**
   - Release público da versão 1.0
   - Campanha de divulgação
   - Suporte ativo aos primeiros usuários
   - Iteração rápida baseada em feedback

8. **Planejamento Fase 2 (Semana 10+)**
   - Análise de métricas do MVP
   - Decisão sobre implementação de backend
   - Priorização de features para próxima fase

---

## 14. Apêndices

### 14.1 Glossário
- **Assinatura recorrente:** Serviço cobrado periodicamente (mensal, anual, etc.)
- **Dashboard:** Painel principal com visão geral de informações
- **Onboarding:** Processo de introdução para novos usuários
- **CRUD:** Create, Read, Update, Delete (operações básicas de dados)
- **MVP:** Minimum Viable Product (produto mínimo viável)

### 14.2 Referências e Inspirações
- Mint (controle financeiro)
- Truebill (gerenciador de assinaturas)
- Bobby (rastreador de assinaturas)
- YNAB (orçamento pessoal)

### 14.3 Contatos do Projeto
- **Product Owner:** [A definir]
- **Tech Lead:** [A definir]
- **Design Lead:** [A definir]

---

**Versão do Documento:** 1.1 (MVP Frontend-Only)  
**Data de Criação:** 21 de Novembro de 2025  
**Última Atualização:** 21 de Novembro de 2025  
**Status:** Aprovado para Desenvolvimento  
**Escopo:** MVP Web Frontend-Only com dados mockados e localStorage
