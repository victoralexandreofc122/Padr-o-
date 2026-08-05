export default {
  id: 'desenho-de-experimentos',
  etapa: 'experimentacao',
  titulo: 'Desenho de experimentos e testes A/B',
  resumo:
    'Como montar um teste que responde à pergunta que você fez — e não a outra qualquer.',
  duracao: 15,
  tags: ['experimentação', 'teste a/b', 'método', 'cro'],
  objetivos: [
    'Escolher o tipo de teste adequado ao seu volume e à sua pergunta',
    'Definir amostra e duração antes de rodar',
    'Evitar os erros de desenho que contaminam o resultado',
    'Testar quando não há volume para um A/B clássico',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Um experimento mal desenhado não é neutro: ele produz uma conclusão errada com aparência de rigor, e essa conclusão vira decisão. É pior do que não ter testado — porque você agora tem confiança em algo falso.',
    },
    { t: 'h2', texto: 'Escolhendo o tipo de teste' },
    {
      t: 'tabela',
      colunas: ['Tipo', 'Como funciona', 'Quando usar', 'Cuidado'],
      linhas: [
        [
          'A/B clássico',
          'Público dividido entre duas versões ao mesmo tempo',
          'Volume suficiente e mudança isolada',
          'Exige amostra que muita empresa não tem',
        ],
        [
          'A/B/n',
          'Três ou mais variações simultâneas',
          'Ideias muito diferentes entre si',
          'Cada variação extra aumenta a amostra necessária',
        ],
        [
          'Multivariado',
          'Testa combinações de vários elementos',
          'Volume altíssimo e vontade de entender interação',
          'Amostra cresce de forma multiplicativa — raramente vale',
        ],
        [
          'Antes e depois',
          'Compara períodos consecutivos',
          'Pouco volume, mudança grande',
          'Sazonalidade e efeitos externos contaminam',
        ],
        [
          'Teste geográfico',
          'Uma região recebe, outra não',
          'Mídia offline, operação, preço',
          'Regiões precisam ser comparáveis',
        ],
        [
          'Teste de porta pintada',
          'Oferece algo que ainda não existe e mede interesse',
          'Validar demanda antes de construir',
          'Exige honestidade com quem clicou',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A pergunta define o teste',
      texto:
        '"Qual das duas versões converte mais?" pede A/B. "Existe demanda para isso?" pede porta pintada. "Essa campanha de rádio funciona?" pede teste geográfico. Escolher o instrumento errado é a causa mais comum de resultado inconclusivo.',
    },
    { t: 'h2', texto: 'As cinco decisões antes de rodar' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Métrica principal — uma só',
          texto:
            'Definida por escrito, antes. Com duas ou três métricas principais, alguma sempre sobe e o teste sempre "vence". Escolha a que está mais próxima do resultado de negócio e que o teste consegue mover.',
        },
        {
          titulo: 'Contra-métricas',
          texto:
            'O que não pode piorar. Sem elas, você pode ganhar na etapa medida e perder no negócio — mais leads de pior qualidade, mais pedidos com menos margem.',
        },
        {
          titulo: 'Tamanho de amostra',
          texto:
            'Calculado a partir da conversão atual e do efeito mínimo que você quer detectar. Este número define se o teste é viável antes de você gastar duas semanas nele.',
        },
        {
          titulo: 'Duração mínima',
          texto:
            'Pelo menos dois ciclos semanais completos, mesmo que a amostra seja atingida antes. Comportamento de segunda é diferente do de sábado, e um teste que roda três dias mede o dia da semana, não a mudança.',
        },
        {
          titulo: 'Critério de decisão',
          texto:
            'O que você fará com cada resultado possível: vence → escala; perde → mata; inconclusivo → itera ou arquiva. Combinado antes, evita a discussão emocional depois.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O erro que invalida mais testes no mundo',
      texto:
        'Olhar o resultado todo dia e parar quando está ganhando. A significância aparece e desaparece várias vezes ao longo de um teste; quem espia e para no pico transforma ruído em "vitória". Defina a duração antes e só olhe no fim — ou use uma metodologia sequencial preparada para múltiplas checagens.',
    },
    { t: 'h2', texto: 'Uma mudança por vez (quase sempre)' },
    {
      t: 'p',
      texto:
        'Se você mudar título, imagem, botão e preço ao mesmo tempo e vencer, aprendeu que o conjunto é melhor — mas não sabe o que causou, não consegue repetir o efeito em outro lugar e não sabe se algum elemento estava atrapalhando.',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Teste isolado',
        itens: [
          'Uma mudança clara e descritível em uma frase',
          'Gera aprendizado transferível para outras páginas',
          'Resultado explicável para quem não acompanhou',
          'Permite iterar com precisão na próxima rodada',
        ],
      },
      ruim: {
        titulo: 'Quando vale mudar tudo',
        itens: [
          'Volume muito baixo: só efeito grande é detectável',
          'A página atual é ruim em todos os aspectos',
          'Você quer descobrir o teto antes de refinar',
          'Aceite: você vai saber SE funciona, não POR QUE',
        ],
      },
    },
    {
      t: 'p',
      texto:
        'A estratégia madura combina os dois: um teste radical para achar a direção certa, seguido de testes isolados para entender e refinar o que funcionou.',
    },
    { t: 'h2', texto: 'Erros de desenho que contaminam o resultado' },
    {
      t: 'tabela',
      colunas: ['Erro', 'O que acontece', 'Como evitar'],
      linhas: [
        [
          'Divisão desbalanceada de público',
          'Um grupo recebe perfil diferente do outro',
          'Divisão aleatória, verificada nos primeiros dias',
        ],
        [
          'Usuário vê as duas versões',
          'Confusão e comportamento alterado',
          'Fixar a variação por usuário, não por sessão',
        ],
        [
          'Contaminação entre grupos',
          'Um grupo conta para o outro sobre a mudança',
          'Isolar por região ou por conta, quando aplicável',
        ],
        [
          'Efeito de novidade',
          'Ganho some depois de 2 semanas',
          'Rodar por 2+ ciclos e reavaliar depois de um mês',
        ],
        [
          'Amostra contaminada por robô',
          'Números inflados e ruído',
          'Filtrar tráfego não humano antes de analisar',
        ],
        [
          'Mudança externa no meio',
          'Campanha, feriado ou concorrente alteram tudo',
          'Registrar eventos externos e descartar se necessário',
        ],
      ],
    },
    { t: 'h2', texto: 'Testando sem volume' },
    {
      t: 'p',
      texto:
        'A objeção mais legítima ao A/B: "tenho 800 visitas por mês". Verdade — e a resposta não é desistir de experimentar, é trocar o instrumento.',
    },
    {
      t: 'ol',
      itens: [
        '**Teste mudanças grandes.** Com pouco volume, só efeitos grandes são detectáveis. Troque a proposta de valor inteira, não a cor do botão.',
        '**Use métricas antecedentes.** Em vez de medir "compra" (rara), meça "clique no orçamento" ou "visualizou o preço" — eventos mais frequentes que sinalizam a mesma intenção.',
        '**Teste sequencial (antes e depois).** Menos rigoroso, mas útil: 4 semanas antes contra 4 semanas depois, com registro do que mais mudou no período.',
        '**Vá para o qualitativo.** Cinco testes de usabilidade revelam mais do que um A/B sem amostra — e custam quase nada.',
        '**Teste onde há volume.** Você pode não ter tráfego no site, mas ter 2.000 pessoas na lista de e-mail. Teste a mensagem ali.',
        '**Teste no comercial.** Se há vendas por conversa, teste discurso, oferta e objeção com 20 conversas. O retorno é imediato.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Regra de bolso',
      texto:
        'Menos de ~1.000 conversões por mês no evento que você quer melhorar? Priorize mudanças grandes e pesquisa qualitativa. Acima disso, o A/B clássico compensa. A [calculadora de amostra](/hipoteses) dá o número exato para o seu caso em segundos.',
    },
    { t: 'h2', texto: 'Checklist antes de ligar o teste' },
    {
      t: 'checklist',
      itens: [
        'Hipótese escrita, com evidência e critério de sucesso',
        'Métrica principal única definida e instrumentada',
        'Contra-métricas escolhidas',
        'Tamanho de amostra calculado e viável no seu volume',
        'Duração mínima definida (2+ ciclos semanais)',
        'Divisão de público aleatória e fixa por usuário',
        'As duas versões testadas manualmente, inclusive no celular',
        'Rastreamento validado com uma conversão real de ponta a ponta',
        'Decisão pré-combinada para cada resultado possível',
        'Calendário conferido: sem feriado, campanha ou lançamento no meio',
      ],
    },
  ],
  resumoFinal: [
    'A pergunta define o instrumento: A/B, geográfico, antes e depois ou porta pintada resolvem coisas diferentes.',
    'Cinco decisões antes de rodar: métrica única, contra-métricas, amostra, duração e critério de decisão.',
    'Espiar e parar no pico é o erro que mais invalida testes — a significância oscila ao longo do caminho.',
    'Uma mudança por vez gera aprendizado transferível; mudança radical só diz SE funciona, não POR QUÊ.',
    'Sem volume, troque o instrumento: mudanças grandes, métricas antecedentes, qualitativo, e-mail e vendas.',
  ],
  aplicarHoje: [
    'Calcule o tamanho de amostra do próximo teste antes de implementá-lo — pode ser que ele não seja viável.',
    'Escreva a decisão pré-combinada para cada resultado possível e compartilhe com o time.',
    'Verifique se a sua ferramenta fixa a variação por usuário e não por sessão.',
  ],
  relacionados: {
    casos: ['booking-experimentacao', 'netflix-thumbnails'],
    temas: ['cro-landing-pages'],
  },
}
