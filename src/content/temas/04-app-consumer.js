export default {
  id: 'app-consumer',
  ordem: 4,
  titulo: 'Growth para App e produtos de consumo',
  categoria: 'Por modelo de negócio',
  resumo:
    'Receita por usuário baixa, retenção decidida nos primeiros dias e a loja de aplicativos como funil.',
  duracao: 12,
  modelos: ['app'],
  tags: ['app', 'mobile', 'retenção', 'aso'],
  blocos: [
    {
      t: 'p',
      texto:
        'Apps de consumo vivem de volume: a receita por usuário é baixa, o que obriga o CAC a ser baixíssimo. A consequência é dura — só funciona quem tem retenção alta ou distribuição gratuita. Comprar instalação com ARPU baixo é a forma mais rápida de queimar caixa.',
    },
    { t: 'h2', texto: 'A curva dos primeiros dias decide tudo' },
    {
      t: 'p',
      texto:
        'A maior parte da perda acontece na primeira semana, e boa parte no primeiro dia. Um app com retenção D1 baixa não tem problema de aquisição: tem um problema de primeira experiência que nenhuma verba resolve.',
    },
    {
      t: 'tabela',
      colunas: ['Marco', 'O que revela', 'O que atacar'],
      linhas: [
        ['D1', 'A primeira sessão entregou valor?', 'Abertura, permissão, cadastro, primeira tela'],
        ['D7', 'Houve motivo para voltar?', 'Gatilho, notificação, conteúdo novo'],
        ['D30', 'Virou hábito?', 'Loop de recompensa, investimento acumulado'],
      ],
      nota:
        'Faixas de referência variam muito por categoria — compare-se com a sua própria curva de meses anteriores.',
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O erro que mata a retenção D1',
      texto:
        'Pedir cadastro, permissão de notificação e permissão de localização antes de a pessoa ver qualquer valor. Cada pedido feito cedo demais é uma porta de saída. Deixe experimentar primeiro; peça permissão no momento em que ela faz sentido para o usuário, com o motivo explicado.',
    },
    { t: 'h2', texto: 'A loja de aplicativos é um funil' },
    {
      t: 'p',
      texto:
        'Otimização na loja (ASO) é o SEO dos apps, e costuma ser o canal de melhor custo. O funil tem três etapas mensuráveis:',
    },
    {
      t: 'ol',
      itens: [
        '**Impressão → visita à página:** depende do ícone, do nome e das primeiras palavras. É o que aparece na busca.',
        '**Visita → instalação:** decidida pelas capturas de tela, pelo vídeo e pelas avaliações. As três primeiras imagens fazem quase todo o trabalho.',
        '**Instalação → abertura e ativação:** já é responsabilidade do produto, mas conta como parte do mesmo funil.',
      ],
    },
    {
      t: 'checklist',
      itens: [
        'Primeiras capturas de tela comunicam o benefício, não a interface',
        'Nome inclui o termo que as pessoas realmente buscam',
        'Avaliações recentes e respondidas — nota baixa derruba a conversão de forma brutal',
        'Pedido de avaliação disparado após um momento de sucesso, nunca no meio de uma tarefa',
        'Descrição escrita para pessoas, com as duas primeiras linhas fazendo o trabalho',
      ],
    },
    { t: 'h2', texto: 'Monetização com ARPU baixo' },
    {
      t: 'tabela',
      colunas: ['Modelo', 'Funciona quando', 'Risco'],
      linhas: [
        [
          'Assinatura',
          'Uso frequente e valor contínuo percebido',
          'Conversão baixa exige base grande',
        ],
        [
          'Compra dentro do app',
          'Há progressão, personalização ou conveniência a vender',
          'Pode degradar a experiência de quem não paga',
        ],
        [
          'Publicidade',
          'Volume alto e tempo de uso relevante',
          'Piora a experiência e depende de escala grande',
        ],
        [
          'Freemium com limite',
          'O valor aparece antes do limite apertar',
          'Limite mal colocado afasta antes do hábito',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'A conta que precisa fechar',
      texto:
        'Com ARPU mensal de R$ 2 e retenção de 6 meses, o LTV é de R$ 12. Nenhuma campanha de instalação paga fecha essa conta. Apps de consumo que dão certo quase sempre têm um componente de distribuição gratuita — viral, orgânico na loja, conteúdo ou criadores.',
    },
    { t: 'h2', texto: 'Notificações: a alavanca mais poderosa e mais perigosa' },
    {
      t: 'ul',
      itens: [
        '**Peça a permissão no momento certo**, explicando o benefício concreto — não na primeira tela.',
        '**Ligue a notificação a um evento real**, não a um lembrete genérico de saudade.',
        '**Leve direto ao conteúdo**, nunca à tela inicial. Cada toque a mais derruba o retorno.',
        '**Meça desinstalação e desativação** junto com o retorno: frequência demais destrói a base em silêncio.',
        '**Deixe configurar.** Controle reduz desinstalação mais do que reduzir a frequência para todos.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'A métrica de aderência',
      texto:
        'DAU/MAU acima de 20% indica um app que virou parte da rotina. Mas só busque isso se a frequência natural do problema for diária — para um app de imposto de renda, aderência alta seria péssimo sinal.',
    },
  ],
  aplicarHoje: [
    'Levante sua retenção D1, D7 e D30 por coorte de instalação e veja onde está a maior queda.',
    'Conte quantas telas e permissões existem entre a instalação e a primeira experiência de valor.',
    'Revise as três primeiras capturas de tela da loja: elas comunicam benefício ou mostram menu?',
  ],
  relacionados: {
    aulas: ['ativacao-e-aha-moment', 'engajamento-e-loops-de-habito', 'retencao-e-coortes'],
    casos: ['duolingo-streaks', 'spotify-wrapped', 'clubhouse-escassez'],
  },
}
