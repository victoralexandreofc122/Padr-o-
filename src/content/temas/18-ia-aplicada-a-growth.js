export default {
  id: 'ia-aplicada-a-growth',
  ordem: 18,
  titulo: 'IA aplicada a growth',
  categoria: 'Estratégia',
  resumo:
    'Onde a inteligência artificial realmente acelera o trabalho de growth — e onde ela cria trabalho novo disfarçado de produtividade.',
  duracao: 12,
  modelos: ['saas', 'ecommerce', 'servico', 'infoproduto'],
  tags: ['ia', 'produtividade', 'automação', 'processo'],
  blocos: [
    {
      t: 'p',
      texto:
        'IA não muda o método de growth: continua sendo observar, hipotetizar, priorizar, testar e aprender. O que ela muda é o **custo de cada etapa** — e isso não é pouco, porque a vantagem competitiva em growth sempre foi a velocidade de aprendizado.',
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O risco imediato',
      texto:
        'Reduzir o custo de produzir conteúdo e variações faz o volume explodir sem que a qualidade acompanhe. O resultado é mais material medíocre competindo pela mesma atenção — e uma queda de eficácia que ninguém atribui à causa certa.',
    },
    { t: 'h2', texto: 'Onde ela ajuda de verdade' },
    {
      t: 'tabela',
      colunas: ['Etapa', 'Uso que funciona', 'Ganho real'],
      linhas: [
        [
          'Pesquisa',
          'Transcrever e agrupar entrevistas por tema',
          'Reduz horas de trabalho manual e revela padrões',
        ],
        [
          'Pesquisa',
          'Classificar centenas de respostas abertas de cancelamento',
          'Torna viável ler tudo, não uma amostra',
        ],
        [
          'Hipóteses',
          'Gerar variações de ângulo a partir de uma evidência',
          'Amplia o leque; a seleção continua humana',
        ],
        [
          'Copy',
          'Produzir variações para teste a partir da fala do cliente',
          'Mais variações testáveis pelo mesmo esforço',
        ],
        [
          'Dados',
          'Escrever consultas e explicar resultados',
          'Democratiza análise para quem não escreve código',
        ],
        [
          'Operação',
          'Resumir chamados de suporte em temas recorrentes',
          'Transforma suporte em fonte contínua de hipótese',
        ],
        [
          'Produto',
          'Personalização e recomendação em escala',
          'Loop de dados que antes exigia time grande',
        ],
      ],
    },
    { t: 'h2', texto: 'Onde ela atrapalha' },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Bom uso',
        itens: [
          'Acelerar tarefas que você já sabe fazer e consegue avaliar',
          'Ampliar o leque de opções antes da escolha humana',
          'Processar volume que seria inviável manualmente',
          'Rascunhar para você revisar e corrigir',
        ],
      },
      ruim: {
        titulo: 'Uso que cobra a conta',
        itens: [
          'Publicar conteúdo gerado sem revisão nem ponto de vista',
          'Gerar milhares de páginas sem valor próprio',
          'Substituir conversa com cliente por dado sintético',
          'Aceitar número ou fato sem verificar a fonte',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'A regra inegociável',
      texto:
        'Nunca publique número, estatística ou caso gerado por IA sem verificar a fonte original. Modelos produzem dados plausíveis e falsos com total confiança — e um número inventado em uma landing page é risco de credibilidade e, dependendo do caso, de publicidade enganosa.',
    },
    { t: 'h2', texto: 'O que a IA não substitui' },
    {
      t: 'ol',
      itens: [
        '**Conversar com clientes.** Nenhum modelo sabe o que o seu cliente sente ao usar o seu produto. Persona sintética não substitui entrevista — ela devolve o que já está no texto que você forneceu.',
        '**Julgamento sobre o que testar.** IA gera cem ideias; escolher as três que importam exige contexto de negócio que ela não tem.',
        '**Interpretar resultado.** Ela calcula significância; decidir se o efeito justifica manter a mudança é decisão de negócio.',
        '**Ponto de vista.** O conteúdo que se destaca tem opinião fundamentada e experiência real. Conteúdo sem posição é exatamente o que a IA produz por padrão — e o que o mercado já tem em excesso.',
      ],
    },
    { t: 'h2', texto: 'Onde IA vira produto, não ferramenta' },
    {
      t: 'p',
      texto:
        'Há uma diferença entre usar IA para trabalhar mais rápido e usar IA para melhorar o produto. A segunda é onde está a vantagem duradoura, porque ela alimenta um loop de dados:',
    },
    {
      t: 'ul',
      itens: [
        '**Personalização** de conteúdo, oferta ou experiência conforme o comportamento.',
        '**Onboarding adaptativo** que muda o caminho conforme o objetivo declarado pelo usuário.',
        '**Previsão de churn** apontando quais contas atender antes que cancelem.',
        '**Automação de suporte** que resolve o repetitivo e libera gente para o complexo.',
        '**Busca e recomendação** que melhoram com o uso — o loop de dados clássico.',
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'O critério para investir',
      texto:
        'IA no produto vale a pena quando ela cria um **loop de dados**: mais uso melhora o modelo, que melhora a experiência, que aumenta o uso. Se ela é apenas uma funcionalidade a mais, qualquer concorrente adiciona a mesma coisa em um mês.',
    },
    { t: 'h2', texto: 'Como incorporar sem perder qualidade' },
    {
      t: 'checklist',
      itens: [
        'Toda saída de IA passa por revisão de alguém que domina o assunto',
        'Nenhum dado ou citação é publicado sem verificação da fonte',
        'Conteúdo publicado tem ponto de vista e exemplo próprio, não apenas informação',
        'Dados pessoais de clientes não são enviados a ferramentas sem base legal e política clara',
        'A métrica de sucesso continua sendo resultado, não volume produzido',
        'A conversa com clientes continua acontecendo, na mesma frequência',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'O ganho que realmente importa',
      texto:
        'Se a IA permitir que você rode 8 experimentos por mês em vez de 3, mantendo a qualidade das hipóteses, ela terá feito por você mais do que qualquer ferramenta de marketing dos últimos dez anos. Esse é o benchmark: velocidade de aprendizado, não volume de conteúdo.',
    },
  ],
  aplicarHoje: [
    'Escolha uma tarefa repetitiva do seu processo (transcrever entrevistas, classificar cancelamentos) e teste automatizá-la.',
    'Verifique se algum conteúdo publicado recentemente tem número gerado sem fonte conferida.',
    'Avalie se há um loop de dados possível no seu produto — é onde IA vira vantagem, e não só funcionalidade.',
  ],
  relacionados: {
    aulas: ['pesquisa-qualitativa', 'ritmo-semanal', 'seo-e-conteudo'],
    casos: ['netflix-thumbnails', 'amazon-recomendacao', 'spotify-wrapped'],
  },
}
