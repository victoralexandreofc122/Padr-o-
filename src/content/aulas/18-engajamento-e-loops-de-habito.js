export default {
  id: 'engajamento-e-loops-de-habito',
  etapa: 'retencao',
  titulo: 'Engajamento e loops de hábito',
  resumo:
    'Como fazer o cliente voltar sem depender da memória dele — e onde está a linha entre engajamento e manipulação.',
  duracao: 14,
  tags: ['retenção', 'hábito', 'engajamento', 'produto'],
  objetivos: [
    'Desenhar o loop gatilho → ação → recompensa → investimento',
    'Escolher e testar gatilhos que realmente trazem a pessoa de volta',
    'Aumentar o custo de saída de forma legítima',
    'Reconhecer quando a mecânica virou manipulação e o que isso custa',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Existe uma diferença fundamental entre um produto que a pessoa **lembra** de usar e um que a **traz de volta**. O primeiro depende da disciplina do cliente; o segundo é engenharia. Produtos que dependem de memória perdem para qualquer concorrente que resolva isso.',
    },
    { t: 'h2', texto: 'O loop de hábito' },
    {
      t: 'p',
      texto:
        'A estrutura mais útil para desenhar retenção comportamental tem quatro partes, popularizada por Nir Eyal no modelo Hooked. Ela funciona como um ciclo: cada volta torna a próxima mais provável.',
    },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Gatilho',
          texto:
            'O que lembra a pessoa de voltar. Pode ser externo (notificação, e-mail, mensagem) ou interno (uma emoção ou situação que a faz pensar no produto sozinha). Todo produto começa com gatilhos externos e busca migrar para os internos.',
        },
        {
          titulo: 'Ação simples',
          texto:
            'O caminho do gatilho até o valor precisa ser curtíssimo. Cada clique a mais entre a notificação e o valor derruba a taxa de retorno. Se a notificação leva à tela inicial em vez do conteúdo específico, você perdeu metade das pessoas ali.',
        },
        {
          titulo: 'Recompensa variável',
          texto:
            'A recompensa precisa ter algum grau de imprevisibilidade. Se a pessoa sabe exatamente o que vai encontrar, o interesse cai. Conteúdo novo, resultado que mudou, resposta de alguém, progresso inesperado — todos funcionam.',
        },
        {
          titulo: 'Investimento acumulado',
          texto:
            'A cada uso, a pessoa deixa algo dentro do produto: dados, histórico, configurações, conexões, integrações. Isso melhora a experiência futura e, ao mesmo tempo, aumenta o custo de sair. É o que transforma uso em permanência.',
        },
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'O loop de um app de finanças',
      itens: [
        '**Gatilho:** notificação no dia do pagamento da fatura, ou quando um gasto foge do padrão.',
        '**Ação:** um toque abre direto o extrato do mês, não a tela inicial.',
        '**Recompensa variável:** a pessoa descobre quanto gastou em uma categoria — o número muda todo mês e às vezes surpreende.',
        '**Investimento:** categorias personalizadas, metas definidas, histórico acumulado. Trocar de app significaria perder anos de dados.',
      ],
    },
    { t: 'h2', texto: 'Gatilhos: o elemento mais testável' },
    {
      t: 'p',
      texto:
        'Gatilhos externos são o componente mais fácil de experimentar e o que produz resultado mais rápido. Trate notificação e e-mail como anúncios: texto, horário e frequência mudam drasticamente o resultado.',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Gatilhos que funcionam',
        itens: [
          'Ligados a um evento real ("seu relatório do mês ficou pronto")',
          'Personalizados com dado da própria pessoa',
          'Enviados no momento em que a ação é possível',
          'Levam direto ao conteúdo específico, não à tela inicial',
          'Frequência que a pessoa consegue tolerar por meses',
        ],
      },
      ruim: {
        titulo: 'Gatilhos que geram desinstalação',
        itens: [
          '"Sentimos sua falta!" — não oferece nada',
          'Enviados de madrugada ou em rajada',
          'Mesma mensagem para todo mundo, toda semana',
          'Alarme falso: promete algo que não está lá',
          'Impossíveis de configurar ou desativar',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'A contra-métrica obrigatória',
      texto:
        'Ao testar notificações, meça sempre a **taxa de desativação e de desinstalação** junto com a de retorno. É comum uma frequência maior aumentar o retorno no primeiro mês e destruir a base no terceiro. Sem a contra-métrica, você só descobre tarde.',
    },
    { t: 'h2', texto: 'Aumentando o custo de saída — de forma legítima' },
    {
      t: 'p',
      texto:
        'Existe uma forma honesta de tornar a saída custosa: fazer o produto acumular valor com o uso. E existe uma forma desonesta: dificultar o cancelamento. A primeira constrói negócio; a segunda constrói reputação ruim.',
    },
    {
      t: 'tabela',
      colunas: ['Mecanismo legítimo', 'Como funciona', 'Exemplo'],
      linhas: [
        [
          'Acúmulo de dados',
          'O histórico dentro do produto vale mais a cada mês',
          'Anos de registros financeiros organizados',
        ],
        [
          'Personalização',
          'O produto fica mais útil conforme aprende sobre a pessoa',
          'Recomendações ajustadas ao gosto',
        ],
        [
          'Integrações',
          'O produto vira parte do fluxo de trabalho',
          'Conectado ao calendário, ao banco, à loja',
        ],
        [
          'Rede',
          'Outras pessoas estão lá dentro',
          'A equipe inteira usa o mesmo espaço',
        ],
        [
          'Progresso e status',
          'A pessoa construiu algo que não quer perder',
          'Sequência, histórico, nível, reputação',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'A linha que não vale a pena cruzar',
      texto:
        'Cancelamento que só pode ser feito por telefone, botão escondido, cobrança automática sem aviso e mecânicas que geram culpa produzem retenção de curto prazo e dano permanente de reputação — além de exposição legal em relações de consumo. O cliente que só fica porque não consegue sair não indica, não expande e fala mal.',
    },
    { t: 'h2', texto: 'Nem todo produto deve ser diário' },
    {
      t: 'p',
      texto:
        'Uma confusão comum: tratar frequência de uso como se fosse sempre positiva. Ela só é positiva quando corresponde ao ritmo natural do problema que o produto resolve.',
    },
    {
      t: 'ul',
      itens: [
        '**Frequência natural diária:** comunicação, conteúdo, transporte, finanças pessoais.',
        '**Frequência natural semanal:** gestão de trabalho, relatórios, planejamento.',
        '**Frequência natural mensal:** faturamento, folha de pagamento, contabilidade.',
        '**Frequência natural anual:** imposto de renda, seguro, planejamento estratégico.',
      ],
    },
    {
      t: 'p',
      texto:
        'Para um produto de frequência mensal, DAU/MAU alto seria um péssimo sinal — significaria que o cliente está tendo trabalho demais. Nesses casos, a métrica certa não é frequência: é **conclusão do ciclo** (o cliente fez o que precisava, no prazo) e retenção entre ciclos.',
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Quando a frequência não é o alvo',
      texto:
        'Para produtos de baixa frequência natural, o loop se constrói fora do momento de uso: relatório periódico por e-mail, resumo do que mudou, lembrete do próximo ciclo. O produto some, mas a marca permanece presente.',
    },
    { t: 'h2', texto: 'Experimentos de engajamento' },
    {
      t: 'checklist',
      itens: [
        'Notificação ligada a um evento real, contra notificação genérica de saudade',
        'Levar direto ao conteúdo específico, contra abrir a tela inicial',
        'Resumo periódico do valor gerado (economia, progresso, resultados)',
        'Mecânica de sequência ou progresso visível, para produtos de uso frequente',
        'Reengajamento de quem ficou N dias sem usar, com conteúdo em vez de apelo',
        'Marcos comemorados: primeiro mês, centésimo item, um ano de uso',
      ],
    },
  ],
  resumoFinal: [
    'O loop de hábito tem quatro partes: gatilho, ação simples, recompensa variável e investimento acumulado.',
    'Gatilhos são o elemento mais testável e o de resultado mais rápido — trate-os como anúncios.',
    'Sempre meça desinstalação e desativação junto com retorno: frequência demais destrói a base.',
    'Aumente o custo de saída acumulando valor, nunca dificultando o cancelamento.',
    'Frequência alta só é boa quando corresponde ao ritmo natural do problema.',
  ],
  aplicarHoje: [
    'Desenhe o loop do seu produto nas quatro etapas e identifique qual delas é a mais frágil.',
    'Verifique para onde suas notificações levam: se abrem a tela inicial, corrija para o conteúdo específico.',
    'Defina a contra-métrica de engajamento (desativação, desinstalação ou satisfação) e comece a acompanhá-la.',
  ],
  relacionados: {
    casos: ['duolingo-streaks', 'spotify-wrapped', 'amazon-recomendacao'],
    temas: ['app-consumer', 'email-ciclo-de-vida'],
  },
}
