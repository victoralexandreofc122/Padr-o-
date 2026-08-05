export default {
  id: 'escrever-hipoteses',
  etapa: 'experimentacao',
  titulo: 'Como escrever hipóteses que prestam',
  resumo:
    'A estrutura de quatro partes que separa experimento de palpite, e os erros que invalidam o teste antes dele começar.',
  duracao: 13,
  tags: ['experimentação', 'hipótese', 'método'],
  objetivos: [
    'Escrever hipóteses com evidência, mudança, efeito e critério mensurável',
    'Definir a métrica principal e as contra-métricas antes de rodar',
    'Reconhecer hipóteses que não deveriam virar teste',
    'Transformar achados de pesquisa em backlog de experimentos',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Uma hipótese bem escrita faz três coisas ao mesmo tempo: força você a ter evidência antes de agir, define o sucesso antes do resultado aparecer, e deixa o aprendizado registrado mesmo quando o teste perde. É o documento mais barato e mais subestimado de growth.',
    },
    { t: 'h2', texto: 'A estrutura completa' },
    {
      t: 'formula',
      nome: 'Modelo de hipótese',
      corpo:
        'Porque observamos [EVIDÊNCIA], acreditamos que [MUDANÇA] para [PÚBLICO] vai [EFEITO] em [MÉTRICA]. Saberemos que funcionou se [MÉTRICA] for de [X] para [Y] em [PRAZO].',
    },
    {
      t: 'p',
      texto: 'Cada parte existe por um motivo específico:',
    },
    {
      t: 'tabela',
      colunas: ['Elemento', 'Por que é obrigatório', 'Sinal de que está fraco'],
      linhas: [
        [
          'Evidência',
          'Separa hipótese de palpite e ancora a discussão em dado',
          '"Achamos que…", "o concorrente faz assim"',
        ],
        [
          'Mudança',
          'Precisa ser específica o bastante para alguém implementar',
          '"Melhorar a experiência", "otimizar a página"',
        ],
        [
          'Público',
          'Define quem entra no teste e evita diluir o efeito',
          'Ausente, ou "todos os usuários" sem necessidade',
        ],
        [
          'Métrica',
          'Uma só. Duas métricas principais é nenhuma',
          'Lista de três ou quatro indicadores',
        ],
        [
          'Critério (X → Y em prazo)',
          'Impede que o sucesso seja redefinido depois do resultado',
          '"Esperamos aumentar", sem número nem data',
        ],
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'Uma hipótese completa',
      texto:
        '"Porque **62% dos visitantes abandonam no formulário de 9 campos** e 4 de 6 pessoas no teste de usabilidade travaram no campo de CNPJ, acreditamos que **reduzir o formulário para 3 campos e pedir o CNPJ depois do cadastro** para **visitantes vindos de busca paga** vai **aumentar** a **conversão de visitante em lead**. Saberemos que funcionou se a conversão for de **2,1% para 2,8% em 3 semanas**."',
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'O teste da falsificabilidade',
      texto:
        'Pergunte: **existe algum resultado possível que me faria concluir que eu estava errado?** Se não existe, você não tem uma hipótese — tem uma crença. E crença não se testa, se defende.',
    },
    { t: 'h2', texto: 'Métrica principal e contra-métricas' },
    {
      t: 'p',
      texto:
        'Escolher **uma** métrica principal é uma disciplina difícil e essencial. Com duas ou três, sempre haverá uma que subiu — e o teste sempre "vence".',
    },
    {
      t: 'p',
      texto:
        'As contra-métricas existem para impedir que você ganhe na etapa medida e perca no negócio. Toda hipótese precisa de pelo menos uma.',
    },
    {
      t: 'tabela',
      colunas: ['Se a métrica principal é…', 'A contra-métrica precisa ser…'],
      linhas: [
        ['Conversão de visitante em lead', 'Taxa de qualificação desses leads'],
        ['Taxa de ativação', 'Retenção em D30 de quem ativou'],
        ['Pedidos no mês', 'Margem de contribuição por pedido'],
        ['Cliques na notificação', 'Taxa de desativação de notificações'],
        ['Contratos fechados', 'Churn em 90 dias por coorte de venda'],
        ['Tempo de uso do app', 'Satisfação declarada e desinstalação'],
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O experimento que "venceu" e piorou o negócio',
      texto:
        'Reduzir o formulário de 9 para 1 campo dobra a conversão em lead — e frequentemente derruba a taxa de qualificação pela metade, dando ao comercial o dobro de trabalho para o mesmo número de vendas. Sem contra-métrica, esse teste vai para o relatório como sucesso.',
    },
    { t: 'h2', texto: 'De onde vêm as boas hipóteses' },
    {
      t: 'p',
      texto:
        'Hipóteses fortes não vêm de brainstorm. Elas vêm de cinco fontes, em ordem aproximada de qualidade:',
    },
    {
      t: 'ol',
      itens: [
        '**Análise de funil.** A etapa com maior perda absoluta gera as hipóteses de maior impacto potencial. Comece sempre por aqui.',
        '**Pesquisa qualitativa.** Entrevistas e respostas de cancelamento revelam causas que o painel nunca mostra.',
        '**Gravações e testes de usabilidade.** Ver alguém travando em uma tela produz hipóteses óbvias que ninguém tinha imaginado.',
        '**Experimentos anteriores.** Um teste que venceu sugere a próxima iteração; um que perdeu ensina onde não insistir.',
        '**Casos de outras empresas.** Útil como inspiração, desde que traduzido para o seu contexto — nunca copiado direto.',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'A fonte mais fraca',
      texto:
        '"Vi um concorrente fazendo" é a origem mais comum e a menos confiável de hipótese. Você não sabe se funcionou para ele, nem se as condições são as mesmas. Se for usar, transforme em pergunta de pesquisa antes de virar teste.',
    },
    { t: 'h2', texto: 'Quando NÃO testar' },
    {
      t: 'p',
      texto:
        'Nem toda mudança precisa de experimento. Testar o que não precisa consome tempo e credibilidade do programa.',
    },
    {
      t: 'ul',
      itens: [
        '**Correção óbvia.** Um erro de digitação, um link quebrado, um botão que não funciona — corrija, não teste.',
        '**Volume insuficiente.** Se a conta de amostra dá 90 dias de teste, o mercado muda antes do resultado. Prefira mudança grande ou pesquisa qualitativa.',
        '**Risco assimétrico.** Se o pior caso é inaceitável (jurídico, segurança, confiança do cliente), não teste com clientes reais.',
        '**Decisão estratégica.** Entrar em um novo mercado ou reposicionar a marca não cabe em uma janela de duas semanas.',
        '**Já está decidido.** Se a mudança acontecerá independentemente do resultado, o teste é teatro. Faça a mudança e meça o antes e depois com honestidade.',
      ],
    },
    { t: 'h2', texto: 'Erros que invalidam antes de começar' },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Hipótese pronta para rodar',
        itens: [
          'Evidência quantitativa ou qualitativa citada',
          'Mudança específica, que alguém consegue implementar sem perguntar nada',
          'Uma métrica principal e ao menos uma contra-métrica',
          'Valor de partida, valor-alvo e prazo definidos',
          'Amostra necessária calculada antes',
        ],
      },
      ruim: {
        titulo: 'Hipótese que vai dar problema',
        itens: [
          'Muda cinco coisas ao mesmo tempo',
          'Métrica definida como "melhorar a experiência"',
          'Sem prazo — roda até alguém lembrar de olhar',
          'Critério de sucesso que será escrito depois',
          'Público mal definido, misturando quem nem viu a mudança',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Ferramenta pronta',
      texto:
        'O [Criador de Hipóteses](/hipoteses) monta essa estrutura campo a campo, calcula a priorização por ICE, RICE ou PXL, sugere experimentos por etapa do funil e guarda o backlog com o campo de aprendizado.',
    },
  ],
  resumoFinal: [
    'Hipótese = evidência + mudança + público + efeito em uma métrica + critério com número e prazo.',
    'Se nenhum resultado possível provaria que você está errado, é crença, não hipótese.',
    'Uma métrica principal só, sempre acompanhada de pelo menos uma contra-métrica.',
    'As melhores hipóteses vêm do funil e da pesquisa; "o concorrente faz" é a pior fonte.',
    'Nem tudo precisa de teste: correção óbvia, volume insuficiente e risco assimétrico ficam de fora.',
  ],
  aplicarHoje: [
    'Pegue as três últimas mudanças que vocês fizeram e reescreva cada uma como hipótese completa.',
    'Para cada hipótese do backlog, defina a contra-métrica que não pode piorar.',
    'Elimine do backlog tudo que não tem evidência — e mande esses itens para a lista de pesquisa.',
  ],
  relacionados: {
    casos: ['booking-experimentacao', 'netflix-thumbnails'],
    temas: ['cro-landing-pages'],
  },
}
