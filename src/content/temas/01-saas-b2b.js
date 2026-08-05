export default {
  id: 'saas-b2b',
  ordem: 1,
  titulo: 'Growth para SaaS B2B',
  categoria: 'Por modelo de negócio',
  resumo:
    'O que muda quando o cliente é uma empresa, o ciclo é longo e a receita é recorrente.',
  duracao: 12,
  modelos: ['saas'],
  tags: ['saas', 'b2b', 'recorrência', 'nrr'],
  blocos: [
    {
      t: 'p',
      texto:
        'SaaS B2B tem três características que mudam completamente a estratégia de growth: a receita é recorrente (o cliente decide ficar todo mês), a decisão de compra envolve várias pessoas e o valor de um cliente só se revela depois de meses.',
    },
    { t: 'h2', texto: 'A métrica que decide tudo: retenção líquida' },
    {
      t: 'p',
      texto:
        'Em SaaS, a diferença entre uma empresa medíocre e uma excelente raramente está na aquisição. Está no NRR — a retenção líquida de receita. Uma empresa com NRR de 120% dobra de tamanho a cada quatro anos **sem vender para nenhum cliente novo**. Uma com NRR de 85% precisa correr só para ficar parada.',
    },
    {
      t: 'formula',
      nome: 'Retenção líquida de receita',
      corpo: 'NRR = (MRR inicial + expansão − contração − churn) ÷ MRR inicial',
      nota: 'Sempre sobre a mesma coorte de clientes. Vendas novas não entram nesta conta.',
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A pergunta que orienta o roadmap',
      texto:
        'O que faria um cliente atual pagar mais no ano que vem sem que a gente precise vender nada? A resposta define o caminho de expansão: mais assentos, mais volume, mais módulos, mais valor entregue.',
    },
    { t: 'h2', texto: 'Autosserviço, assistido ou vendas — escolha por ticket' },
    {
      t: 'tabela',
      colunas: ['Ticket anual', 'Modelo de venda', 'Foco de growth'],
      linhas: [
        [
          'Até ~R$ 2 mil',
          'Autosserviço puro (PLG)',
          'Produto como canal: onboarding, ativação e loops dentro do produto',
        ],
        [
          'R$ 2 mil a R$ 30 mil',
          'Autosserviço com apoio humano',
          'Qualificação por uso do produto (PQL) e time pequeno de vendas reativo',
        ],
        [
          'R$ 30 mil a R$ 200 mil',
          'Vendas internas',
          'Geração de demanda, conteúdo de autoridade e ciclo de nutrição',
        ],
        [
          'Acima de R$ 200 mil',
          'Vendas de campo / enterprise',
          'ABM, relacionamento, prova de conceito e expansão dentro da conta',
        ],
      ],
      nota:
        'Faixas indicativas para orientar a decisão — ajuste à sua realidade de margem e mercado.',
    },
    {
      t: 'p',
      texto:
        'O erro mais caro nessa escolha é montar operação de vendas para ticket baixo. Se o CAC com vendedor é de R$ 4.000 e o contrato anual é de R$ 1.800, nenhum aperto de eficiência salva a conta.',
    },
    { t: 'h2', texto: 'PQL: qualificar pelo uso, não pelo formulário' },
    {
      t: 'p',
      texto:
        'Em SaaS com camada gratuita, o sinal mais forte de intenção de compra não é "baixou o e-book" — é o comportamento dentro do produto. Um PQL (Product Qualified Lead) é uma conta que atingiu um uso que indica valor percebido.',
    },
    {
      t: 'exemplo',
      rotulo: 'Definições típicas de PQL',
      itens: [
        'Convidou 3 ou mais colegas para a conta',
        'Atingiu 80% do limite do plano gratuito',
        'Usou a funcionalidade central em 5 dias distintos no mês',
        'Integrou o produto a uma ferramenta que já usa (sinal forte de intenção de permanência)',
        'Mais de um usuário do mesmo domínio corporativo se cadastrou de forma independente',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Alta alavancagem, baixo custo',
      texto:
        'Criar um alerta que avisa o time comercial quando uma conta vira PQL costuma ser um dos experimentos de melhor retorno em SaaS — e leva menos de uma semana para implementar.',
    },
    { t: 'h2', texto: 'Onde o funil de SaaS costuma vazar' },
    {
      t: 'ol',
      itens: [
        '**Do cadastro à ativação.** É quase sempre o maior vazamento. A pessoa entra, vê uma tela vazia e sai. Solução: dados de exemplo, modelos prontos e um único próximo passo claro.',
        '**Da ativação à conversão.** Usa mas não paga. Investigue se o limite do plano gratuito está no lugar certo — ele precisa doer exatamente quando o valor já foi percebido.',
        '**Do primeiro para o terceiro mês.** O churn precoce indica venda mal qualificada ou expectativa desalinhada. Olhe o churn por origem: costuma haver um canal específico trazendo clientes errados.',
        '**Da conta única para a equipe.** Contas com um usuário só têm churn muito maior. Faça do convite a colegas parte do onboarding, não uma opção escondida.',
      ],
    },
    { t: 'h2', texto: 'Painel mínimo de um SaaS' },
    {
      t: 'checklist',
      itens: [
        'MRR e seus movimentos: novo, expansão, contração, churn e reativação',
        'NRR e GRR por coorte de entrada',
        'Taxa de ativação e tempo até o primeiro valor',
        'Conversão de teste ou plano gratuito em pagante',
        'CAC por canal e payback do CAC',
        'Churn por coorte e por origem de aquisição',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Cuidado com a média',
      texto:
        'Em SaaS, a média mente com frequência. Um NRR de 105% pode esconder 90% da base encolhendo e três contas gigantes crescendo. Sempre olhe a distribuição antes de comemorar.',
    },
  ],
  aplicarHoje: [
    'Calcule seu NRR dos últimos 12 meses e separe os quatro movimentos de receita.',
    'Defina o critério de PQL do seu produto e crie um alerta para o time comercial.',
    'Compare o churn por canal de origem: quase sempre existe um canal trazendo os clientes errados.',
  ],
  relacionados: {
    aulas: ['ativacao-e-aha-moment', 'monetizacao-e-pricing'],
    casos: ['slack-2000-mensagens', 'figma-multiplayer'],
  },
}
