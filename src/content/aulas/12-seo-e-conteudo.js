export default {
  id: 'seo-e-conteudo',
  etapa: 'aquisicao',
  titulo: 'SEO e conteúdo que geram cliente',
  resumo:
    'Como usar busca orgânica como canal de crescimento composto, incluindo conteúdo programático e as ferramentas gratuitas que convertem.',
  duracao: 16,
  tags: ['aquisição', 'seo', 'conteúdo', 'orgânico'],
  objetivos: [
    'Escolher palavras-chave por intenção, não por volume',
    'Estruturar conteúdo que atrai quem realmente compra',
    'Entender quando o SEO programático funciona e quando destrói o domínio',
    'Medir SEO por cliente gerado, não por posição no ranking',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Busca orgânica é o canal com o melhor efeito composto que existe: o conteúdo publicado hoje pode gerar clientes por anos, com custo marginal próximo de zero. Também é o mais lento — resultados relevantes raramente aparecem antes de 6 a 12 meses. Essas duas características, juntas, explicam por que tanta empresa começa e desiste no meio.',
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'A decisão antes da tática',
      texto:
        'SEO exige constância por pelo menos um ano. Se o seu caixa não sustenta esse prazo, ou se você não consegue publicar com regularidade, escolha outro canal primeiro. SEO feito pela metade é o pior dos dois mundos: custa e não entrega.',
    },
    { t: 'h2', texto: 'Intenção vence volume' },
    {
      t: 'p',
      texto:
        'O erro mais caro em SEO é escolher palavras-chave pelo número de buscas. Um termo com 50 mil buscas mensais de gente curiosa vale menos que um com 300 buscas de gente com cartão na mão.',
    },
    {
      t: 'tabela',
      colunas: ['Tipo de intenção', 'Exemplo', 'Valor comercial', 'Conteúdo adequado'],
      linhas: [
        [
          'Transacional',
          '"software de gestão para clínica preço"',
          'Altíssimo',
          'Página de produto, comparativo, planos',
        ],
        [
          'Comercial',
          '"melhor software de gestão para clínica"',
          'Alto',
          'Comparativo honesto, guia de escolha',
        ],
        [
          'Informacional com problema',
          '"como reduzir falta de paciente"',
          'Médio-alto',
          'Guia prático que leva à solução',
        ],
        [
          'Informacional genérico',
          '"o que é gestão de clínica"',
          'Baixo',
          'Conteúdo de topo, útil para autoridade',
        ],
        [
          'Navegacional',
          '"[nome do concorrente] login"',
          'Baixo',
          'Não vale a pena disputar',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'Por onde começar',
      texto:
        'Comece pelos termos **transacionais e comerciais**, mesmo com volume pequeno. Eles convertem hoje e dão o resultado que sustenta o investimento no conteúdo de topo, que só compensa mais tarde. A maioria faz o inverso e desiste antes do retorno.',
    },
    { t: 'h2', texto: 'A cauda longa é onde está o jogo' },
    {
      t: 'p',
      texto:
        'Termos de cabeça ("software de gestão") são disputados por empresas com anos de vantagem e orçamento de conteúdo que você não tem. A cauda longa — termos específicos de baixo volume — é onde uma empresa pequena consegue vencer.',
    },
    {
      t: 'exemplo',
      rotulo: 'A matemática da cauda longa',
      itens: [
        '**1 termo de cabeça:** 20.000 buscas/mês, você fica em 15º lugar, recebe ~100 visitas, converte 0,5% → 0,5 cliente.',
        '**200 termos de cauda longa:** 60 buscas/mês cada, você fica em 2º lugar, recebe ~25 visitas cada = 5.000 visitas, converte 3% → 150 clientes.',
        'A cauda longa converte muito melhor porque a busca específica revela um problema específico — e quem busca assim já sabe o que quer.',
      ],
    },
    { t: 'h2', texto: 'SEO programático: quando funciona' },
    {
      t: 'p',
      texto:
        'SEO programático é gerar muitas páginas a partir de dados estruturados, cada uma atendendo a uma variação de intenção. É a técnica por trás de casos como o do Zapier (uma página por par de integrações) e do Canva (uma página por tipo de template).',
    },
    {
      t: 'formula',
      nome: 'A estrutura básica',
      corpo: '[o que] + [para quem / onde / de que tipo] = uma página por combinação',
      nota: 'Ex.: "modelo de contrato" × "de prestação de serviço, de aluguel, de freelancer…"',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Funciona quando',
        itens: [
          'Cada página tem conteúdo genuinamente diferente e útil',
          'Existe demanda real de busca para as variações',
          'A página entrega valor imediato — modelo, calculadora, dado',
          'Os dados que alimentam as páginas são de qualidade',
          'A ação principal está na própria página, sem cadastro prévio',
        ],
      },
      ruim: {
        titulo: 'Destrói o domínio quando',
        itens: [
          'É o mesmo texto com a palavra trocada',
          'Gera páginas para variações que ninguém busca',
          'A página não responde à pergunta que trouxe a pessoa',
          'Cria milhares de páginas quase vazias de uma vez',
          'Exige cadastro antes de mostrar qualquer coisa',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O risco real',
      texto:
        'Buscadores penalizam conteúdo gerado em massa sem valor próprio, e a recuperação leva meses. A régua: **se um humano abrisse essa página, ela resolveria o problema dele?** Se a resposta for não, não publique — nem mil, nem uma.',
    },
    { t: 'h2', texto: 'Engenharia como marketing' },
    {
      t: 'p',
      texto:
        'A variação de maior conversão do conteúdo não é um artigo: é uma **ferramenta gratuita** que entrega um diagnóstico personalizado. Ela ranqueia, prova competência e cria consciência do problema — tudo na mesma visita.',
    },
    {
      t: 'ul',
      itens: [
        '**Calculadora:** de frete, de imposto, de retorno, de preço ideal, de tamanho de amostra.',
        '**Avaliador:** dá uma nota ao site, ao perfil ou ao processo da pessoa, com pontos de melhoria.',
        '**Gerador:** cria contrato, proposta, descrição, paleta, cronograma.',
        '**Comparador:** confronta opções lado a lado, incluindo você — a transparência compensa a perda pontual.',
        '**Modelo pronto:** planilha ou documento que a pessoa baixa e usa hoje.',
      ],
    },
    {
      t: 'p',
      texto:
        'Cada uma dessas ferramentas tem demanda de busca própria ("calculadora de X grátis") e um custo de manutenção baixo depois de pronta. É o formato de conteúdo com melhor relação entre esforço e retorno em B2B.',
    },
    { t: 'h2', texto: 'Estrutura de um conteúdo que converte' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Responda na primeira tela',
          texto:
            'Quem busca quer resposta, não introdução. Dê a resposta direta nos dois primeiros parágrafos e aprofunde depois. Isso melhora tanto a experiência quanto o desempenho na busca.',
        },
        {
          titulo: 'Cubra o tema de verdade',
          texto:
            'Buscadores premiam conteúdo que resolve a intenção completa. Responda também as perguntas seguintes que a pessoa teria — elas estão nas sugestões do próprio buscador.',
        },
        {
          titulo: 'Inclua o que só você tem',
          texto:
            'Dados próprios, exemplo real, cálculo, opinião fundamentada. Conteúdo que só recombina o que já existe não se destaca e não gera link.',
        },
        {
          titulo: 'Conecte ao produto com honestidade',
          texto:
            'Uma menção natural onde ela faz sentido converte melhor do que três anúncios internos no meio do texto. Conteúdo que parece isca perde a confiança que acabou de ganhar.',
        },
        {
          titulo: 'Atualize em vez de multiplicar',
          texto:
            'Atualizar um artigo que já ranqueia costuma render mais do que publicar um novo. Revise os 10 conteúdos que mais trazem tráfego a cada semestre.',
        },
      ],
    },
    { t: 'h2', texto: 'Como medir' },
    {
      t: 'p',
      texto:
        'Posição no ranking e volume de tráfego são métricas intermediárias. Elas ajudam a diagnosticar, mas não justificam o investimento sozinhas.',
    },
    {
      t: 'tabela',
      colunas: ['Métrica', 'Serve para', 'Cuidado'],
      linhas: [
        ['Tráfego orgânico', 'Acompanhar tendência', 'Pode crescer com público errado'],
        ['Posição média', 'Diagnosticar páginas específicas', 'Média esconde tudo'],
        ['Conversão por página', 'Achar o conteúdo que gera cliente', 'Precisa de rastreamento correto'],
        ['**Clientes vindos do orgânico**', '**Justificar o investimento**', 'Exige atribuição preservada'],
        ['Participação do orgânico no total', 'Medir independência de mídia paga', 'É a métrica estratégica do canal'],
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'O indicador que importa no longo prazo',
      texto:
        'A pergunta que resume o valor de SEO: **que percentual dos seus clientes chega sem que você pague por eles?** Quanto maior, mais resiliente é o negócio a mudanças de preço de mídia e de algoritmo de plataforma.',
    },
  ],
  resumoFinal: [
    'Escolha palavras-chave por intenção comercial, não por volume de busca.',
    'A cauda longa é onde empresa pequena vence: converte muito mais e é menos disputada.',
    'SEO programático funciona quando cada página é genuinamente útil; caso contrário, penaliza o domínio.',
    'Ferramenta gratuita é o formato de conteúdo com melhor retorno: ranqueia, prova competência e converte na mesma visita.',
    'Meça clientes gerados e participação do orgânico no total — posição e tráfego são apenas diagnóstico.',
  ],
  aplicarHoje: [
    'Liste 20 termos de intenção transacional ou comercial do seu nicho e veja quais já têm alguma página sua.',
    'Escolha um conteúdo existente que já recebe tráfego e melhore-o em vez de publicar um novo.',
    'Defina uma ferramenta gratuita possível de construir em duas semanas e que tenha demanda de busca própria.',
  ],
  relacionados: {
    casos: ['zapier-seo-programatico', 'canva-templates-seo', 'ahrefs-ferramentas-gratuitas', 'hubspot-ferramenta-gratuita'],
    temas: ['conteudo-e-seo'],
  },
}
