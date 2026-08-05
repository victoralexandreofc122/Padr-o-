export default {
  id: 'ecommerce',
  ordem: 2,
  titulo: 'Growth para E-commerce',
  categoria: 'Por modelo de negócio',
  resumo:
    'Margem apertada, guerra de preço e frete: onde estão as alavancas reais de um varejo online.',
  duracao: 13,
  modelos: ['ecommerce'],
  tags: ['ecommerce', 'varejo', 'margem', 'recompra'],
  blocos: [
    {
      t: 'p',
      texto:
        'E-commerce tem uma característica que muda tudo: a margem é apertada e cheia de custos que não aparecem no painel de anúncios. É o modelo em que mais gente celebra campanha lucrativa enquanto perde dinheiro em cada venda.',
    },
    { t: 'h2', texto: 'A conta que precede qualquer decisão' },
    {
      t: 'formula',
      nome: 'Margem de contribuição por pedido',
      corpo:
        'Ticket − CMV − frete − taxa de pagamento − embalagem − impostos = margem de contribuição',
      nota: 'Só depois disso entra o CAC. O que sobra é o lucro real do pedido.',
    },
    {
      t: 'p',
      texto:
        'Com essa margem em mãos, o ROAS de equilíbrio aparece sozinho: **1 ÷ margem de contribuição**. Com 25% de margem, você precisa de 4x só para empatar — e um ROAS de 3, comemorado em muita reunião, é prejuízo de 25% por venda.',
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'Os três custos mais esquecidos',
      itens: [
        '**Frete real**, líquido do que o cliente paga. Frete grátis é desconto disfarçado, e costuma ser o maior deles.',
        '**Taxa de pagamento e antecipação.** Parcelamento tem custo financeiro que muitas vezes não é apropriado ao pedido.',
        '**Devolução e troca.** Além do frete de volta, há produto que não retorna ao estoque vendável.',
      ],
    },
    { t: 'h2', texto: 'As quatro alavancas, em ordem de retorno' },
    {
      t: 'ol',
      itens: [
        '**Recompra.** O segundo pedido não tem CAC. É a alavanca de maior impacto na margem e a menos trabalhada na maioria das lojas.',
        '**Ticket médio.** Kit, produto complementar no checkout e frete grátis a partir de um valor movem a conta sem gastar mais em mídia.',
        '**Conversão do funil.** Especialmente do checkout para a compra — ali cada ponto ganho chega inteiro ao resultado.',
        '**Tráfego.** A última da fila, porque é a única que custa dinheiro proporcional ao ganho.',
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'Por que recompra domina',
      texto:
        'Um cliente que compra uma vez com CAC de R$ 40 e margem de R$ 45 deixa R$ 5. O mesmo cliente comprando três vezes deixa R$ 95 — dezenove vezes mais, sem nenhum real adicional em mídia. É por isso que lojas que só otimizam anúncio estagnam: elas estão trabalhando a alavanca mais cara.',
    },
    { t: 'h2', texto: 'O funil típico e onde ele vaza' },
    {
      t: 'tabela',
      colunas: ['Passagem', 'Causa comum de perda', 'O que testar'],
      linhas: [
        [
          'Visitante → produto',
          'Página inicial genérica, busca interna ruim',
          'Levar o anúncio direto à categoria ou ao produto',
        ],
        [
          'Produto → carrinho',
          'Foto ruim, dúvida sobre tamanho, frete escondido',
          'Mostrar o frete na página do produto, mais fotos e vídeo',
        ],
        [
          'Carrinho → checkout',
          'Frete surpresa, valor final maior que o esperado',
          'Calcular frete antes, ser explícito sobre o total',
        ],
        [
          'Checkout → compra',
          'Cadastro obrigatório longo, poucas formas de pagamento',
          'Compra sem cadastro, Pix, menos campos',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O frete é a objeção número um',
      texto:
        'Boa parte do abandono de carrinho está ligada ao custo de frete revelado tarde. Mostrar o valor logo na página do produto reduz a conversão do carrinho no papel — e aumenta a conversão final, porque quem chega ao checkout já aceitou o preço total.',
    },
    { t: 'h2', texto: 'Construindo recompra' },
    {
      t: 'checklist',
      itens: [
        'Régua de pós-compra por e-mail e mensagem: confirmação, envio, entrega e um pedido de avaliação',
        'Lembrete no ciclo natural de consumo do produto (30, 60 ou 90 dias, conforme a categoria)',
        'Carrinho pré-montado com os itens já comprados, para recompra em um toque',
        'Programa de fidelidade ou clube com benefício percebido, não desconto genérico',
        'Assinatura para produtos de consumo recorrente — transforma frequência em previsibilidade',
        'Atendimento resolvido de forma memorável: é o que gera segunda compra e indicação',
      ],
    },
    { t: 'h2', texto: 'Métricas que decidem' },
    {
      t: 'ul',
      itens: [
        '**Margem de contribuição por pedido** — o número que valida qualquer campanha.',
        '**Taxa de recompra em 90 dias** — a melhor previsão de saúde do negócio.',
        '**Ticket médio e itens por pedido** — as alavancas mais rápidas de mexer.',
        '**Abandono de carrinho e de checkout, separados** — problemas e soluções diferentes.',
        '**LTV por canal de aquisição** — revela o canal barato que traz cliente que não volta.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Faça a conta agora',
      texto:
        'A [calculadora de unit economics](/kpis/calculadoras) monta essa conta com os seus números e mostra o ROAS de equilíbrio do seu caso em segundos.',
    },
  ],
  aplicarHoje: [
    'Calcule a margem de contribuição de um pedido médio incluindo frete, taxa de pagamento e embalagem.',
    'Descubra seu ROAS de equilíbrio e compare com o ROAS que você considera bom hoje.',
    'Meça sua taxa de recompra em 90 dias — se estiver abaixo de 20%, essa é a sua maior alavanca.',
  ],
  relacionados: {
    aulas: ['midia-paga-cac-payback', 'analise-de-funil', 'monetizacao-e-pricing'],
    casos: ['amazon-recomendacao', 'dollar-shave-club-video', 'magalu-digitalizacao'],
  },
}
