export default {
  id: 'cro-landing-pages',
  ordem: 10,
  titulo: 'CRO e landing pages',
  categoria: 'Conversão e produto',
  resumo:
    'Como aumentar a conversão de uma página com método, e por que a maioria dos testes de CRO é desperdício.',
  duracao: 13,
  modelos: ['ecommerce', 'saas', 'servico', 'infoproduto'],
  tags: ['cro', 'conversão', 'landing page', 'teste a/b'],
  blocos: [
    {
      t: 'p',
      texto:
        'CRO é a disciplina de aumentar a proporção de visitantes que realizam a ação desejada. Ela tem uma vantagem que nenhum canal tem: o ganho é permanente e não custa mídia adicional. E tem uma armadilha: a maior parte do esforço vai para mudanças que nunca moveriam o ponteiro.',
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'A cor do botão não vai salvar você',
      texto:
        'Testes de elementos cosméticos raramente produzem efeito detectável. O que move conversão de verdade é mudar a **oferta**, a **clareza da proposta de valor** e a **resposta às objeções** — não o tom do verde.',
    },
    { t: 'h2', texto: 'A hierarquia do que move conversão' },
    {
      t: 'ol',
      itens: [
        '**A oferta.** O que você está oferecendo, por quanto, com que risco para quem compra. É o fator de maior peso e o menos testado.',
        '**A clareza.** A pessoa entende em 5 segundos o que é, para quem é e o que ganha? Confusão é o principal motivo de saída.',
        '**A prova.** Por que acreditar em você? Depoimento com contexto, número verificável, garantia real.',
        '**As objeções.** As cinco dúvidas que o time de vendas mais ouve estão respondidas na página?',
        '**O atrito.** Formulário, etapas, exigência de cadastro, tempo de carregamento.',
        '**O estético.** Layout, cor, tipografia. Importa para credibilidade, quase nunca é a alavanca principal.',
      ],
    },
    {
      t: 'p',
      texto:
        'A ordem importa: testar atrito quando a proposta de valor está confusa é otimizar o caminho para um destino que ninguém quer alcançar.',
    },
    { t: 'h2', texto: 'A estrutura de uma página que converte' },
    {
      t: 'tabela',
      colunas: ['Seção', 'Função', 'Erro comum'],
      linhas: [
        [
          'Título',
          'Dizer o que é e para quem, sem jargão',
          'Frase de efeito que não explica nada',
        ],
        [
          'Subtítulo',
          'Explicar como funciona ou qual o resultado',
          'Repetir o título com outras palavras',
        ],
        [
          'Ação principal',
          'Um botão visível sem rolar, com texto que diz o que acontece',
          '"Enviar" ou "Saiba mais"',
        ],
        [
          'Prova social',
          'Depoimento com nome, foto e contexto; números verificáveis',
          'Frases anônimas e elogios genéricos',
        ],
        [
          'Como funciona',
          'Três passos que reduzem a incerteza do próximo movimento',
          'Lista de funcionalidades técnicas',
        ],
        [
          'Objeções',
          'Perguntas frequentes reais, incluindo preço e cancelamento',
          'Perguntas inventadas que ninguém faz',
        ],
        [
          'Fechamento',
          'Repetir a ação principal e a garantia',
          'Terminar sem chamada nenhuma',
        ],
      ],
    },
    { t: 'h2', texto: 'Coerência com a origem' },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'A causa nº 1 de conversão baixa em tráfego pago',
      texto:
        'O anúncio promete uma coisa e a página fala de outra. Se o anúncio diz "planilha gratuita de fluxo de caixa", a página precisa começar exatamente com isso — não com a apresentação institucional da empresa. Cada quebra de expectativa custa conversão.',
    },
    {
      t: 'checklist',
      itens: [
        'A promessa do anúncio aparece literalmente na página',
        'A imagem do anúncio conversa com a da página',
        'A oferta é exatamente a mesma nos dois lugares',
        'Cada campanha relevante tem sua própria página, não a home genérica',
        'Se o anúncio segmenta um público, a página fala com aquele público',
      ],
    },
    { t: 'h2', texto: 'Descobrindo o que testar' },
    {
      t: 'p',
      texto:
        'A pior forma de escolher um teste de CRO é reunir o time para dar palpite. As quatro fontes que produzem hipóteses de verdade:',
    },
    {
      t: 'ul',
      itens: [
        '**Gravações de sessão.** Assista a 10 pessoas que abandonaram. Padrões aparecem rápido e são inegáveis.',
        '**Teste de usabilidade.** Cinco pessoas do público tentando concluir a tarefa em voz alta. É o método de melhor retorno por real gasto.',
        '**Pergunta pós-compra.** "O que quase te impediu de comprar?" As respostas viram, literalmente, as seções da página.',
        '**Time de vendas e suporte.** Eles ouvem as objeções todo dia. Peça as cinco mais frequentes e verifique se a página responde.',
      ],
    },
    { t: 'h2', texto: 'Priorizando com PXL' },
    {
      t: 'p',
      texto:
        'CRO é o contexto em que o método PXL foi criado, e é onde ele funciona melhor: ele privilegia mudanças visíveis, em páginas de alto tráfego, motivadas por evidência — exatamente os testes com mais chance de produzir efeito detectável.',
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'A regra prática',
      texto:
        'Teste apenas mudanças que uma pessoa notaria em 5 segundos, em páginas com tráfego suficiente para concluir em duas semanas. Tudo que não passa nesses dois filtros provavelmente não vai gerar resultado mensurável.',
    },
    { t: 'h2', texto: 'Erros que anulam o programa de CRO' },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Programa saudável',
        itens: [
          'Hipóteses vindas de evidência qualitativa e quantitativa',
          'Mudanças grandes o suficiente para serem detectáveis',
          'Amostra e duração calculadas antes',
          'Aprendizados documentados e reaproveitados em outras páginas',
        ],
      },
      ruim: {
        titulo: 'Programa que desperdiça tempo',
        itens: [
          'Testar variações cosméticas em página de baixo tráfego',
          'Encerrar o teste quando está ganhando',
          'Rodar cinco testes na mesma página ao mesmo tempo',
          'Nunca revisitar o que já foi aprendido',
        ],
      },
    },
  ],
  aplicarHoje: [
    'Peça ao time de vendas ou suporte as cinco objeções mais comuns e verifique quantas a sua página responde.',
    'Assista a 10 gravações de sessão de pessoas que abandonaram a página principal.',
    'Confira se a promessa dos seus anúncios ativos aparece literalmente na página de destino.',
  ],
  relacionados: {
    aulas: ['desenho-de-experimentos', 'priorizacao-ice-rice-pxl', 'analise-de-funil'],
    casos: ['booking-experimentacao', 'netflix-thumbnails'],
  },
}
