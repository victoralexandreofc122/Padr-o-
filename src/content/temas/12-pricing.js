export default {
  id: 'pricing',
  ordem: 12,
  titulo: 'Pricing: métodos e testes',
  categoria: 'Conversão e produto',
  resumo:
    'Como definir preço com método em vez de olhar o concorrente, e como testar sem quebrar a confiança da base.',
  duracao: 13,
  modelos: ['saas', 'ecommerce', 'servico', 'infoproduto'],
  tags: ['pricing', 'preço', 'margem', 'receita'],
  blocos: [
    {
      t: 'p',
      texto:
        'A maioria das empresas define preço de um destes três jeitos: custo mais margem, cópia do concorrente ou intuição do fundador. Nenhum deles considera a única coisa que determina quanto alguém paga — **quanto vale para o cliente**.',
    },
    { t: 'h2', texto: 'Os três métodos e o que cada um erra' },
    {
      t: 'tabela',
      colunas: ['Método', 'Como funciona', 'O que ignora'],
      linhas: [
        [
          'Custo + margem',
          'Soma os custos e adiciona um percentual',
          'O valor percebido. Em software, o custo marginal é quase zero e o método não diz nada',
        ],
        [
          'Referência no concorrente',
          'Cobra parecido com o mercado',
          'Que a estrutura de custo e a proposta dele são outras',
        ],
        [
          'Baseado em valor',
          'Parte do ganho que o cliente obtém',
          'Exige pesquisa e é o único que faz sentido em produto digital',
        ],
      ],
    },
    {
      t: 'formula',
      nome: 'Preço baseado em valor',
      corpo: 'Preço = fração do valor econômico que você entrega ao cliente',
      nota: 'Se você economiza R$ 5.000/mês para o cliente, cobrar R$ 800 é fácil de justificar; cobrar R$ 4.500 não.',
    },
    { t: 'h2', texto: 'Descobrindo a disposição a pagar' },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'Nunca pergunte "quanto você pagaria?"',
      texto:
        'A resposta é sistematicamente fantasiosa — para baixo quando a pessoa quer desconto, para cima quando quer ser gentil. Ninguém sabe precificar o que ainda não usou.',
    },
    {
      t: 'p',
      texto: 'O que funciona é observar comportamento e contexto econômico:',
    },
    {
      t: 'ul',
      itens: [
        '**Quanto a pessoa já gasta hoje** resolvendo o problema — em ferramenta, em hora de trabalho, em erro.',
        '**Quanto custa o problema** não resolvido: retrabalho, venda perdida, multa, tempo.',
        '**O que ela paga por adjacentes** — produtos do mesmo orçamento dão a faixa de referência.',
        '**Como reage a uma faixa concreta** apresentada em uma página real, com opção de comprar. Isso é dado; o resto é conversa.',
      ],
    },
    { t: 'h2', texto: 'A estrutura de planos' },
    {
      t: 'p',
      texto:
        'Três planos costuma ser o número certo: menos limita a segmentação, mais paralisa a decisão. O que importa é o papel de cada um.',
    },
    {
      t: 'ol',
      itens: [
        '**Entrada:** genuinamente útil. Um plano frustrante não gera upgrade, gera abandono e má reputação.',
        '**Principal:** onde você quer a maioria. Destacado visualmente e resolvendo o caso de uso mais comum por completo.',
        '**Superior (âncora):** existe também para tornar o do meio razoável em comparação. Sem ele, o principal parece o caro.',
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'O efeito da âncora',
      texto:
        'Com dois planos de R$ 49 e R$ 99, o segundo parece caro. Adicionando um de R$ 249, o de R$ 99 vira o equilibrado. O plano caro pode vender pouco e ainda assim se pagar, só por deslocar a percepção — efeito bem documentado em pesquisa de comportamento do consumidor.',
    },
    { t: 'h2', texto: 'Como testar preço sem quebrar a confiança' },
    {
      t: 'checklist',
      itens: [
        'Teste **apenas em clientes novos** — nunca altere o preço de quem já está na base durante um experimento',
        'Use uma página separada recebendo parte do tráfego novo',
        'Meça **receita por visitante**, não taxa de conversão (que naturalmente cai com preço maior)',
        'Acompanhe até a retenção: preço maior pode atrair cliente mais comprometido ou expectativa maior',
        'Honre o preço de quem entrou vendo aquele valor — quebrar isso custa mais que o ganho',
        'Comunique mudanças na tabela com antecedência e com o motivo',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O erro de leitura mais comum',
      texto:
        'Um preço 30% maior que converte 15% menos gera **mais receita**. Quem olha só a taxa de conversão conclui que o teste falhou e mantém o preço baixo — perdendo margem em cada venda a partir dali.',
    },
    { t: 'h2', texto: 'Desconto: o que ele custa de verdade' },
    {
      t: 'p',
      texto:
        'Desconto parece uma alavanca de conversão e é, na prática, uma transferência direta de margem. Com 30% de margem de contribuição, um desconto de 15% consome **metade** do seu lucro por venda.',
    },
    {
      t: 'ul',
      itens: [
        '**Desconto recorrente vira preço.** Se ele acontece em toda negociação, sua tabela é ficção.',
        '**Desconto de entrada atrai cliente sensível a preço**, que costuma reter pior e reclamar mais.',
        '**Alternativas melhores:** prazo maior, escopo menor, período de teste estendido, brinde de custo marginal baixo.',
        '**Se for dar desconto, peça algo em troca:** contrato anual, pagamento antecipado, depoimento, indicação.',
      ],
    },
    { t: 'h2', texto: 'Quando revisar o preço' },
    {
      t: 'tabela',
      colunas: ['Sinal', 'O que provavelmente significa'],
      linhas: [
        ['Ninguém reclama do preço', 'Está barato demais'],
        ['Fecha quase toda proposta enviada', 'Está barato demais'],
        ['Desconto é necessário em quase toda venda', 'Preço ou proposta de valor desalinhados'],
        ['Cliente cancela citando preço logo no início', 'Valor não foi percebido a tempo — problema de ativação'],
        ['O preço não muda há três anos', 'A inflação já corroeu a margem em silêncio'],
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'O teste mais barato de todos',
      texto:
        'Se você fecha praticamente toda proposta que envia, aumente o preço em 20% nas próximas dez e observe. O pior resultado possível é perder duas vendas e descobrir onde está o limite — informação que vale muito mais que as duas vendas.',
    },
  ],
  aplicarHoje: [
    'Estime o valor econômico que você entrega a um cliente típico por mês e compare com o que cobra.',
    'Verifique se você tem um plano âncora acima do principal; se não tiver, desenhe um.',
    'Calcule quanto do seu lucro por venda um desconto de 10% consome, dada a sua margem real.',
  ],
  relacionados: {
    aulas: ['monetizacao-e-pricing', 'midia-paga-cac-payback', 'desenho-de-experimentos'],
    casos: ['wise-transparencia', 'amazon-recomendacao'],
  },
}
