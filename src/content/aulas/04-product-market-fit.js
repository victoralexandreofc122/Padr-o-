export default {
  id: 'product-market-fit',
  etapa: 'fundamentos',
  titulo: 'Product-Market Fit: como medir antes de escalar',
  resumo:
    'Por que escalar sem PMF destrói empresas, os três testes práticos para medir e o que fazer quando o resultado é negativo.',
  duracao: 14,
  tags: ['fundamentos', 'pmf', 'pesquisa', 'estratégia'],
  objetivos: [
    'Definir product-market fit de forma mensurável, não sentimental',
    'Aplicar o teste de Sean Ellis e ler o resultado corretamente',
    'Usar a curva de retenção como evidência de PMF',
    'Saber o que fazer quando o diagnóstico aponta ausência de PMF',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Product-market fit é o momento em que existe um grupo de pessoas que precisa tanto do seu produto que ficaria genuinamente frustrado se ele desaparecesse. É a única pré-condição real para escalar. Investir em aquisição antes disso é a forma mais rápida e mais cara de descobrir que você não tinha PMF.',
    },
    {
      t: 'citacao',
      texto:
        'Você sempre sabe quando não tem product-market fit. Os clientes não estão obtendo valor do produto, o boca a boca não se espalha, o uso não cresce, os ciclos de venda demoram demais e muitos negócios nunca fecham.',
      autor: 'Marc Andreessen, sobre o conceito que popularizou em 2007',
    },
    { t: 'h2', texto: 'Por que escalar sem PMF é destrutivo' },
    {
      t: 'p',
      texto:
        'A intuição errada é achar que crescimento resolve tudo — que com mais clientes o produto encontra seu lugar. Acontece o oposto, por quatro motivos:',
    },
    {
      t: 'ul',
      itens: [
        '**Você contrata para uma operação que não se sustenta.** Time de vendas, suporte e mídia dimensionados para um volume que só existe enquanto há verba.',
        '**Você queima o mercado.** Cada cliente insatisfeito é alguém que não volta e que conta para outros. Mercados de nicho têm memória longa.',
        '**Você perde o sinal.** Com volume alto vindo de mídia paga, fica impossível distinguir demanda real de demanda comprada.',
        '**Você fica sem tempo.** O dinheiro que financiaria a busca pelo PMF foi gasto escalando a ausência dele.',
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O sinal de alerta mais confiável',
      texto:
        'Se **desligar a mídia paga zera o crescimento**, você tem um canal, não um produto. Faça esse teste por duas semanas antes de aumentar qualquer verba.',
    },
    { t: 'h2', texto: 'Teste 1 — A pergunta de Sean Ellis' },
    {
      t: 'p',
      texto:
        'O método mais usado para transformar PMF em número foi criado por Sean Ellis. Uma única pergunta, enviada a usuários que já experimentaram o produto de verdade:',
    },
    {
      t: 'formula',
      nome: 'A pergunta',
      corpo: '"Como você se sentiria se não pudesse mais usar este produto?"',
      nota: 'Opções: (a) Muito decepcionado · (b) Um pouco decepcionado · (c) Não ficaria decepcionado · (d) Não uso mais',
    },
    {
      t: 'p',
      texto:
        'A referência estabelecida por Ellis a partir de dezenas de startups: **40% ou mais de "muito decepcionado"** indica product-market fit suficiente para escalar. Abaixo disso, o esforço deve ir para o produto e o posicionamento, não para a aquisição.',
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Como não estragar o resultado',
      itens: [
        '**Pergunte só a quem usou de verdade.** Critério comum: usou pelo menos 2 vezes nas últimas 2 semanas. Incluir quem nunca ativou contamina a amostra para baixo e não diz nada útil.',
        '**Não pergunte a quem acabou de se cadastrar.** A pessoa ainda não tem base para responder.',
        '**Busque ao menos 40 a 100 respostas.** Abaixo disso o número oscila demais para servir de base.',
        '**Não conte "um pouco decepcionado" junto.** É justamente a fatia que confunde: são pessoas que gostam do produto mas viveriam bem sem ele.',
      ],
    },
    {
      t: 'p',
      texto:
        'A parte mais valiosa da pesquisa não é o percentual — são as **perguntas abertas de acompanhamento**. Envie sempre estas três:',
    },
    {
      t: 'ol',
      itens: [
        '"Que tipo de pessoa você acha que mais se beneficiaria deste produto?" — os "muito decepcionados" descrevem seu ICP melhor do que qualquer persona que você inventaria.',
        '"Qual é o principal benefício que você obtém?" — as palavras exatas dessa resposta viram a headline da sua landing page.',
        '"Como podemos melhorar o produto para você?" — priorize as respostas dos muito decepcionados e **ignore** as de quem não ficaria decepcionado. Atender quem não se importa dilui o produto para quem se importa.',
      ],
    },
    { t: 'h2', texto: 'Teste 2 — A curva de retenção' },
    {
      t: 'p',
      texto:
        'A evidência mais difícil de falsificar. Pegue todos os usuários que entraram em um mesmo mês e meça quantos continuam ativos a cada período seguinte. O formato da curva conta a história:',
    },
    {
      t: 'tabela',
      colunas: ['Formato da curva', 'O que significa', 'O que fazer'],
      linhas: [
        [
          'Cai e **estabiliza** em um patamar (achata)',
          'Existe um grupo para quem o produto é essencial. Isso é PMF.',
          'Descubra quem é esse grupo e concentre tudo nele',
        ],
        [
          'Cai e **continua caindo** até perto de zero',
          'Não há PMF. O produto resolve uma curiosidade, não um problema.',
          'Volte para a pesquisa; não aumente a verba',
        ],
        [
          'Cai, estabiliza e **sobe** (curva sorriso)',
          'PMF forte com efeito de rede ou de hábito',
          'Escale com agressividade',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A pergunta que resolve',
      texto:
        'A curva **achata** em algum ponto acima de zero? Se sim, existe um núcleo de gente para quem seu produto importa — e o trabalho vira encontrar mais gente parecida. Se não, não há núcleo, e mais aquisição só acelera a perda.',
    },
    {
      t: 'p',
      texto:
        'Faixas de referência de retenção variam muito por categoria: um app de consumo com 25% a 30% de usuários ativos em D30 é considerado forte, enquanto um SaaS B2B com uso semanal esperado deveria ficar bem acima disso. Compare-se com a sua própria curva de meses anteriores antes de comparar com benchmark de fora.',
    },
    { t: 'h2', texto: 'Teste 3 — Os sinais qualitativos' },
    {
      t: 'p',
      texto:
        'Nem tudo cabe em métrica. Estes sinais aparecem antes dos números e valem como termômetro:',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Sinais de que existe PMF',
        itens: [
          'Clientes chegam por indicação sem você pedir',
          'As pessoas reclamam quando o produto cai — porque dependem dele',
          'Vendas fecham mais rápido do que você esperava',
          'Clientes improvisam usos que você não previu',
          'Você luta para dar conta da demanda, não para gerá-la',
        ],
      },
      ruim: {
        titulo: 'Sinais de que não existe',
        itens: [
          'Todo cliente novo veio de esforço direto de venda ou mídia',
          'Elogios genéricos ("legal!") sem uso recorrente',
          'Ciclos de venda que se arrastam e somem no silêncio',
          'Clientes pedem descontos constantes para permanecer',
          'Você precisa explicar muito para a pessoa entender o valor',
        ],
      },
    },
    { t: 'h2', texto: 'O resultado deu abaixo de 40%. E agora?' },
    {
      t: 'p',
      texto:
        'Não é sentença de morte — é direção de trabalho. O caminho mais eficiente foi popularizado por Rahul Vohra, do Superhuman, e funciona em três movimentos:',
    },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Segmente os "muito decepcionados"',
          texto:
            'Mesmo com 22% no total, esse grupo existe. Quem são? Que cargo ocupam, que problema tinham, como usam o produto? Descreva esse segmento com precisão — ele é a semente do seu PMF.',
        },
        {
          titulo: 'Otimize o produto para esse grupo, e só para ele',
          texto:
            'Pegue os pedidos de melhoria dos muito decepcionados e ignore os pedidos de quem não se importa. Isso parece contraintuitivo — estreitar o público — mas concentrar o produto em quem já ama é o que move o percentual.',
        },
        {
          titulo: 'Meça de novo em ciclos',
          texto:
            'Refaça a pesquisa a cada 1 a 2 meses e acompanhe o percentual subir. O Superhuman relatou publicamente ter levado esse indicador de 22% para 58% seguindo exatamente esse processo. Trate o número como métrica de acompanhamento, não como diagnóstico único.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'A decisão estratégica embutida',
      texto:
        'Estreitar o público para aumentar a intensidade do amor é quase sempre melhor do que alargá-lo para aumentar o alcance. Um produto que 100 pessoas amam vale mais do que um que 10.000 acham "ok" — porque as 100 voltam, pagam e indicam.',
    },
    { t: 'h2', texto: 'PMF não é permanente' },
    {
      t: 'p',
      texto:
        'Um erro comum é tratar PMF como um marco atingido uma vez. Mercado muda, concorrente melhora, o cliente ideal amadurece. Empresas que pararam de medir descobriram tarde demais que o encaixe havia se desfeito. Reveja a pesquisa a cada 6 meses e sempre que entrar em um segmento novo — cada segmento novo tem seu próprio PMF a conquistar.',
    },
  ],
  resumoFinal: [
    'PMF é pré-condição para escalar: sem ele, aquisição acelera o prejuízo.',
    'Teste de Sean Ellis: 40%+ de "muito decepcionado" entre usuários ativos é a referência para escalar.',
    'A curva de retenção que achata acima de zero é a evidência mais difícil de falsificar.',
    'Abaixo de 40%: segmente os muito decepcionados, otimize só para eles e meça de novo.',
    'PMF não é permanente e é específico por segmento — reavalie a cada 6 meses.',
  ],
  aplicarHoje: [
    'Monte a pesquisa de Sean Ellis com as 4 perguntas e envie para quem usou o produto ao menos 2 vezes nas últimas 2 semanas.',
    'Levante a retenção de uma coorte de 3 meses atrás e veja se a curva achata ou vai a zero.',
    'Desligue (ou reduza pela metade) a mídia paga por 2 semanas e observe o que sobra de crescimento orgânico.',
  ],
  relacionados: {
    casos: ['superhuman-pmf', 'airbnb-fotografia'],
    temas: ['saas-b2b', 'onboarding'],
  },
}
