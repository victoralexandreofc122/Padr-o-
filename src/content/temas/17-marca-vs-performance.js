export default {
  id: 'marca-vs-performance',
  ordem: 17,
  titulo: 'Marca x performance',
  categoria: 'Estratégia',
  resumo:
    'A falsa disputa que consome reuniões — e como decidir a divisão de investimento com critério.',
  duracao: 12,
  modelos: ['ecommerce', 'saas', 'servico', 'app'],
  tags: ['marca', 'performance', 'mídia', 'estratégia'],
  blocos: [
    {
      t: 'p',
      texto:
        'A discussão "marca ou performance" costuma ser um falso dilema disputado por quem tem interesses diferentes na mesma sala. Na prática, as duas fazem trabalhos distintos em horizontes distintos — e uma torna a outra mais barata.',
    },
    { t: 'h2', texto: 'O que cada uma faz' },
    {
      t: 'tabela',
      colunas: ['', 'Performance', 'Marca'],
      linhas: [
        ['Horizonte', 'Dias e semanas', 'Meses e anos'],
        ['Captura', 'Demanda que já existe', 'Cria demanda futura'],
        ['Medição', 'Direta e atribuível', 'Indireta e defasada'],
        ['Efeito no CAC', 'Sobe conforme você escala', 'Reduz o CAC de todos os canais'],
        ['Risco', 'Para de funcionar quando o dinheiro para', 'Retorno demora e é difícil de provar'],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'O mecanismo que liga as duas',
      texto:
        'Marca reduz o custo da performance. Quando as pessoas já conhecem e confiam no seu nome, o mesmo anúncio converte melhor, o mesmo e-mail é aberto mais, a mesma proposta fecha mais rápido. Empresa sem marca paga um "imposto de desconhecimento" em cada canal que usa.',
    },
    { t: 'h2', texto: 'Quando priorizar cada uma' },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Priorize performance quando',
        itens: [
          'Ainda está validando produto e mensagem',
          'O caixa é curto e precisa de retorno rápido',
          'Existe demanda evidente a capturar',
          'Você ainda não sabe quem é o cliente ideal',
        ],
      },
      ruim: {
        titulo: 'Aumente marca quando',
        itens: [
          'O CAC sobe consistentemente mesmo com otimização',
          'A categoria já é disputada e comparada por preço',
          'O ciclo de decisão é longo e envolve confiança',
          'Você depende de um único canal pago',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O sinal mais claro de que falta marca',
      texto:
        'Seu CAC sobe todo trimestre mesmo com o time otimizando bem, e a conversão só se sustenta com desconto. Isso não é problema de mídia: é falta de preferência. Otimizar anúncio não resolve — só adia.',
    },
    { t: 'h2', texto: 'Medindo marca sem autoengano' },
    {
      t: 'p',
      texto:
        'O argumento de que "marca não se mede" é falso e serve para justificar gasto sem critério. Ela é medível — apenas de forma indireta e defasada.',
    },
    {
      t: 'ul',
      itens: [
        '**Busca pelo nome da marca.** É o indicador mais acessível e mais confiável. Se sobe ao longo dos meses, algo está funcionando.',
        '**Participação nas buscas da categoria.** Sua fatia entre as marcas procuradas — costuma se mover antes da participação de mercado.',
        '**Tráfego direto.** Pessoas que digitam seu endereço já decidiram por você.',
        '**Conversão do tráfego frio.** Se a mesma campanha converte melhor com o tempo, a marca está trabalhando.',
        '**Menção espontânea em pesquisa.** "Que marcas você conhece nesta categoria?" sem alternativas dadas.',
        '**Custo por clique da marca própria.** Barato e crescente em volume é bom sinal.',
      ],
    },
    { t: 'h2', texto: 'A divisão de investimento' },
    {
      t: 'p',
      texto:
        'Existem estudos de mercado conhecidos sugerindo divisões próximas de 60% marca e 40% performance para grandes anunciantes em categorias maduras. Para a maioria das empresas em crescimento, essa proporção é inadequada — e copiá-la sem contexto é caro.',
    },
    {
      t: 'tabela',
      colunas: ['Estágio', 'Divisão razoável', 'Raciocínio'],
      linhas: [
        [
          'Buscando encaixe',
          'Quase tudo em performance',
          'Você ainda está aprendendo mensagem e público',
        ],
        [
          'Com tração inicial',
          'Maioria em performance, começando marca',
          'Retorno rápido ainda é necessário para o caixa',
        ],
        [
          'Escalando',
          'Divisão mais equilibrada',
          'CAC começando a subir; marca reduz a pressão',
        ],
        [
          'Categoria madura',
          'Peso maior em marca',
          'Preferência é o que sustenta preço e margem',
        ],
      ],
      nota:
        'Faixas indicativas para orientar a conversa — a decisão depende do seu caixa, do seu ciclo e do seu mercado.',
    },
    { t: 'h2', texto: 'Marca não é só campanha institucional' },
    {
      t: 'p',
      texto:
        'Boa parte do que constrói marca não aparece na linha de mídia do orçamento — e custa muito menos:',
    },
    {
      t: 'checklist',
      itens: [
        'Atendimento que resolve de forma memorável e vira relato espontâneo',
        'Produto com uma característica distintiva que as pessoas comentam',
        'Posicionamento claro sobre algo — marca que agrada todo mundo não é lembrada',
        'Conteúdo com ponto de vista próprio, não apenas informativo',
        'Coerência ao longo do tempo: mudar de discurso a cada trimestre impede qualquer construção',
        'Consistência visual e verbal em todos os pontos de contato',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'O caminho mais barato',
      texto:
        'Para empresas pequenas, a construção de marca mais eficiente não é campanha: é ter uma posição clara sobre algo que importa ao seu público e repeti-la com consistência por anos. Isso não exige verba — exige disciplina para não mudar de assunto.',
    },
  ],
  aplicarHoje: [
    'Acompanhe o volume de busca pelo nome da sua marca nos últimos 12 meses: subiu, caiu ou ficou parado?',
    'Verifique se o seu CAC vem subindo trimestre a trimestre mesmo com otimização — é o sinal de falta de preferência.',
    'Escreva em uma frase a posição que a sua marca defende, e verifique se ela aparece em todos os pontos de contato.',
  ],
  relacionados: {
    aulas: ['canais-e-bullseye', 'midia-paga-cac-payback', 'analise-competitiva'],
    casos: ['dollar-shave-club-video', 'nubank-convites', 'glossier-comunidade', 'wise-transparencia'],
  },
}
