export default {
  id: 'time-de-growth',
  etapa: 'maquina',
  titulo: 'Time de growth: papéis e estruturas',
  resumo:
    'Quem precisa estar no time, onde ele deve ficar no organograma e por que o mandato importa mais que o tamanho.',
  duracao: 14,
  tags: ['processo', 'time', 'organização', 'gestão'],
  objetivos: [
    'Conhecer os papéis de um time de growth e o que cada um resolve',
    'Escolher entre estrutura centralizada, distribuída e híbrida',
    'Definir o mandato — o campo de jogo onde o time testa sem pedir permissão',
    'Montar a versão mínima do time quando não há orçamento para um completo',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Growth falha em empresas por dois motivos organizacionais muito mais do que por falta de ideias: o time não tem autonomia para mexer no que importa, ou não existe ninguém com tempo dedicado ao ciclo de experimentação. As duas coisas são decisões de estrutura, não de talento.',
    },
    { t: 'h2', texto: 'Os papéis' },
    {
      t: 'tabela',
      colunas: ['Papel', 'Responsabilidade central', 'Sem ele acontece'],
      linhas: [
        [
          'Líder de growth',
          'Priorizar, proteger o processo e negociar mandato',
          'O backlog vira lista de pedidos de outras áreas',
        ],
        [
          'Analista de dados',
          'Instrumentar, medir e validar resultados',
          'Ninguém confia nos números e tudo vira opinião',
        ],
        [
          'Engenharia',
          'Implementar experimentos rápido',
          'Todo teste entra na fila do roadmap e demora meses',
        ],
        [
          'Design / UX',
          'Desenhar as variações e conduzir pesquisa',
          'Testes só mexem em texto e botão',
        ],
        [
          'Marketing',
          'Canais, mensagem e distribuição',
          'Bons produtos sem quem os leve ao mercado',
        ],
        [
          'Produto',
          'Ligar growth ao roadmap e ao valor entregue',
          'Growth vira camada de truque sobre um produto que não retém',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'O papel inegociável',
      texto:
        'Se você só puder ter uma função dedicada, escolha **quem consegue implementar**. Um time cheio de estrategistas que dependem da fila da engenharia roda dois experimentos por trimestre — e velocidade de aprendizado é a única vantagem real de growth.',
    },
    { t: 'h2', texto: 'Três estruturas possíveis' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Centralizada — um time independente',
          texto:
            'Um time próprio, com engenharia e dados dentro dele, responsável por métricas específicas. **Vantagem:** velocidade e foco; não depende de fila alheia. **Risco:** conflito com produto e marketing, e experimentos que ninguém mais entende ou mantém.',
        },
        {
          titulo: 'Distribuída — growth dentro de cada time',
          texto:
            'Cada squad tem responsabilidade sobre a própria métrica e experimenta no próprio escopo. **Vantagem:** ownership real e escala. **Risco:** ninguém cuida do funil inteiro, e o aprendizado não circula entre times.',
        },
        {
          titulo: 'Híbrida — núcleo pequeno + prática distribuída',
          texto:
            'Um núcleo enxuto define método, cuida da infraestrutura de experimentação e do repositório de aprendizados; os squads executam no próprio escopo. É o formato que mais funciona em empresas de porte médio.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'A estrutura importa menos que o mandato',
      texto:
        'Um time centralizado sem autonomia para mexer no produto é apenas uma equipe de mídia com nome bonito. Um analista sozinho com mandato claro produz mais do que seis pessoas que precisam de aprovação para cada teste.',
    },
    { t: 'h2', texto: 'Mandato: o campo de jogo' },
    {
      t: 'p',
      texto:
        'Mandato é o acordo explícito sobre **onde o time pode testar sem pedir permissão**. Sem esse acordo, cada experimento vira uma negociação — e a negociação consome mais tempo que a execução.',
    },
    {
      t: 'exemplo',
      rotulo: 'Um mandato escrito',
      itens: [
        '**Pode testar livremente:** páginas de captação, e-mails de ciclo de vida, fluxo de onboarding, textos do produto, ordem de telas, comunicação de preço na página (não o preço em si).',
        '**Precisa de alinhamento:** tabela de preços, mudanças na proposta de valor, nome e posicionamento, comunicação com a base inteira.',
        '**Fora do escopo:** qualquer coisa com implicação jurídica, contratual, fiscal ou de segurança de dados.',
        '**Salvaguarda:** qualquer teste é interrompido automaticamente se a métrica principal cair mais de 15%.',
      ],
    },
    {
      t: 'p',
      texto:
        'Esse documento cabe em meia página e é, provavelmente, o artefato de maior impacto na velocidade do time. Ele transforma "posso testar isso?" em "está dentro do campo de jogo".',
    },
    { t: 'h2', texto: 'A versão mínima viável do time' },
    {
      t: 'p',
      texto:
        'A maioria das empresas não tem orçamento para um time completo — e não precisa ter para começar. As configurações mínimas que funcionam:',
    },
    {
      t: 'tabela',
      colunas: ['Tamanho da empresa', 'Configuração mínima', 'Foco realista'],
      linhas: [
        [
          'Até 10 pessoas',
          'O fundador dedica 1 dia por semana ao ciclo',
          '1 experimento por semana, sempre o mais barato',
        ],
        [
          '10 a 50',
          '1 pessoa dedicada + acesso combinado à engenharia',
          '2 a 4 experimentos por mês, foco em ativação e retenção',
        ],
        [
          '50 a 200',
          'Núcleo de 3: growth, dados e engenharia',
          'Ciclo semanal completo e infraestrutura de testes',
        ],
        [
          'Acima de 200',
          'Núcleo + prática distribuída nos squads',
          'Método comum, repositório único, dezenas de testes simultâneos',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Comece pelo ritmo, não pelo time',
      texto:
        'Antes de contratar, prove que o ciclo funciona: uma pessoa, um dia por semana, um experimento por semana durante dois meses. Os resultados desse período são o que justifica o investimento em estrutura — e evitam contratar para um processo que ainda não existe.',
    },
    { t: 'h2', texto: 'Onde growth deve reportar' },
    {
      t: 'p',
      texto:
        'A posição no organograma determina o que o time consegue mexer. Cada opção tem um custo previsível:',
    },
    {
      t: 'ul',
      itens: [
        '**Sob marketing:** acesso fácil a canais e verba, dificuldade crônica para mexer em produto. Growth acaba virando performance de mídia.',
        '**Sob produto:** acesso ao produto, mas frequentemente distante de canais e de verba de aquisição.',
        '**Direto à liderança (CEO/COO):** melhor acesso ao funil inteiro; exige que a liderança realmente proteja o processo e resolva conflitos.',
        '**Como área independente:** funciona em empresas maiores, com o risco de virar consultoria interna que ninguém escuta.',
      ],
    },
    { t: 'h2', texto: 'Como medir o time' },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Métricas que constroem o comportamento certo',
        itens: [
          'Experimentos concluídos com aprendizado documentado',
          'Evolução da métrica-guia sob responsabilidade do time',
          'Tempo médio entre hipótese e resultado',
          'Percentual de decisões apoiadas em dado',
        ],
      },
      ruim: {
        titulo: 'Métricas que criam comportamento perverso',
        itens: [
          'Taxa de testes vencedores — leva a testar só o óbvio',
          'Número de entregas — vira volume sem aprendizado',
          'Métricas de vaidade como tráfego ou seguidores',
          'Metas que o time não consegue influenciar de fato',
        ],
      },
    },
  ],
  resumoFinal: [
    'Se só puder ter uma função dedicada, escolha quem implementa: velocidade é a vantagem real de growth.',
    'Estrutura híbrida — núcleo pequeno definindo método e squads executando — funciona bem em porte médio.',
    'O mandato escrito (o campo de jogo) importa mais que o tamanho ou o formato do time.',
    'Comece provando o ritmo com uma pessoa e um experimento por semana antes de contratar.',
    'Cobre experimentos concluídos com aprendizado documentado, nunca taxa de vitória.',
  ],
  aplicarHoje: [
    'Escreva o campo de jogo em meia página: o que pode ser testado sem aprovação, o que precisa de alinhamento e o que está fora.',
    'Identifique quem, hoje, consegue implementar um experimento sem entrar na fila do roadmap.',
    'Defina a métrica pela qual o esforço de growth será avaliado — e verifique se ela não incentiva o comportamento errado.',
  ],
  relacionados: {
    casos: ['booking-experimentacao', 'facebook-7-amigos'],
    temas: ['plg'],
  },
}
