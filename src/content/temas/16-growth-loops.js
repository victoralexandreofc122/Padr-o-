export default {
  id: 'growth-loops',
  ordem: 16,
  titulo: 'Growth loops: crescimento composto',
  categoria: 'Estratégia',
  resumo:
    'Por que loops superam funis no longo prazo, os quatro tipos que existem e como descobrir o seu.',
  duracao: 13,
  modelos: ['saas', 'marketplace', 'app', 'ecommerce'],
  tags: ['loops', 'estratégia', 'crescimento composto', 'flywheel'],
  blocos: [
    {
      t: 'p',
      texto:
        'Um funil é linear: você coloca dinheiro em cima e clientes saem embaixo. Para dobrar a saída, você dobra a entrada. Um loop é diferente: a saída de um ciclo vira a entrada do próximo, e o crescimento passa a se alimentar de si mesmo.',
    },
    {
      t: 'formula',
      nome: 'A diferença estrutural',
      corpo:
        'Funil: investimento → clientes\nLoop: clientes → algo que gera novos clientes → mais clientes',
      nota: 'No funil, crescer exige gastar mais. No loop, crescer exige que o ciclo gire mais rápido.',
    },
    { t: 'h2', texto: 'Os quatro tipos de loop' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Loop viral',
          texto:
            'Usuário traz outro usuário. Pode ser por convite explícito (programa de indicação) ou por dependência funcional — quando o valor do produto exige outra pessoa. O segundo é muito mais forte, porque não depende de motivação extra.',
        },
        {
          titulo: 'Loop de conteúdo',
          texto:
            'O uso do produto gera conteúdo público, que é encontrado por buscadores, que traz novos usuários, que geram mais conteúdo. É o motor de marketplaces de templates, comunidades e plataformas de conteúdo gerado por usuário.',
        },
        {
          titulo: 'Loop pago',
          texto:
            'Receita do cliente financia a aquisição do próximo. Não é composto por natureza, mas vira alavanca poderosa quando o payback é curto: quanto mais rápido o dinheiro volta, mais vezes por ano você reinveste o mesmo capital.',
        },
        {
          titulo: 'Loop de dados',
          texto:
            'Mais uso gera mais dados, que melhoram o produto (recomendação, precisão, personalização), que aumentam o uso. É o mais difícil de copiar e o mais lento de construir.',
        },
      ],
    },
    { t: 'h2', texto: 'Descobrindo o loop do seu negócio' },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A pergunta que revela',
      texto:
        'O que acontece de bom quando alguém vira meu cliente, **que torna o próximo cliente mais fácil ou mais barato de conquistar?** Se a resposta for "nada", você tem um funil linear — e vai depender de comprar tráfego para sempre.',
    },
    {
      t: 'tabela',
      colunas: ['O que o cliente gera', 'Loop possível'],
      linhas: [
        ['Conteúdo público (perfil, avaliação, projeto)', 'Conteúdo → busca orgânica'],
        ['Convites a colegas para colaborar', 'Viral por dependência funcional'],
        ['Artefatos enviados a terceiros (link, proposta, recibo)', 'Viral por exposição'],
        ['Dados de uso que melhoram o produto', 'Dados → qualidade → uso'],
        ['Receita com payback curto', 'Pago reinvestido com alta frequência'],
        ['Reputação e avaliação pública', 'Prova social → conversão maior'],
      ],
    },
    { t: 'h2', texto: 'As três variáveis de qualquer loop' },
    {
      t: 'ol',
      itens: [
        '**Taxa de entrada:** quantos usuários entram no loop e chegam ao ponto de gerar a saída.',
        '**Taxa de conversão do ciclo:** de cada saída gerada, quantas viram novo usuário. É o fator K, no caso viral.',
        '**Tempo de ciclo:** quanto demora entre entrar e produzir a próxima entrada. **A variável mais esquecida e frequentemente a mais fácil de melhorar.**',
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'Por que o tempo de ciclo importa tanto',
      itens: [
        'Loop A: fator K de 0,5 com ciclo de 30 dias. Em um ano, são 12 ciclos.',
        'Loop B: fator K de 0,5 com ciclo de 5 dias. Em um ano, são 73 ciclos.',
        'Mesma taxa de conversão, resultado acumulado incomparável.',
        'Encurtar o tempo entre entrar e convidar costuma ser mais fácil do que aumentar o K — e quase ninguém tenta.',
      ],
    },
    { t: 'h2', texto: 'Loops não são infinitos' },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Todo loop satura',
      texto:
        'Loops virais esgotam a rede de contatos disponível. Loops de conteúdo saturam quando as variações de busca acabam. Loops de dados atingem o ponto em que mais dado não melhora o resultado. Planejar como se o loop crescesse para sempre é o erro estratégico clássico.',
    },
    {
      t: 'p',
      texto:
        'A consequência prática: acompanhe a taxa de saturação e comece a construir o **próximo** loop antes do atual desacelerar. Empresas que crescem por muito tempo costumam ter dois ou três loops em estágios diferentes de maturidade ao mesmo tempo.',
    },
    { t: 'h2', texto: 'Funil e loop juntos' },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Use o funil para',
        itens: [
          'Diagnosticar onde está a maior perda',
          'Priorizar experimentos de curto prazo',
          'Medir a eficiência de cada etapa',
        ],
      },
      ruim: {
        titulo: 'Use o loop para',
        itens: [
          'Decidir a estratégia de longo prazo',
          'Escolher o que construir no produto',
          'Reduzir a dependência de mídia paga',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Não são alternativas',
      texto:
        'Times maduros usam os dois: o funil aponta onde consertar esta semana, o loop define onde investir neste ano. Trocar um pelo outro é como escolher entre o retrovisor e o para-brisa.',
    },
  ],
  aplicarHoje: [
    'Responda por escrito: o que meu cliente gera que barateia o próximo cliente? Se a resposta for "nada", esse é o projeto.',
    'Identifique qual dos quatro tipos de loop é viável no seu produto e desenhe o ciclo completo.',
    'Meça o tempo de ciclo do seu loop atual e liste três formas de encurtá-lo.',
  ],
  relacionados: {
    aulas: ['funil-aarrr-e-flywheel', 'referral-e-loops-virais', 'escalar-e-matar'],
    casos: ['dropbox-referral', 'figma-multiplayer', 'canva-templates-seo', 'pinterest-seo', 'calendly-viralidade-embutida'],
  },
}
