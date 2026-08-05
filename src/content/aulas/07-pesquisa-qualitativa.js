export default {
  id: 'pesquisa-qualitativa',
  etapa: 'pesquisa',
  titulo: 'Pesquisa qualitativa: entrevistas e surveys',
  resumo:
    'Como descobrir o porquê que os dados não contam — e quais perguntas destroem a pesquisa antes dela começar.',
  duracao: 15,
  tags: ['pesquisa', 'entrevista', 'survey', 'qualitativo'],
  objetivos: [
    'Saber quando usar pesquisa qualitativa e quando ela não resolve',
    'Conduzir entrevistas que revelam comportamento, não opinião',
    'Escrever surveys que não induzem a resposta',
    'Transformar respostas soltas em padrões acionáveis',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Os dados quantitativos mostram **onde** as pessoas somem. Só a conversa mostra **por quê**. Times que só olham painel ficam otimizando sintomas; times que só conversam ficam reagindo a anedota. Growth precisa dos dois, e a maioria das empresas negligencia o segundo.',
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A regra que resolve 80% dos erros',
      texto:
        'Pergunte sobre o **passado concreto**, nunca sobre o futuro hipotético. "Como você resolveu isso da última vez?" gera dado. "Você usaria um produto que…?" gera educação — porque as pessoas dizem sim para agradar.',
    },
    { t: 'h2', texto: 'As perguntas que estragam tudo' },
    {
      t: 'p',
      texto:
        'Essas quatro perguntas aparecem em quase toda pesquisa amadora e todas produzem informação falsa. Vale entender por quê:',
    },
    {
      t: 'tabela',
      colunas: ['Pergunta ruim', 'Por que falha', 'Troque por'],
      linhas: [
        [
          '"Você usaria um produto que faz X?"',
          'A pessoa imagina uma situação ideal e responde para ser gentil. Não há custo em dizer sim.',
          '"Como você faz X hoje? Me mostra?"',
        ],
        [
          '"Quanto você pagaria por isso?"',
          'Ninguém sabe precificar algo que nunca usou. O número dito é sempre otimista.',
          '"Quanto você já gastou tentando resolver isso?"',
        ],
        [
          '"O que você acha da nossa ideia?"',
          'Convida a pessoa a ser crítica de produto, papel para o qual ela não tem contexto — e ela vai elogiar.',
          '"Me conta a última vez que esse problema apareceu."',
        ],
        [
          '"Você gostaria que existisse Y?"',
          'Todo mundo gostaria que existissem mais coisas boas. A resposta é sempre sim e não informa nada.',
          '"O que você tentou para resolver? Por que parou?"',
        ],
      ],
    },
    {
      t: 'p',
      texto:
        'O princípio por trás de todas: **comportamento passado prevê comportamento futuro; declaração de intenção não prevê nada.** Quem já gastou dinheiro tentando resolver um problema tem uma dor real. Quem diz que "com certeza compraria" pode nunca ter tentado nada.',
    },
    { t: 'h2', texto: 'Como conduzir a entrevista' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Prepare — 5 minutos',
          texto:
            'Tenha um roteiro, mas não o siga cegamente. As melhores descobertas vêm dos desvios. Combine gravar (com permissão) para poder ouvir em vez de anotar.',
        },
        {
          titulo: 'Abra tirando a pressão',
          texto:
            '"Não estou vendendo nada, quero entender como você trabalha. Quanto mais crítico você for, mais útil para mim." Isso libera a pessoa a ser honesta.',
        },
        {
          titulo: 'Peça a última vez, em detalhe',
          texto:
            'Em vez de perguntar "como você costuma fazer", peça a história de uma ocorrência específica e recente. Memória de episódio é confiável; memória de rotina é reconstruída.',
        },
        {
          titulo: 'Fique em silêncio',
          texto:
            'O erro mais comum é preencher a pausa. Depois que a pessoa responder, conte até cinco. A segunda parte da resposta, a que vem depois do silêncio, costuma ser a mais valiosa.',
        },
        {
          titulo: 'Persiga o porquê três vezes',
          texto:
            '"Por que isso te incomoda?" → "e por que isso importa?" → "e o que acontece se não resolver?". A terceira resposta é onde está a motivação real.',
        },
        {
          titulo: 'Termine pedindo indicação',
          texto:
            '"Conhece mais alguém com esse problema que toparia conversar?" Uma entrevista bem conduzida gera as próximas duas.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O sinal de que a entrevista foi mal',
      texto:
        'Se você falou mais de 20% do tempo, foi uma apresentação, não uma entrevista. E se todo mundo elogiou a ideia, você provavelmente induziu — elogio unânime é sinal de alerta, não de validação.',
    },
    { t: 'h2', texto: 'Quantas entrevistas bastam' },
    {
      t: 'p',
      texto:
        'A resposta prática: pare quando as respostas começarem a se repetir. Na prática, isso costuma acontecer entre 5 e 12 entrevistas por segmento. Se na décima você ainda ouve coisas totalmente novas, provavelmente está falando com segmentos diferentes demais — separe e recomece.',
    },
    {
      t: 'ul',
      itens: [
        '**5 entrevistas** já revelam os problemas mais evidentes e a linguagem do cliente.',
        '**10 a 12** cobrem bem um segmento e permitem identificar padrões com alguma segurança.',
        '**Mais de 20 no mesmo segmento** costuma ser adiamento de decisão disfarçado de rigor.',
      ],
    },
    { t: 'h2', texto: 'Surveys: quando e como' },
    {
      t: 'p',
      texto:
        'Survey serve para **medir a frequência** de algo que você já descobriu qualitativamente. Usar survey para descobrir o problema é o erro de sequência mais comum: você só pode oferecer opções que já conhece, e assim confirma o que já pensava.',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Boas práticas',
        itens: [
          'Uma pergunta por vez, sem "e" no meio',
          'Escalas ímpares só quando o ponto neutro faz sentido',
          'Opção "outro" com campo aberto sempre',
          'Máximo de 7 perguntas — a taxa de conclusão despenca depois disso',
          'Sempre uma pergunta aberta no final: é de onde vem o insight',
        ],
      },
      ruim: {
        titulo: 'O que invalida o resultado',
        itens: [
          'Pergunta que embute a resposta ("o quanto nosso preço justo te agrada?")',
          'Opções que não cobrem todas as possibilidades',
          'Perguntar sobre intenção futura de compra',
          'Enviar só para quem gosta de você (viés de amostra)',
          'Obrigar resposta em todas as questões — gera resposta aleatória',
        ],
      },
    },
    {
      t: 'exemplo',
      rotulo: 'Os três surveys que todo negócio deveria rodar',
      itens: [
        '**PMF (Sean Ellis):** "Como você se sentiria se não pudesse mais usar o produto?" — enviado a usuários ativos. Mede encaixe.',
        '**Cancelamento:** campo aberto obrigatório no fluxo de saída. É a pesquisa mais barata e mais honesta que existe.',
        '**Pós-compra:** "o que quase te impediu de comprar?" — revela as objeções que sua página não responde. Uma pergunta só, resposta aberta.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'A pergunta subestimada',
      texto:
        '"O que quase te impediu de comprar?" costuma ser a pergunta de maior retorno em todo growth. As respostas viram, literalmente, a seção de perguntas frequentes e as objeções tratadas na landing page.',
    },
    { t: 'h2', texto: 'De respostas soltas a padrão acionável' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Transcreva as frases literais',
          texto:
            'Não resuma na sua linguagem. As palavras exatas do cliente são o ativo — elas viram a headline da landing page e o texto do anúncio.',
        },
        {
          titulo: 'Agrupe por tema',
          texto:
            'Uma linha por frase, depois agrupe. Temas que aparecem em mais da metade das entrevistas são padrão; os que aparecem uma vez são anedota (por enquanto).',
        },
        {
          titulo: 'Quantifique o padrão',
          texto:
            'Achou um padrão em 7 de 10 entrevistas? Agora sim rode um survey para medir a frequência na base inteira. Esta é a ordem correta: qualitativo descobre, quantitativo mede.',
        },
        {
          titulo: 'Transforme em hipótese',
          texto:
            'Cada padrão vira uma hipótese com evidência ("porque 7 de 10 clientes citaram X…"). É assim que a pesquisa vira experimento em vez de virar apresentação.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O destino mais comum da pesquisa',
      texto:
        'Uma apresentação bonita que ninguém lê depois da reunião. Se a sua pesquisa não terminar em pelo menos três hipóteses no backlog, ela não foi concluída — foi arquivada.',
    },
  ],
  resumoFinal: [
    'Pergunte sobre o passado concreto; declaração de intenção futura não prevê comportamento.',
    'Quatro perguntas destroem qualquer pesquisa: usaria, pagaria quanto, o que acha, gostaria que existisse.',
    'Pare de entrevistar quando as respostas se repetirem — normalmente entre 5 e 12 por segmento.',
    'Qualitativo descobre o problema; survey mede a frequência. Inverter a ordem confirma o que você já pensava.',
    'Pesquisa só termina quando vira hipótese no backlog, não quando vira apresentação.',
  ],
  aplicarHoje: [
    'Agende 5 entrevistas de 30 minutos para as próximas duas semanas, usando o roteiro pronto da biblioteca.',
    'Adicione a pergunta "o que quase te impediu de comprar?" no e-mail pós-compra ainda hoje.',
    'Coloque um campo aberto obrigatório no fluxo de cancelamento e leia as respostas toda semana.',
  ],
  relacionados: {
    casos: ['superhuman-pmf', 'airbnb-fotografia'],
    temas: ['cro-landing-pages'],
  },
}
