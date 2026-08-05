export default {
  id: 'plg',
  ordem: 8,
  titulo: 'Product-Led Growth (PLG)',
  categoria: 'Conversão e produto',
  resumo:
    'Quando o produto é o canal de aquisição, conversão e expansão — e quando esse modelo não funciona.',
  duracao: 13,
  modelos: ['saas', 'app'],
  tags: ['plg', 'produto', 'freemium', 'autosserviço'],
  blocos: [
    {
      t: 'p',
      texto:
        'Product-Led Growth é o modelo em que o produto faz o trabalho que vendas e marketing fariam: atrai, converte e expande. Não é ausência de vendas — é inversão da ordem. A pessoa usa antes de falar com alguém, e a conversa comercial acontece quando ela já teve valor.',
    },
    { t: 'h2', texto: 'PLG serve para o seu produto?' },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Bons candidatos',
        itens: [
          'O valor aparece em minutos, sem implantação',
          'A pessoa consegue usar sozinha, sem treinamento',
          'Quem usa tem alguma autonomia para decidir ou influenciar a compra',
          'Ticket compatível com autosserviço (venda humana não se pagaria)',
          'É possível entregar valor real numa versão limitada',
        ],
      },
      ruim: {
        titulo: 'Sinais de que PLG não encaixa',
        itens: [
          'Exige integração de semanas para começar a funcionar',
          'A decisão é de alguém que nunca vai usar o produto',
          'Compra passa obrigatoriamente por licitação ou comitê',
          'O valor só aparece com volume de dados que leva meses',
          'Qualquer versão gratuita seria inútil ou insegura',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'PLG não é gratuito',
      texto:
        'Adotar PLG significa investir pesado em produto: onboarding, autoatendimento, documentação, faturamento automático. Você troca custo de vendas por custo de engenharia. Empresas adotam achando que vão economizar e descobrem que apenas mudaram onde o dinheiro é gasto.',
    },
    { t: 'h2', texto: 'Os três motores do PLG' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Aquisição pelo produto',
          texto:
            'O uso do produto expõe o produto: link compartilhado, arquivo público, convite a colaborador, marca no artefato enviado. É o motor mais poderoso porque não depende de campanha nem de motivação extra do usuário.',
        },
        {
          titulo: 'Conversão pelo produto',
          texto:
            'A pessoa experimenta e decide sozinha. Isso exige um limite bem colocado — que aperte depois de o valor ter sido percebido — e um caminho de upgrade sem atrito, sem falar com ninguém.',
        },
        {
          titulo: 'Expansão pelo produto',
          texto:
            'O uso cresce e a conta cresce junto: mais assentos, mais volume, mais recursos. A expansão acontece sem ação comercial, o que é o que torna a economia do modelo funcionar.',
        },
      ],
    },
    { t: 'h2', texto: 'Freemium ou teste grátis?' },
    {
      t: 'tabela',
      colunas: ['', 'Freemium', 'Teste grátis'],
      linhas: [
        ['Como funciona', 'Camada gratuita permanente', 'Acesso completo por tempo limitado'],
        ['Bom quando', 'Custo marginal baixo e potencial viral', 'Valor exige acesso ao produto completo'],
        ['Conversão típica', 'Baixa em percentual, alta em volume', 'Maior em percentual, menor em volume'],
        ['Risco', 'Base gratuita cara de sustentar', 'Tempo curto demais para perceber o valor'],
        ['Alavanca principal', 'Onde o limite aperta', 'Ativação dentro do período'],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A decisão que define o freemium',
      texto:
        'Não é o preço: é **onde o limite dói**. Ele precisa apertar exatamente depois de a pessoa já ter percebido valor e criado hábito. Limite que bloqueia antes disso mata a adoção; limite que nunca aperta elimina o motivo de pagar.',
    },
    { t: 'h2', texto: 'PQL: vendas entram no momento certo' },
    {
      t: 'p',
      texto:
        'PLG puro raramente é a resposta em B2B. O modelo que funciona melhor é híbrido: o produto qualifica, e vendas entram quando há sinal claro de intenção — o Product Qualified Lead.',
    },
    {
      t: 'ul',
      itens: [
        'Convidou vários colegas para a conta',
        'Atingiu 80% do limite do plano gratuito',
        'Usou a funcionalidade central em vários dias distintos',
        'Integrou o produto a outra ferramenta que já usa',
        'Mais de uma pessoa do mesmo domínio corporativo se cadastrou de forma independente',
      ],
    },
    {
      t: 'p',
      texto:
        'Um alerta automático avisando o time comercial quando uma conta cruza esses critérios costuma ser um dos experimentos de melhor retorno em SaaS — e leva menos de uma semana para implementar.',
    },
    { t: 'h2', texto: 'O que medir em PLG' },
    {
      t: 'checklist',
      itens: [
        'Tempo até o primeiro valor (mediana, não média)',
        'Taxa de ativação e taxa de conclusão do onboarding',
        'Conversão de gratuito ou teste em pagante, por coorte',
        'Percentual de contas que convidam ao menos um colega',
        'Expansão dentro da base (NRR) — é onde a economia do modelo se resolve',
        'Custo de servir a base gratuita, que precisa caber na margem dos pagantes',
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O erro fatal do PLG',
      texto:
        'Construir toda a operação em cima do autosserviço e não investir no onboarding. Sem vendedor para explicar, o produto precisa se explicar sozinho — e a maioria não se explica. Ativação deixa de ser uma etapa do funil e passa a ser a fundação do modelo inteiro.',
    },
  ],
  aplicarHoje: [
    'Verifique se o seu produto entrega valor real em minutos sem ajuda humana; se não entrega, PLG puro não vai funcionar.',
    'Defina o critério de PQL do seu produto e crie um alerta para o time comercial.',
    'Revise onde o limite do seu plano gratuito aperta: antes ou depois de a pessoa perceber valor?',
  ],
  relacionados: {
    aulas: ['ativacao-e-aha-moment', 'monetizacao-e-pricing', 'referral-e-loops-virais'],
    casos: ['figma-multiplayer', 'slack-2000-mensagens', 'calendly-viralidade-embutida', 'notion-templates'],
  },
}
