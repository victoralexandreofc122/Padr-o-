export default {
  id: 'analise-competitiva',
  etapa: 'pesquisa',
  titulo: 'Análise competitiva sem virar imitação',
  resumo:
    'Como estudar concorrentes para achar espaço em vez de copiar, e por que o benchmark é a armadilha mais elegante do mercado.',
  duracao: 12,
  tags: ['pesquisa', 'concorrência', 'posicionamento', 'estratégia'],
  objetivos: [
    'Mapear concorrentes diretos, indiretos e substitutos',
    'Analisar oferta, preço e canais com método repetível',
    'Encontrar o espaço não ocupado em vez de disputar o mesmo terreno',
    'Reconhecer quando copiar o concorrente é o pior conselho possível',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Análise competitiva é útil e perigosa na mesma medida. Útil porque revela o que o mercado já educou o cliente a esperar. Perigosa porque a conclusão mais fácil — "vamos fazer igual" — leva à indiferenciação, que é o caminho mais curto para competir por preço.',
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O viés de sobrevivência aplicado a concorrentes',
      texto:
        'Você observa o concorrente que deu certo e conclui que as escolhas dele funcionam. Não vê as dezenas que fizeram igual e quebraram. Antes de copiar qualquer coisa, pergunte: **o que era verdade naquela empresa que não é verdade aqui?** Momento de mercado, base de clientes, caixa e marca mudam completamente o resultado da mesma tática.',
    },
    { t: 'h2', texto: 'Três camadas de concorrência' },
    {
      t: 'p',
      texto:
        'A maioria das análises olha só a primeira camada — e é justamente nas outras duas que as vendas costumam ser perdidas.',
    },
    {
      t: 'tabela',
      colunas: ['Camada', 'Definição', 'Exemplo (software de gestão para clínicas)'],
      linhas: [
        [
          'Direto',
          'Mesma solução, mesmo público',
          'Outro software de gestão para clínicas',
        ],
        [
          'Indireto',
          'Resolve o mesmo problema de outra forma',
          'Agenda genérica + planilha + aplicativo de mensagem',
        ],
        [
          'Substituto',
          'O cliente resolve sem comprar nada',
          'Caderno na recepção, "está funcionando assim há 10 anos"',
        ],
      ],
    },
    {
      t: 'p',
      texto:
        'A pergunta da aula de JTBD resolve isso na prática: **"o que você usava antes?"**. Se a maioria dos clientes novos respondeu "planilha" e não o nome de um concorrente, sua análise competitiva estava mirando o alvo errado.',
    },
    { t: 'h2', texto: 'O que analisar (e o que ignorar)' },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Vale acompanhar',
        itens: [
          'Proposta de valor: a frase do título da página inicial',
          'Estrutura de preço: quantos planos, o que limita cada um, o que está escondido',
          'Canais que usam: onde aparecem, com que frequência, que tipo de conteúdo',
          'Prova social: que tipo de cliente exibem, quais números divulgam',
          'Objeções que respondem: a seção de perguntas frequentes deles é ouro',
          'Avaliações públicas negativas: é onde estão as suas oportunidades',
        ],
      },
      ruim: {
        titulo: 'Perda de tempo',
        itens: [
          'Comparar lista de funcionalidades item a item',
          'Copiar o design da página deles',
          'Seguir cada post que publicam',
          'Reagir a toda promoção que lançam',
          'Estimar receita alheia sem fonte confiável',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'A fonte mais subestimada',
      texto:
        'Leia as avaliações **negativas** dos seus concorrentes em lojas de aplicativo, sites de avaliação e redes sociais. Cada reclamação recorrente é um espaço de posicionamento que o cliente já verbalizou para você, de graça.',
    },
    { t: 'h2', texto: 'A tabela de uma página' },
    {
      t: 'p',
      texto:
        'Toda a análise cabe em uma tabela, revisada a cada trimestre. Se ficar maior que isso, virou pesquisa acadêmica.',
    },
    {
      t: 'tabela',
      colunas: ['Dimensão', 'Você', 'Concorrente A', 'Concorrente B', 'Substituto'],
      linhas: [
        ['Frase de proposta de valor', '', '', '', ''],
        ['Preço de entrada', '', '', '', ''],
        ['O que o plano básico limita', '', '', '', ''],
        ['Público que atendem melhor', '', '', '', ''],
        ['Canal principal de aquisição', '', '', '', ''],
        ['Prova social exibida', '', '', '', ''],
        ['Reclamação mais frequente', '', '', '', ''],
        ['O que fazem melhor que você', '', '', '', ''],
        ['O que você faz melhor', '', '', '', ''],
      ],
      nota:
        'Preencha com frases curtas. A coluna "o que fazem melhor que você" é a mais difícil de preencher com honestidade — e a mais valiosa.',
    },
    { t: 'h2', texto: 'Achar o espaço em vez de disputar o terreno' },
    {
      t: 'p',
      texto:
        'Depois de preencher a tabela, o trabalho é encontrar o eixo em que ninguém está. Quatro eixos costumam estar vagos mesmo em mercados lotados:',
    },
    {
      t: 'ol',
      itens: [
        '**Segmento.** Todos atendem "empresas"; ninguém atende especificamente um nicho com vocabulário e necessidade próprios. Nicho estreito com dor aguda vence generalista em quase toda métrica de conversão.',
        '**Momento.** Todos disputam quem já está procurando solução. Poucos falam com quem ainda não sabe que tem o problema — que é onde a concorrência é menor e a lealdade, maior.',
        '**Modelo.** Se todos cobram por assento, cobrar por resultado muda a conversa inteira. Se todos exigem contrato anual, o mensal sem fidelidade é diferenciação real.',
        '**Experiência.** Em categorias com produto parecido, atendimento, prazo e simplicidade viram o produto. É o eixo mais copiável no papel e o mais difícil de copiar na prática.',
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'Encontrando o eixo vago',
      texto:
        'Um mercado com cinco concorrentes, todos com plano a partir de R$ 199, todos vendendo por demonstração agendada, todos falando de "produtividade". O espaço evidente: um produto de autosserviço, com entrada em R$ 49, que a pessoa configura sozinha em 10 minutos — para o público que os cinco consideram pequeno demais para valer uma reunião. Foi assim que boa parte dos produtos de autosserviço nasceu.',
    },
    { t: 'h2', texto: 'Quando o concorrente lança algo' },
    {
      t: 'p',
      texto:
        'A reação instintiva é copiar rápido. Antes disso, três perguntas que evitam meses desperdiçados:',
    },
    {
      t: 'ul',
      itens: [
        '**Isso resolve um problema que os MEUS clientes têm?** Consulte suas entrevistas, não a sua ansiedade. Muitos lançamentos resolvem a dor da base do concorrente, não da sua.',
        '**Eles têm dado que eu não tenho?** Talvez saibam algo. Talvez seja aposta. Empresa grande também erra — e erra caro.',
        '**Se eu copiar, o que me diferencia?** Copiar coloca você no terreno em que o outro já é melhor. Diferenciar mantém a disputa no seu terreno.',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Preço é o campo mais perigoso para reagir',
      texto:
        'Quando o concorrente baixa o preço, a reação instintiva é acompanhar. Isso inicia uma guerra que só o de maior caixa vence. A alternativa quase sempre melhor: manter o preço e reforçar por que ele se justifica — ou criar um plano de entrada separado, sem desvalorizar o principal.',
    },
    { t: 'h2', texto: 'Ritmo de acompanhamento' },
    {
      t: 'checklist',
      itens: [
        'Trimestral: revisar a tabela de uma página com os 3 principais concorrentes',
        'Mensal: ler as novas avaliações negativas deles',
        'Contínuo: registrar, em cada venda perdida, contra quem você perdeu e por quê',
        'Semestral: refazer a pergunta "o que você usava antes?" com clientes novos',
        'Sempre: quando alguém propuser copiar algo, perguntar o que era verdade lá que não é aqui',
      ],
    },
  ],
  resumoFinal: [
    'Analise três camadas: concorrente direto, indireto e substituto — a venda costuma ser perdida para os dois últimos.',
    'Avaliações negativas dos concorrentes são a fonte mais barata de oportunidade de posicionamento.',
    'A análise inteira cabe em uma tabela de uma página, revisada por trimestre.',
    'Procure o eixo vago: segmento, momento, modelo de cobrança ou experiência.',
    'Copiar coloca você no terreno onde o outro já é melhor; guerra de preço só o maior caixa vence.',
  ],
  aplicarHoje: [
    'Preencha a tabela de uma página com seus 3 principais concorrentes e um substituto.',
    'Leia 20 avaliações negativas dos concorrentes e anote as reclamações que se repetem.',
    'Crie um campo obrigatório de "perdemos para quem e por quê" no registro de propostas perdidas.',
  ],
  relacionados: {
    casos: ['wise-transparencia', 'dollar-shave-club-video'],
    temas: ['marca-vs-performance'],
  },
}
