export default {
  id: 'canais-e-bullseye',
  etapa: 'aquisicao',
  titulo: 'Canais de aquisição e o framework Bullseye',
  resumo:
    'Por que testar todos os canais é a forma mais rápida de não funcionar em nenhum, e como escolher com método.',
  duracao: 15,
  tags: ['aquisição', 'canais', 'bullseye', 'estratégia'],
  objetivos: [
    'Conhecer o mapa completo de canais possíveis, inclusive os que você ignora',
    'Aplicar o framework Bullseye para escolher o que testar',
    'Desenhar um teste de canal com orçamento e critério definidos antes',
    'Saber quando dobrar a aposta e quando desligar sem drama',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'A pergunta "em que canal devo investir?" é, provavelmente, a mais feita em growth — e a que mais recebe respostas ruins. As duas piores são "faça tudo um pouco" e "faça o que está na moda". A primeira dilui o esforço até nada funcionar; a segunda ignora que canal é uma escolha específica do seu negócio.',
    },
    {
      t: 'citacao',
      texto:
        'Quase todas as empresas fracassadas têm produto. O que elas não têm é tração — uma forma comprovada e sustentável de conseguir clientes.',
      autor: 'Gabriel Weinberg e Justin Mares, no livro Traction',
    },
    { t: 'h2', texto: 'O mapa completo de canais' },
    {
      t: 'p',
      texto:
        'Weinberg e Mares catalogaram 19 canais de tração. A utilidade da lista não é decorar: é obrigar você a considerar canais que nunca passaram pela cabeça do time — que costumam ser exatamente os menos disputados.',
    },
    {
      t: 'tabela',
      colunas: ['Canal', 'Funciona melhor quando', 'Sinal de que não é para você'],
      linhas: [
        ['Busca orgânica (SEO)', 'Existe volume de busca com intenção clara', 'Categoria nova, que ninguém procura ainda'],
        ['Anúncios em busca', 'Intenção alta e margem que suporta o clique', 'Ticket baixo em leilão dominado por grandes'],
        ['Anúncios em redes sociais', 'Público definível por comportamento ou interesse', 'Produto que exige explicação longa'],
        ['Marketing de conteúdo', 'Ciclo de decisão longo, mercado a educar', 'Compra por impulso e decisão imediata'],
        ['E-mail marketing', 'Você já tem uma base própria', 'Sem base — e comprar lista é ilegal e ineficaz'],
        ['Marketing viral', 'O produto envolve outra pessoa naturalmente', 'Uso solitário, sem artefato compartilhável'],
        ['Relações públicas', 'Há uma história genuinamente nova', 'Mais um produto igual aos outros'],
        ['RP não convencional', 'Ação memorável e barata é possível', 'Marca que não pode arriscar reputação'],
        ['Vendas ativas (outbound)', 'Ticket alto e ICP delimitado', 'Ticket baixo — a conta não fecha'],
        ['Desenvolvimento de negócios', 'Existe parceiro com o mesmo cliente', 'Nada a oferecer em troca'],
        ['Programas de afiliados', 'Margem suporta comissão relevante', 'Margem apertada ou marca frágil'],
        ['Plataformas existentes', 'Há uma loja/marketplace com seu público', 'Nenhuma plataforma relevante no setor'],
        ['Feiras e eventos', 'Compra exige confiança e demonstração', 'Ticket baixo e volume alto'],
        ['Eventos próprios', 'Comunidade forte e tema com autoridade', 'Sem audiência prévia nenhuma'],
        ['Palestras', 'Alguém do time tem autoridade no tema', 'Ninguém disponível para se expor'],
        ['Construção de comunidade', 'Público com identidade e problema comum', 'Público disperso, sem identidade'],
        ['Publicidade offline', 'Público local e concentrado geograficamente', 'Público difuso e orçamento pequeno'],
        ['Anúncios em display', 'Remarketing e reforço de marca', 'Aquisição fria com orçamento limitado'],
        ['Engenharia como marketing', 'Dá para criar ferramenta gratuita útil', 'Sem capacidade técnica para manter'],
      ],
      nota:
        'Classificação de canais baseada no framework de Traction (Weinberg e Mares, 2015); as colunas de adequação são leitura prática deste material.',
    },
    { t: 'h2', texto: 'O framework Bullseye' },
    {
      t: 'p',
      texto:
        'Bullseye é um funil de decisão em três anéis, feito para evitar os dois erros clássicos: apostar tudo em um palpite ou espalhar esforço em dez frentes.',
    },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Anel externo — o que é possível',
          texto:
            'Percorra os 19 canais e, para cada um, escreva uma ideia plausível de como funcionaria no seu caso. Não filtre ainda. O objetivo é ampliar o campo de visão, e você vai descobrir 2 ou 3 canais que nunca havia considerado.',
        },
        {
          titulo: 'Anel do meio — o que é provável',
          texto:
            'Escolha de 3 a 5 canais com maior chance, usando três critérios: seu público está lá? o custo cabe na sua margem? você tem alguma vantagem para executar? Este é o lote a testar.',
        },
        {
          titulo: 'Centro — o que funciona',
          texto:
            'Depois dos testes, normalmente **um** canal se destaca. Concentre a maior parte do esforço nele até esgotar seu potencial. Empresas em fase de crescimento raramente têm mais de um canal dominante ao mesmo tempo.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A parte contraintuitiva',
      texto:
        'Depois de encontrar o canal que funciona, a decisão certa é **concentrar**, não diversificar. Diversificar cedo demais impede que qualquer canal atinja a escala em que fica realmente eficiente. Diversifique quando o canal principal começar a saturar — e comece a preparar o segundo antes disso.',
    },
    { t: 'h2', texto: 'Desenhando o teste de canal' },
    {
      t: 'p',
      texto:
        'Testar canal sem critério é jogar dinheiro fora com relatório bonito. Cinco decisões precisam estar tomadas **antes** do primeiro real investido:',
    },
    {
      t: 'ol',
      itens: [
        '**Orçamento de descoberta.** Regra prática: de 10 a 20 CACs-alvo por canal. Se o seu teto de CAC é R$ 300, reserve de R$ 3.000 a R$ 6.000. Menos que isso não produz sinal; mais é aposta antes da hora.',
        '**Critério de sucesso numérico.** "Consideraremos promissor se o CAC ficar abaixo de R$ 400 com pelo menos 15 conversões." Escrito, antes.',
        '**Duração mínima.** De 2 a 4 semanas. Menos que isso mede algoritmo em fase de aprendizado, não potencial do canal.',
        '**Profundidade da medição.** Não pare no lead. Meça até cliente pagante e, se possível, retenção em 30 dias. Canais mudam de posição no ranking quando você olha até o fim.',
        '**Decisão pré-combinada.** O que acontece se bater o critério? E se ficar 20% acima? Combinar antes evita a discussão emocional depois.',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O erro de medir só o topo',
      texto:
        'É comum um canal ter o menor custo por lead e o pior desempenho real: leads baratos que não ativam e cancelam rápido. Se você só compara CPL, vai escalar justamente o canal que destrói seu resultado.',
    },
    { t: 'h2', texto: 'Ordem de teste por tipo de negócio' },
    {
      t: 'p',
      texto:
        'Não existe resposta universal, mas existem apostas iniciais mais razoáveis que outras. Use como ponto de partida, não como regra:',
    },
    {
      t: 'tabela',
      colunas: ['Modelo', 'Primeiros canais a testar', 'Por quê'],
      linhas: [
        [
          'SaaS B2B, ticket alto',
          'Outbound, conteúdo de autoridade, eventos do setor',
          'Poucos clientes possíveis e ticket que paga esforço humano',
        ],
        [
          'SaaS autosserviço',
          'SEO, ferramenta gratuita, produto como canal',
          'Volume alto e ticket que não paga vendedor',
        ],
        [
          'E-commerce',
          'Anúncios sociais, busca paga, marketplaces',
          'Decisão rápida e demanda existente para capturar',
        ],
        [
          'Marketplace',
          'Ir buscar a oferta na mão, parcerias, SEO de cauda longa',
          'Precisa resolver o lado difícil da rede primeiro',
        ],
        [
          'App de consumo',
          'Otimização na loja, criadores de conteúdo, viral no produto',
          'CAC precisa ser muito baixo por causa da receita por usuário',
        ],
        [
          'Infoproduto',
          'Conteúdo próprio, afiliados, tráfego pago para lista',
          'Autoridade e audiência são o ativo central',
        ],
        [
          'Serviço B2B',
          'Indicação, conteúdo, rede de relacionamento',
          'Confiança é o gargalo, não a exposição',
        ],
        [
          'Negócio local',
          'Busca local, avaliações públicas, indicação de clientes',
          'A disputa é geográfica e por reputação',
        ],
      ],
    },
    { t: 'h2', texto: 'Quando desligar um canal' },
    {
      t: 'p',
      texto:
        'A decisão mais difícil não é começar, é parar. Times mantêm canais medíocres por apego ao investimento já feito. Critérios objetivos para desligar:',
    },
    {
      t: 'checklist',
      itens: [
        'Gastou o orçamento de descoberta inteiro e não chegou perto do critério',
        'O CAC ficou acima do teto por 3 semanas seguidas, mesmo após ajustes',
        'Os clientes deste canal ativam ou retêm bem abaixo da média geral',
        'Não há hipótese nova plausível a testar — só repetição do que já falhou',
        'O canal só funciona com desconto agressivo que corrói a margem',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Desligar não é fracasso',
      texto:
        'Um canal descartado com critério é aprendizado permanente: você sabe onde não investir e por quê. Registre isso no [one-pager de canal](/material/template-one-pager-canal) — daqui a um ano alguém vai propor exatamente esse canal de novo.',
    },
  ],
  resumoFinal: [
    'Percorra os 19 canais para ampliar o campo de visão, escolha de 3 a 5 para testar e concentre no que funcionar.',
    'Reserve de 10 a 20 CACs-alvo por canal testado, com critério de sucesso escrito antes.',
    'Meça até cliente pagante e retenção: o canal de menor CPL costuma ser o de pior resultado real.',
    'Depois de achar o canal que funciona, concentre — diversificar cedo impede qualquer canal de escalar.',
    'Desligar canal com critério é aprendizado permanente; manter por apego é o desperdício mais comum.',
  ],
  aplicarHoje: [
    'Percorra a lista de 19 canais e escreva uma ideia plausível para cada um — sem filtrar.',
    'Escolha 3 canais prováveis e defina orçamento, critério de sucesso e duração de cada teste.',
    'Verifique se você consegue medir ativação e churn por canal. Se não consegue, resolva isso antes de investir.',
  ],
  relacionados: {
    casos: ['airbnb-craigslist', 'zapier-seo-programatico', 'gympass-b2b2c'],
    temas: ['ecommerce', 'saas-b2b'],
  },
}
