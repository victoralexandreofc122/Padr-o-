export default {
  id: 'icp-persona-jtbd',
  etapa: 'pesquisa',
  titulo: 'ICP, persona e Jobs To Be Done',
  resumo:
    'Como definir para quem você vende usando dados de clientes reais, e por que a persona genérica não ajuda ninguém.',
  duracao: 14,
  tags: ['pesquisa', 'icp', 'persona', 'jtbd', 'segmentação'],
  objetivos: [
    'Construir um ICP a partir dos seus melhores clientes, não da imaginação',
    'Distinguir ICP de persona e saber quando cada um é útil',
    'Aplicar Jobs To Be Done para descobrir o concorrente real',
    'Usar a segmentação para decidir onde investir e o que recusar',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Quase toda empresa acha que sabe para quem vende. Poucas conseguem provar com dado. A diferença entre as duas situações costuma explicar por que o CAC sobe, a retenção cai e a comunicação nunca "pega".',
    },
    { t: 'h2', texto: 'ICP não é persona' },
    {
      t: 'p',
      texto:
        'Os dois termos são usados como sinônimos e não são. Confundi-los faz times gastarem semanas montando um documento bonito que não muda decisão nenhuma.',
    },
    {
      t: 'tabela',
      colunas: ['', 'ICP (Perfil de Cliente Ideal)', 'Persona'],
      linhas: [
        [
          'O que descreve',
          'A **empresa ou o tipo de cliente** em que o produto funciona melhor',
          'A **pessoa** que decide ou usa, com seu contexto e objeções',
        ],
        [
          'Serve para',
          'Decidir onde investir, quem prospectar e quem recusar',
          'Escrever comunicação, desenhar produto e treinar vendas',
        ],
        [
          'Exemplo B2B',
          'Indústria de médio porte, 50–300 funcionários, com equipe de qualidade própria',
          'Coordenador de qualidade, 35 anos, cobrado por auditoria, teme mudar o sistema',
        ],
        [
          'Exemplo B2C',
          'Mulheres 30–45 anos, renda alta, com filho pequeno, capitais',
          'Mariana, mãe de primeira viagem, sem tempo, decide por indicação de amigas',
        ],
        [
          'Como se constrói',
          'Análise de dados dos clientes atuais',
          'Entrevistas e observação',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A ordem correta',
      texto:
        'Defina o **ICP primeiro** — ele filtra o mercado. Só depois construa personas dentro dele. Persona sem ICP é caracterização de um público que talvez nem devesse ser o seu.',
    },
    { t: 'h2', texto: 'Como construir o ICP com dados que você já tem' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Liste seus melhores clientes',
          texto:
            'Melhor não é o que paga mais. É a combinação de três coisas: ficou mais tempo, paga bem e dá pouco trabalho. Ordene sua base por essa combinação e pegue os 20 do topo.',
        },
        {
          titulo: 'Liste também os piores',
          texto:
            'Os que saíram rápido, pediram desconto o tempo todo ou consumiram o suporte inteiro. Este grupo é tão informativo quanto o primeiro — e quase sempre é ignorado.',
        },
        {
          titulo: 'Procure o que os separa',
          texto:
            'Setor, porte, cargo de quem comprou, canal de origem, problema que tinham, ferramenta que usavam antes, urgência. O padrão que aparece só no primeiro grupo é o seu ICP.',
        },
        {
          titulo: 'Escreva os critérios de exclusão',
          texto:
            'Tão importante quanto quem é o cliente ideal é quem não é. Escreva as três características que indicam que a venda vai dar errado — e treine o time comercial para recusar.',
        },
        {
          titulo: 'Valide contra a retenção',
          texto:
            'Segmente a retenção pelos critérios do ICP. Se clientes dentro do perfil retêm significativamente mais, você acertou. Se não há diferença, seu ICP ainda é uma opinião com formatação bonita.',
        },
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'ICP construído com dados — software de gestão',
      itens: [
        '**Perfil:** clínicas com 3 a 15 profissionais, que já usam algum sistema (mesmo ruim) e têm alguém dedicado à recepção.',
        '**Por que funciona:** já entendem o valor de organizar a agenda, têm volume suficiente para sentir a dor e alguém com tempo para configurar.',
        '**Critérios de exclusão:** profissional autônomo sozinho (não tem quem configure), rede com mais de 30 unidades (exige integração que não temos), quem nunca usou nenhum sistema (ciclo de educação longo demais).',
        '**Evidência:** clientes dentro do perfil retêm 3 vezes mais em 12 meses do que os de fora, e o suporte recebe menos da metade dos chamados.',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O erro que parece prudência',
      texto:
        'Times resistem a estreitar o ICP com medo de "perder mercado". Na prática acontece o oposto: comunicação genérica não convence ninguém, e atender fora do perfil consome o time com clientes que vão embora. Estreitar aumenta a conversão.',
    },
    { t: 'h2', texto: 'Jobs To Be Done: o concorrente que você não vê' },
    {
      t: 'p',
      texto:
        'A lente de Jobs To Be Done, popularizada por Clayton Christensen, propõe uma virada simples: as pessoas não compram produtos, elas os "contratam" para realizar uma tarefa em uma situação específica.',
    },
    {
      t: 'formula',
      nome: 'Estrutura de um job',
      corpo: 'Quando [situação], quero [motivação], para que eu possa [resultado].',
      nota: 'Repare que não há menção a produto, funcionalidade ou tecnologia. Isso é proposital.',
    },
    {
      t: 'exemplo',
      rotulo: 'O mesmo produto, dois jobs diferentes',
      itens: [
        '**Job A:** "Quando estou fechando o mês e preciso prestar contas ao sócio, quero ver o resultado consolidado sem montar planilha, para que eu possa responder rápido e parecer no controle."',
        '**Job B:** "Quando um cliente reclama de cobrança, quero achar a transação em segundos, para que eu possa resolver antes que ele fique irritado."',
        'O produto é o mesmo. A comunicação, o onboarding e a funcionalidade destacada deveriam ser diferentes para cada um.',
      ],
    },
    { t: 'h3', texto: 'A pergunta que revela o concorrente real' },
    {
      t: 'p',
      texto:
        'Pergunte a todo cliente novo: **"o que você usava antes?"** e **"o que te fez procurar uma alternativa?"**. As respostas raramente apontam para o concorrente que você monitora.',
    },
    {
      t: 'ul',
      itens: [
        '**Planilha** — o concorrente mais subestimado do mundo em software B2B. É grátis, todo mundo sabe usar e "funciona".',
        '**Um estagiário fazendo na mão** — em serviços, a alternativa costuma ser mão de obra barata, não outro fornecedor.',
        '**Não fazer nada** — a inércia vence a maioria das disputas. Se o custo de não agir é baixo, você perde para o silêncio.',
        '**WhatsApp e caderno** — em negócios locais, esse é o sistema atual da grande maioria.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Por que isso muda a comunicação',
      texto:
        'Se o seu concorrente real é a planilha, comparar funcionalidades com outro software é conversa que o cliente não está tendo. A mensagem certa ataca o custo escondido da planilha: retrabalho, erro, dependência de uma pessoa.',
    },
    { t: 'h2', texto: 'Segmentação que serve para decidir' },
    {
      t: 'p',
      texto:
        'Uma segmentação só é útil se levar a ações diferentes. Se dois segmentos recebem exatamente o mesmo tratamento, eles são um segmento só. Teste cada divisão com esta pergunta: *o que eu faria de diferente para este grupo?*',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Segmentação acionável',
        itens: [
          'Por job: quem contrata para prestar contas x quem contrata para atender cliente',
          'Por estágio: quem nunca usou nada x quem está trocando de fornecedor',
          'Por gatilho: quem chegou por indicação x quem chegou por busca',
          'Por comportamento: quem ativou na primeira semana x quem levou um mês',
        ],
      },
      ruim: {
        titulo: 'Segmentação decorativa',
        itens: [
          'Faixa etária, quando o comportamento não muda com a idade',
          'Signo, personalidade e "estilo de vida" sem ligação com a compra',
          'Segmentos que recebem exatamente a mesma comunicação',
          'Divisões que você não consegue identificar na prática, na hora de agir',
        ],
      },
    },
    { t: 'h2', texto: 'Documento de uma página' },
    {
      t: 'p',
      texto:
        'O entregável desta aula cabe em uma página. Se ficou maior, virou apresentação — e apresentações não mudam decisão de terça-feira.',
    },
    {
      t: 'checklist',
      itens: [
        'ICP em 3 linhas, com critérios objetivos e verificáveis',
        'Três critérios de exclusão — quem NÃO é cliente',
        'Os 2 principais jobs, na estrutura "quando… quero… para que…"',
        'O concorrente real, segundo os próprios clientes',
        'As 5 frases literais mais reveladoras que você ouviu em entrevistas',
        'A evidência de retenção que comprova que o ICP está certo',
      ],
    },
  ],
  resumoFinal: [
    'ICP descreve o cliente em que o produto funciona melhor; persona descreve a pessoa que decide.',
    'Construa o ICP comparando seus 20 melhores clientes com os piores — não pela imaginação.',
    'Critérios de exclusão valem tanto quanto os de inclusão: saber recusar protege o time e a margem.',
    'Jobs To Be Done revela o concorrente real, que costuma ser a planilha ou o "não fazer nada".',
    'Segmentação só é útil se levar a ações diferentes; caso contrário, é decoração.',
  ],
  aplicarHoje: [
    'Liste seus 20 melhores e 10 piores clientes e procure o que separa os dois grupos.',
    'Escreva três critérios de exclusão e combine com o time comercial que essas vendas serão recusadas.',
    'Pergunte aos 5 últimos clientes o que usavam antes — a resposta é o seu concorrente real.',
  ],
  relacionados: {
    casos: ['superhuman-pmf', 'glossier-comunidade'],
    temas: ['saas-b2b'],
  },
}
