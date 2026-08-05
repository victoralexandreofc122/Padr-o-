export default {
  id: 'analise-de-funil',
  etapa: 'pesquisa',
  titulo: 'Análise de funil: encontrando o gargalo',
  resumo:
    'Como transformar o funil em números, achar a etapa que está custando mais caro e priorizar sem discussão.',
  duracao: 14,
  tags: ['dados', 'funil', 'diagnóstico', 'conversão'],
  objetivos: [
    'Montar o funil com números reais e calcular conversão etapa a etapa',
    'Priorizar pela maior perda absoluta, e não pela taxa mais feia',
    'Segmentar o funil para descobrir onde a média está mentindo',
    'Estimar o impacto financeiro de melhorar cada etapa',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'A análise de funil é a ferramenta de diagnóstico mais poderosa de growth, e também a mais simples. Ela responde a única pergunta que importa antes de investir qualquer coisa: **onde estamos perdendo mais gente, e quanto isso vale?**',
    },
    { t: 'h2', texto: 'Montando o funil' },
    {
      t: 'p',
      texto:
        'Um funil útil tem entre 4 e 6 etapas. Menos que isso esconde o problema; mais que isso vira relatório que ninguém lê. Cada etapa precisa de um evento medível, não de uma descrição.',
    },
    {
      t: 'exemplo',
      rotulo: 'Funil de exemplo — e-commerce, último mês',
      itens: [
        'Visitantes: **48.000**',
        'Visualizaram produto: **19.200** (40,0% dos visitantes)',
        'Adicionaram ao carrinho: **4.800** (25,0% de quem viu produto)',
        'Iniciaram o checkout: **2.160** (45,0% dos carrinhos)',
        'Concluíram a compra: **821** (38,0% dos checkouts)',
        'Conversão total: **1,71%**',
      ],
    },
    {
      t: 'p',
      texto:
        'Com esses números, a discussão deixa de ser sobre opinião. Vamos calcular a perda absoluta de cada passagem — o número de pessoas que somem em cada degrau:',
    },
    {
      t: 'tabela',
      colunas: ['Passagem', 'Taxa', 'Pessoas perdidas', 'Prioridade'],
      linhas: [
        ['Visitante → viu produto', '40,0%', '28.800', 'Alta (mas é topo de funil)'],
        ['Viu produto → carrinho', '25,0%', '14.400', 'Alta'],
        ['Carrinho → checkout', '45,0%', '2.640', 'Média'],
        ['Checkout → compra', '38,0%', '1.339', '**A mais barata de melhorar**'],
      ],
      alinharNum: [1, 2],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'Perda absoluta x facilidade',
      texto:
        'A maior perda em números absolutos está no topo, mas topo de funil sempre perde muito — parte dessa gente nunca teve intenção de comprar. A etapa **checkout → compra** perde menos gente, mas cada pessoa ali já demonstrou intenção máxima. Ganhar 10 pontos nessa etapa é muito mais barato e mais provável do que no topo.',
    },
    { t: 'h2', texto: 'A conta que resolve a discussão' },
    {
      t: 'p',
      texto:
        'Priorização vira consenso quando você coloca dinheiro na frente. Estime o impacto de uma melhoria realista em cada etapa, mantendo tudo o mais constante:',
    },
    {
      t: 'formula',
      nome: 'Impacto de melhorar uma etapa',
      corpo:
        'Clientes ganhos = Volume da etapa × (nova taxa − taxa atual) × conversão das etapas seguintes',
      nota: 'Multiplique pelo ticket médio e pela margem para chegar ao valor em reais.',
    },
    {
      t: 'exemplo',
      rotulo: 'Comparando três melhorias — ticket médio R$ 180',
      itens: [
        '**Checkout → compra, de 38% para 45%** (+7 pontos): 2.160 × 0,07 = **151 pedidos a mais**, ou ~R$ 27.200/mês.',
        '**Carrinho → checkout, de 45% para 52%** (+7 pontos): 4.800 × 0,07 × 0,38 = **128 pedidos**, ou ~R$ 23.000/mês.',
        '**Visitante → produto, de 40% para 44%** (+4 pontos): 48.000 × 0,04 × 0,25 × 0,45 × 0,38 = **82 pedidos**, ou ~R$ 14.800/mês.',
        'Conclusão: a melhoria mais próxima do fundo do funil rende quase o dobro da do topo — e costuma exigir menos esforço.',
      ],
    },
    {
      t: 'p',
      texto:
        'Repare no mecanismo: melhorias no topo do funil são **diluídas** por todas as taxas seguintes. Melhorias no fundo chegam inteiras ao resultado. Essa é a razão matemática pela qual otimizar o fim do funil quase sempre vence.',
    },
    { t: 'h2', texto: 'Onde a média mente' },
    {
      t: 'p',
      texto:
        'Um funil agregado esconde mais do que revela. As três segmentações que mais produzem descobertas:',
    },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Por dispositivo',
          texto:
            'É comum o celular representar 70% do tráfego e converter metade do computador. Se for o seu caso, o problema não é o funil inteiro — é o funil no celular, e a solução é específica.',
        },
        {
          titulo: 'Por canal de origem',
          texto:
            'Compare o funil completo de cada canal. Um canal que converte bem até o carrinho e desaba no checkout costuma estar atraindo público com expectativa errada de preço ou prazo.',
        },
        {
          titulo: 'Por segmento de cliente',
          texto:
            'Novo x recorrente, plano pequeno x grande, região. Um funil ruim na média pode ser excelente para o seu ICP e péssimo para quem não deveria estar ali.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O paradoxo que confunde times',
      texto:
        'É possível a conversão melhorar em **todos** os segmentos e piorar no total — basta a proporção entre os segmentos mudar (se cresce a fatia do segmento que converte pior). Por isso, nunca leia a taxa agregada sem olhar a composição.',
    },
    { t: 'h2', texto: 'Do "onde" para o "porquê"' },
    {
      t: 'p',
      texto:
        'O funil aponta a etapa. Ele não explica a causa. Para isso, quatro instrumentos, na ordem de custo:',
    },
    {
      t: 'ul',
      itens: [
        '**Faça você mesmo o caminho.** Complete a compra ou o cadastro no celular, como cliente. Você vai encontrar pelo menos um problema em 20 minutos.',
        '**Gravações de sessão.** Assista a 10 sessões de gente que abandonou naquela etapa. Padrões saltam aos olhos.',
        '**Pergunte a quem passou.** "O que quase te impediu de comprar?" no e-mail pós-compra revela objeções que a página não responde.',
        '**Teste de usabilidade.** Cinco pessoas do público tentando concluir a tarefa, em voz alta. É o método mais eficiente por real gasto.',
      ],
    },
    { t: 'h2', texto: 'Erros comuns de leitura' },
    {
      t: 'tabela',
      colunas: ['Erro', 'Consequência', 'Correção'],
      linhas: [
        [
          'Comparar taxas com "benchmark de mercado"',
          'Conclusão errada — a definição de etapa do outro é diferente da sua',
          'Compare com o seu próprio histórico',
        ],
        [
          'Ignorar sazonalidade',
          'Achar que a queda de janeiro foi causada pela mudança de dezembro',
          'Compare com o mesmo período do ano anterior',
        ],
        [
          'Somar meses e olhar o agregado',
          'Perde a tendência e mistura coortes',
          'Acompanhe a série mês a mês',
        ],
        [
          'Otimizar a etapa mais fácil',
          'Ganho pequeno, esforço igual',
          'Priorize pelo impacto financeiro estimado',
        ],
        [
          'Considerar só quem converteu',
          'Otimiza para quem já ia comprar',
          'A informação está em quem abandonou',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Ferramenta pronta',
      texto:
        'O [Diagnóstico de Growth](/diagnostico) aponta a dimensão mais frágil do seu negócio, e o exercício [Mapear o funil](/exercicios) tem os campos prontos para você fazer esta análise com os seus números.',
    },
  ],
  resumoFinal: [
    'Funil útil tem de 4 a 6 etapas, cada uma com um evento medível.',
    'Calcule a perda absoluta de cada passagem, não apenas a taxa.',
    'Melhorias no fundo do funil chegam inteiras ao resultado; as do topo são diluídas pelas taxas seguintes.',
    'Segmente por dispositivo, canal e tipo de cliente — a média quase sempre esconde o problema real.',
    'O funil diz onde; gravação, teste de usabilidade e pergunta ao cliente dizem por quê.',
  ],
  aplicarHoje: [
    'Monte o funil do último mês com números reais e calcule a perda absoluta de cada passagem.',
    'Estime em reais o ganho de melhorar cada etapa em 5 pontos e ordene por valor.',
    'Complete você mesmo o funil pelo celular, como cliente, e anote tudo que atrapalhou.',
  ],
  relacionados: {
    casos: ['booking-experimentacao', 'amazon-recomendacao'],
    temas: ['cro-landing-pages', 'ecommerce'],
  },
}
