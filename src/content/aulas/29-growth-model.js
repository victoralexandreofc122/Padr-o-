export default {
  id: 'growth-model',
  etapa: 'maquina',
  titulo: 'Growth model: simulando o crescimento em planilha',
  resumo:
    'Como ligar as alavancas do funil ao resultado financeiro e descobrir, antes de investir, o que realmente move o ponteiro.',
  duracao: 15,
  tags: ['processo', 'modelo', 'planejamento', 'financeiro'],
  objetivos: [
    'Montar um modelo que liga funil a receita',
    'Descobrir qual alavanca tem mais impacto no seu caso específico',
    'Testar metas quanto à viabilidade antes de assumi-las',
    'Usar o modelo para priorizar experimentos, não para prever o futuro',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Um growth model é uma planilha que liga as alavancas do funil ao resultado financeiro. Ele não serve para prever o futuro — nenhum modelo faz isso. Serve para responder perguntas do tipo *"se melhorarmos a ativação em 10 pontos, o que acontece com a receita daqui a um ano?"* antes de gastar um trimestre tentando.',
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'Para que ele realmente serve',
      texto:
        'Um modelo bem-feito responde três perguntas em minutos: **qual alavanca importa mais**, **essa meta é possível** e **o que precisa ser verdade** para o plano funcionar. É a ferramenta de priorização mais subestimada em growth.',
    },
    { t: 'h2', texto: 'A estrutura básica' },
    {
      t: 'p',
      texto:
        'Todo growth model tem três camadas: entradas (o que você controla), motor (as contas) e saídas (o resultado). Comece simples — uma planilha de duas abas resolve.',
    },
    {
      t: 'formula',
      nome: 'Motor de um negócio recorrente',
      corpo:
        'Clientes no fim do mês = clientes do início + novos − perdidos\nnovos = tráfego × conversão × ativação\nperdidos = clientes do início × churn\nReceita = clientes × ticket',
      nota: 'Repita mês a mês por 12 a 24 meses e você tem o modelo.',
    },
    {
      t: 'tabela',
      colunas: ['Camada', 'Exemplos de linha'],
      linhas: [
        [
          'Entradas',
          'Tráfego mensal · conversão visitante→cadastro · taxa de ativação · conversão em pagante · churn mensal · ticket médio · margem bruta · investimento em mídia',
        ],
        [
          'Motor',
          'Novos clientes · clientes perdidos · base acumulada · receita · CAC · LTV · payback',
        ],
        [
          'Saídas',
          'Receita mês a mês · base de clientes · lucro bruto · caixa consumido · LTV/CAC',
        ],
      ],
    },
    { t: 'h2', texto: 'Descobrindo a alavanca que importa' },
    {
      t: 'p',
      texto:
        'Com o modelo montado, faça a análise mais útil que existe: mude **uma** entrada por vez em 10% e veja o efeito na receita de 12 meses. O resultado costuma surpreender e contradizer a intuição do time.',
    },
    {
      t: 'exemplo',
      rotulo: 'Análise de sensibilidade — SaaS típico',
      itens: [
        'Situação inicial: 20.000 visitantes/mês, 3% de conversão, 35% de ativação, 30% viram pagantes, churn de 5%/mês, ticket R$ 200.',
        '**+10% no tráfego:** receita em 12 meses sobe ~10%.',
        '**+10% na conversão:** receita sobe ~10%.',
        '**+10% na ativação:** receita sobe ~10%.',
        '**−10% no churn** (de 5% para 4,5%): receita sobe **~11%** e continua crescendo depois — o efeito é composto, os outros não.',
        '**−20% no churn** (de 5% para 4%): receita sobe **~24%** em 12 meses e a diferença aumenta a cada mês.',
      ],
    },
    {
      t: 'p',
      texto:
        'É por isso que retenção domina os outros fatores no longo prazo: melhorar tráfego é um ganho único que se repete; reduzir churn muda a **taxa de acumulação da base**, e o efeito se multiplica mês após mês.',
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'A sensibilidade é específica do seu negócio',
      texto:
        'Em negócios transacionais sem recorrência, o churn pesa menos e a frequência de compra pesa mais. Não copie a conclusão do exemplo: rode a análise com os **seus** números. É exatamente por isso que o modelo existe.',
    },
    { t: 'h2', texto: 'Testando a viabilidade de uma meta' },
    {
      t: 'p',
      texto:
        'A aplicação mais política — e mais útil — do modelo é transformar uma meta em uma conta verificável. Metas são frequentemente definidas por desejo; o modelo revela o que elas exigem.',
    },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Coloque a meta como saída',
          texto:
            '"Queremos triplicar a receita em 12 meses." Fixe esse número no fim do modelo.',
        },
        {
          titulo: 'Descubra o que precisa ser verdade',
          texto:
            'Ajuste as entradas até chegar lá. Talvez exija triplicar o tráfego, ou dobrar a conversão e cortar o churn pela metade ao mesmo tempo.',
        },
        {
          titulo: 'Confronte com a realidade',
          texto:
            'Triplicar o tráfego significa triplicar a verba? A margem suporta o CAC resultante? A conversão que o plano exige já foi atingida por alguém no seu mercado?',
        },
        {
          titulo: 'Ajuste a meta ou o plano',
          texto:
            'Aqui a conversa muda de qualidade. Em vez de discutir se a meta é "ambiciosa demais", discute-se qual das premissas é implausível — e isso tem resposta.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'O valor político do modelo',
      texto:
        'Ele tira a discussão do campo da opinião. "A meta exige que a conversão vá de 2% para 5,5%, e nunca passamos de 2,4% em nenhum mês" é um argumento verificável. "Acho a meta agressiva" não é.',
    },
    { t: 'h2', texto: 'Regras para o modelo não mentir' },
    {
      t: 'ul',
      itens: [
        '**Use números reais como ponto de partida.** Um modelo alimentado por otimismo produz planos que nunca se cumprem.',
        '**Não assuma melhoria linear infinita.** Conversão não vai de 2% a 20%; churn não vai a zero. Todo indicador tem teto prático.',
        '**Inclua a deterioração do CAC.** Escalar mídia sempre encarece a aquisição. Um modelo com CAC constante é ficção otimista.',
        '**Modele três cenários.** Pessimista, realista e otimista. O cenário único cria falsa precisão e vira compromisso indevido.',
        '**Confronte com o realizado todo mês.** Um modelo que nunca é comparado com a realidade não melhora — e perde a credibilidade na primeira divergência.',
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O erro mais comum',
      texto:
        'Assumir que todas as melhorias acontecem ao mesmo tempo e se somam. "Vamos melhorar conversão, ativação, ticket e churn em 20% cada" produz um número lindo e impossível. Modele uma melhoria de cada vez, com prazos escalonados e realistas.',
    },
    { t: 'h2', texto: 'Usando o modelo para priorizar' },
    {
      t: 'p',
      texto:
        'Esta é a ligação direta com o resto da trilha: antes de escolher o próximo experimento, veja qual entrada do modelo ele move e qual o impacto simulado dessa melhoria.',
    },
    {
      t: 'tabela',
      colunas: ['Experimento', 'Entrada que move', 'Impacto simulado em 12 meses'],
      linhas: [
        ['Reduzir campos do formulário', 'Conversão visitante→cadastro', '+4% de receita'],
        ['Projeto de exemplo no onboarding', 'Taxa de ativação', '+9% de receita'],
        ['Régua de recuperação de pagamento', 'Churn', '+15% de receita'],
        ['Novo criativo de anúncio', 'Tráfego', '+3% de receita'],
      ],
      nota:
        'Valores ilustrativos. O ponto é o método: o modelo transforma "qual testar primeiro?" em uma comparação numérica.',
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Ferramentas prontas',
      texto:
        'As [calculadoras de KPI](/kpis/calculadoras) fazem as contas de LTV, CAC, payback e movimentos de MRR que alimentam o modelo, e o [painel de KPIs](/kpis) guarda os valores atuais que servem de ponto de partida.',
    },
  ],
  resumoFinal: [
    'Growth model liga funil a receita: serve para priorizar e testar viabilidade, não para prever o futuro.',
    'Mude uma entrada por vez em 10% e compare o efeito — é assim que se descobre a alavanca real.',
    'Retenção domina no longo prazo porque muda a taxa de acumulação, e não apenas o volume de entrada.',
    'Use o modelo para transformar meta em conta verificável: revela qual premissa é implausível.',
    'Modele três cenários, inclua deterioração do CAC e confronte com o realizado todo mês.',
  ],
  aplicarHoje: [
    'Monte um modelo de 12 meses em planilha com as suas entradas reais do último mês fechado.',
    'Rode a análise de sensibilidade: +10% em cada entrada, uma por vez, e ordene pelo efeito na receita.',
    'Pegue a meta do ano e descubra, pelo modelo, o que precisaria ser verdade para atingi-la.',
  ],
  relacionados: {
    casos: ['amazon-recomendacao', 'ifood-dois-lados'],
    temas: ['saas-b2b', 'pricing'],
  },
}
