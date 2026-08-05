/* ==========================================================================
   Growth OS — Diagnóstico de maturidade de growth
   ------------------------------------------------------------------------
   9 dimensões x 5 perguntas. Cada pergunta usa escala 0-4 com descritores
   concretos (não "concordo/discordo"), para reduzir a autoavaliação otimista.
   Cada pergunta carrega a recomendação que aparece no plano de ação quando
   a nota é baixa, já ligada à aula, ao tema e ao caso correspondentes.
   ========================================================================== */

export const PERFIL_CAMPOS = [
  {
    id: 'modelo',
    rotulo: 'Modelo de negócio',
    opcoes: [
      { valor: 'saas', rotulo: 'SaaS / software por assinatura' },
      { valor: 'ecommerce', rotulo: 'E-commerce / varejo' },
      { valor: 'marketplace', rotulo: 'Marketplace / plataforma' },
      { valor: 'app', rotulo: 'App / produto de consumo' },
      { valor: 'infoproduto', rotulo: 'Infoproduto / educação / creator' },
      { valor: 'servico', rotulo: 'Serviço B2B / agência / consultoria' },
      { valor: 'local', rotulo: 'Negócio local / serviço presencial' },
    ],
  },
  {
    id: 'estagio',
    rotulo: 'Estágio da empresa',
    opcoes: [
      { valor: 'ideia', rotulo: 'Ideia ou pré-lançamento' },
      { valor: 'inicial', rotulo: 'Primeiros clientes, buscando encaixe' },
      { valor: 'tracao', rotulo: 'Com tração, crescendo de forma irregular' },
      { valor: 'escala', rotulo: 'Em escala, crescimento previsível' },
      { valor: 'madura', rotulo: 'Madura, defendendo posição' },
    ],
  },
  {
    id: 'ticket',
    rotulo: 'Ticket médio por cliente',
    opcoes: [
      { valor: 'baixo', rotulo: 'Até R$ 200' },
      { valor: 'medio', rotulo: 'R$ 200 a R$ 2.000' },
      { valor: 'alto', rotulo: 'R$ 2.000 a R$ 20.000' },
      { valor: 'enterprise', rotulo: 'Acima de R$ 20.000' },
    ],
  },
  {
    id: 'canalPrincipal',
    rotulo: 'Principal canal de aquisição hoje',
    opcoes: [
      { valor: 'pago', rotulo: 'Mídia paga' },
      { valor: 'organico', rotulo: 'Busca orgânica / conteúdo' },
      { valor: 'indicacao', rotulo: 'Indicação / boca a boca' },
      { valor: 'vendas', rotulo: 'Vendas ativas / outbound' },
      { valor: 'parceria', rotulo: 'Parcerias / afiliados' },
      { valor: 'nenhum', rotulo: 'Não sei dizer / não medimos' },
    ],
  },
]

/**
 * Pesos por dimensão. Retenção e ativação pesam mais que indicação de
 * propósito: o sistema não deve mandar otimizar o topo do funil quando o
 * fundo está furado.
 */
export const DIMENSOES = [
  {
    id: 'estrategia',
    nome: 'Estratégia e PMF',
    nomeCurto: 'Estratégia',
    peso: 1.3,
    descricao:
      'Existe encaixe entre produto e mercado, e uma direção clara de crescimento?',
    perguntas: [
      {
        id: 'pmf',
        texto:
          'Você já mediu formalmente o product-market fit (ex.: pesquisa de Sean Ellis) ou verificou se a curva de retenção estabiliza?',
        escala: [
          'Nunca medimos, nem sabemos como',
          'Temos uma impressão, sem dado',
          'Olhamos a retenção, mas sem método definido',
          'Medimos uma vez e temos o número',
          'Medimos periodicamente e acompanhamos a evolução',
        ],
        recomendacao:
          'Rode a pesquisa de Sean Ellis com quem usou o produto nas últimas 2 semanas e levante a curva de retenção de uma coorte de 3 meses atrás. Sem esse diagnóstico, qualquer investimento em aquisição é aposta.',
        aula: 'product-market-fit',
        caso: 'superhuman-pmf',
      },
      {
        id: 'icp',
        texto:
          'Você consegue descrever o cliente ideal com precisão — quem é, que problema tem, por que compra?',
        escala: [
          'Vendemos para quem aparecer',
          'Temos uma ideia vaga do público',
          'Temos persona escrita, mas baseada em suposição',
          'Temos ICP definido a partir de dados de clientes reais',
          'ICP definido, validado e revisado periodicamente com base em retenção',
        ],
        recomendacao:
          'Analise seus 20 melhores clientes (os que ficam mais tempo e pagam mais) e procure o que têm em comum. Esse padrão é o seu ICP real — que costuma ser diferente do imaginado.',
        aula: 'icp-persona-jtbd',
        tema: 'saas-b2b',
      },
      {
        id: 'nsm',
        texto:
          'A empresa tem uma métrica-guia (North Star) conhecida e acompanhada por todos os times?',
        escala: [
          'Não existe métrica-guia',
          'Cada área tem a sua métrica, sem ligação entre elas',
          'Existe uma métrica principal, mas pouca gente conhece',
          'Existe, é conhecida e é acompanhada mensalmente',
          'Existe, é visível a todos, tem árvore de métricas e contra-métricas',
        ],
        recomendacao:
          'Escolha uma métrica-guia que represente valor entregue ao cliente, decomponha em uma árvore de dois níveis e defina uma contra-métrica que não pode piorar.',
        aula: 'north-star-metric',
        caso: 'airbnb-craigslist',
      },
      {
        id: 'diferencial',
        texto:
          'Você sabe dizer por que o cliente escolhe você em vez do concorrente, com base no que ele mesmo diz?',
        escala: [
          'Nunca perguntamos',
          'Achamos que sabemos, mas é suposição interna',
          'Ouvimos isso informalmente de alguns clientes',
          'Temos respostas de pesquisa estruturada',
          'Temos pesquisa recorrente e usamos as palavras dos clientes na comunicação',
        ],
        recomendacao:
          'Faça 5 entrevistas com clientes recentes e pergunte o que consideraram além de você e por que escolheram. As palavras literais deles viram a sua comunicação.',
        aula: 'pesquisa-qualitativa',
        caso: 'glossier-comunidade',
      },
      {
        id: 'dependencia',
        texto:
          'Se você desligasse a mídia paga por duas semanas, o que sobraria de crescimento?',
        escala: [
          'O crescimento zeraria completamente',
          'Cairia mais de 80%',
          'Cairia entre 50% e 80%',
          'Cairia menos de 50%',
          'Quase nada mudaria — o crescimento é majoritariamente orgânico',
        ],
        recomendacao:
          'Dependência total de mídia paga é risco estrutural: seu crescimento é alugado. Construa pelo menos um canal com efeito composto — conteúdo, indicação ou comunidade.',
        aula: 'canais-e-bullseye',
        caso: 'zapier-seo-programatico',
      },
    ],
  },

  {
    id: 'pesquisa',
    nome: 'Público e pesquisa',
    nomeCurto: 'Pesquisa',
    peso: 1.0,
    descricao: 'Você conversa com clientes de forma sistemática ou decide por intuição?',
    perguntas: [
      {
        id: 'entrevistas',
        texto: 'Com que frequência alguém da empresa conversa com clientes para entender comportamento?',
        escala: [
          'Nunca ou quase nunca',
          'Só quando aparece um problema grave',
          'Algumas vezes por ano, sem roteiro',
          'Mensalmente, com roteiro definido',
          'Todo mês, com roteiro, registro e uso das descobertas no roadmap',
        ],
        recomendacao:
          'Agende 5 entrevistas de 30 minutos nas próximas 2 semanas usando o roteiro pronto. Pergunte sobre o passado concreto, nunca sobre o futuro hipotético.',
        aula: 'pesquisa-qualitativa',
        material: 'template-entrevista-cliente',
      },
      {
        id: 'perda',
        texto: 'Você sabe por que perde vendas e por que clientes cancelam?',
        escala: [
          'Não perguntamos',
          'Sabemos por impressão do time comercial',
          'Registramos o motivo às vezes',
          'Temos campo obrigatório de motivo e olhamos os dados',
          'Temos análise recorrente de perda e churn, com ações derivadas dela',
        ],
        recomendacao:
          'Adicione um campo aberto obrigatório no fluxo de cancelamento e na perda de proposta. É a pesquisa mais barata e mais honesta que existe.',
        aula: 'retencao-e-coortes',
      },
      {
        id: 'segmentacao',
        texto: 'Você analisa seus dados por segmento (canal, plano, porte, região)?',
        escala: [
          'Olhamos só os números totais',
          'Segmentamos ocasionalmente, manualmente',
          'Segmentamos por canal de aquisição',
          'Segmentamos por canal e por perfil de cliente',
          'Segmentação faz parte de toda análise, inclusive de retenção e LTV',
        ],
        recomendacao:
          'Compare ativação, retenção e churn por canal de aquisição. Quase sempre existe um canal trazendo os clientes errados — e ele costuma ser o de CAC mais baixo.',
        aula: 'analise-de-funil',
      },
      {
        id: 'concorrencia',
        texto: 'Você acompanha o que os concorrentes fazem de forma estruturada?',
        escala: [
          'Não acompanhamos',
          'Olhamos quando alguém comenta algo',
          'Damos uma olhada eventual nos sites deles',
          'Temos acompanhamento periódico de preço, oferta e comunicação',
          'Acompanhamento estruturado, com registro e uso em decisões',
        ],
        recomendacao:
          'Monte uma tabela simples comparando preço, proposta de valor, canais e prova social dos 3 principais concorrentes. Revise a cada trimestre.',
        aula: 'analise-competitiva',
      },
      {
        id: 'jtbd',
        texto:
          'Você entende qual "tarefa" o cliente contrata seu produto para resolver, e o que ele usava antes?',
        escala: [
          'Não fizemos essa análise',
          'Temos hipóteses internas',
          'Sabemos por conversas informais',
          'Mapeamos a partir de entrevistas estruturadas',
          'Mapeado, documentado e usado para posicionamento e roadmap',
        ],
        recomendacao:
          'Em cada entrevista, pergunte o que a pessoa usava antes e o que a fez procurar alternativa. A resposta revela seu concorrente real — que muitas vezes é uma planilha ou o "não fazer nada".',
        aula: 'icp-persona-jtbd',
      },
    ],
  },

  {
    id: 'dados',
    nome: 'Dados e instrumentação',
    nomeCurto: 'Dados',
    peso: 1.3,
    descricao:
      'Sem medição confiável, todo o resto do diagnóstico fica sob suspeita.',
    perguntas: [
      {
        id: 'funil-medido',
        texto: 'Você consegue dizer, com número, quantas pessoas passam por cada etapa do seu funil?',
        escala: [
          'Não consigo nenhuma etapa',
          'Só sei o total de vendas',
          'Sei o topo e o fundo, mas não o meio',
          'Sei todas as etapas principais',
          'Sei todas as etapas, por canal e por coorte',
        ],
        recomendacao:
          'Este é o projeto de maior retorno agora. Monte o funil de 5 etapas com o evento medível de cada uma e levante os números do último mês.',
        aula: 'analise-de-funil',
        exercicio: 'mapear-funil',
      },
      {
        id: 'tracking',
        texto: 'Existe um plano de rastreamento documentado (eventos, nomes, responsáveis)?',
        escala: [
          'Não existe nada documentado',
          'Alguém instalou uma ferramenta e ficou por isso',
          'Temos eventos, mas sem documentação nem padrão',
          'Temos plano documentado, parcialmente atualizado',
          'Plano documentado, versionado, com validação e alertas',
        ],
        recomendacao:
          'Documente os eventos críticos do funil com nome padronizado, propriedades e dono. Valide manualmente uma amostra antes de confiar em qualquer painel.',
        aula: 'analytics-e-tracking-plan',
        material: 'checklist-tracking-plan',
      },
      {
        id: 'atribuicao',
        texto: 'Você sabe de qual canal veio cada cliente pagante?',
        escala: [
          'Não temos ideia',
          'Sabemos só de alguns, por autodeclaração',
          'Temos UTMs, mas se perdem no caminho',
          'Rastreamos a origem até a venda na maioria dos casos',
          'Origem preservada do primeiro toque até a venda e a retenção',
        ],
        recomendacao:
          'Padronize UTMs e garanta que a origem seja gravada no cadastro e carregada até a compra. Sem isso, o CAC por canal é ficção.',
        aula: 'midia-paga-cac-payback',
      },
      {
        id: 'coortes',
        texto: 'Você analisa retenção por coorte (safra de entrada)?',
        escala: [
          'Não sei o que é',
          'Sei o que é, mas não fazemos',
          'Olhamos retenção agregada, sem separar safras',
          'Fazemos análise de coorte ocasionalmente',
          'Análise de coorte é rotina e orienta decisões',
        ],
        recomendacao:
          'Monte a tabela de coortes: linhas por mês de entrada, colunas por mês de vida. É a única forma de saber se as mudanças no produto estão funcionando.',
        aula: 'retencao-e-coortes',
        material: 'planilha-coortes',
      },
      {
        id: 'confianca',
        texto: 'Quando o painel e a intuição divergem, no que o time acredita?',
        escala: [
          'Sempre na intuição — ninguém confia nos números',
          'Geralmente na intuição',
          'Depende de quem está na sala',
          'Geralmente nos dados, com checagem',
          'Nos dados, e quando há divergência investigamos a instrumentação',
        ],
        recomendacao:
          'Desconfiança nos dados quase sempre vem de instrumentação ruim, não de teimosia. Valide os 5 eventos mais importantes de ponta a ponta e comunique a correção.',
        aula: 'analytics-e-tracking-plan',
        caso: 'booking-experimentacao',
      },
    ],
  },

  {
    id: 'aquisicao',
    nome: 'Aquisição',
    nomeCurto: 'Aquisição',
    peso: 1.0,
    descricao: 'Você escolhe canais com método ou tenta um pouco de tudo?',
    perguntas: [
      {
        id: 'cac-conhecido',
        texto: 'Você sabe quanto custa adquirir um cliente, por canal?',
        escala: [
          'Não sei nem o custo médio',
          'Sei o custo médio geral (blended)',
          'Sei por canal, de forma aproximada',
          'Sei por canal, com boa confiança',
          'Sei por canal e por campanha, com acompanhamento semanal',
        ],
        recomendacao:
          'Calcule o CAC por canal incluindo mídia, ferramentas e salários. CAC médio esconde o canal que está queimando dinheiro.',
        aula: 'midia-paga-cac-payback',
      },
      {
        id: 'teto-cac',
        texto: 'Você sabe qual é o CAC máximo que o seu negócio suporta?',
        escala: [
          'Nunca calculamos',
          'Temos um número de sensação',
          'Calculamos com base no ticket, sem considerar margem',
          'Calculamos a partir de LTV e margem bruta',
          'Calculado, revisado e usado como limite operacional das campanhas',
        ],
        recomendacao:
          'Calcule o LTV usando margem bruta (não receita) e defina o teto de CAC como LTV ÷ 3. Esse número vira o limite de toda campanha.',
        aula: 'midia-paga-cac-payback',
      },
      {
        id: 'metodo-canais',
        texto: 'Como você decide em quais canais investir?',
        escala: [
          'Fazemos o que sempre fizemos',
          'Seguimos o que o mercado está falando',
          'Testamos por intuição, sem critério de sucesso',
          'Testamos com orçamento e critério definidos',
          'Processo estruturado de teste, com decisão de escalar ou desligar',
        ],
        recomendacao:
          'Liste todos os canais possíveis, escolha no máximo 3 para testar em paralelo com orçamento e critério de sucesso definidos antes de começar.',
        aula: 'canais-e-bullseye',
        material: 'playbook-aquisicao',
      },
      {
        id: 'concentracao',
        texto: 'Qual a participação do seu maior canal no total de aquisições?',
        escala: [
          'Mais de 90% — dependemos de um canal só',
          'Entre 70% e 90%',
          'Entre 50% e 70%',
          'Entre 30% e 50%',
          'Menos de 30% — a aquisição é bem distribuída',
        ],
        recomendacao:
          'Concentração acima de 70% é risco estrutural: uma mudança de algoritmo ou de política pode cortar seu crescimento da noite para o dia. Comece a testar o segundo canal antes de precisar.',
        aula: 'canais-e-bullseye',
        caso: 'airbnb-craigslist',
      },
      {
        id: 'qualidade-canal',
        texto: 'Você compara a qualidade dos clientes (ativação e churn) entre canais?',
        escala: [
          'Não comparamos',
          'Comparamos só o volume',
          'Comparamos volume e custo',
          'Comparamos também a ativação',
          'Comparamos ativação, retenção e LTV por canal',
        ],
        recomendacao:
          'Compare ativação e churn em 90 dias por canal. É comum o canal de CAC mais baixo ser, na prática, o mais caro.',
        aula: 'analise-de-funil',
        material: 'template-one-pager-canal',
      },
    ],
  },

  {
    id: 'ativacao',
    nome: 'Ativação e onboarding',
    nomeCurto: 'Ativação',
    peso: 1.4,
    descricao:
      'A etapa mais barata de consertar e a mais ignorada na maioria das empresas.',
    perguntas: [
      {
        id: 'aha',
        texto: 'Você identificou o comportamento que separa quem fica de quem abandona?',
        escala: [
          'Nunca investigamos',
          'Temos uma hipótese, sem validação',
          'Identificamos por observação informal',
          'Identificamos com análise comparativa de dados',
          'Identificado, validado por experimento e usado como meta de ativação',
        ],
        recomendacao:
          'Compare quem ficou 6+ meses com quem saiu no primeiro mês e procure o comportamento da primeira semana que separa os grupos. Depois valide levando pessoas até ele.',
        aula: 'ativacao-e-aha-moment',
        caso: 'facebook-7-amigos',
      },
      {
        id: 'taxa-ativacao',
        texto: 'Você mede a taxa de ativação (% dos cadastros que chegam ao valor)?',
        escala: [
          'Não medimos',
          'Medimos só cadastros',
          'Medimos algo parecido, sem definição clara',
          'Medimos com definição clara de ativação',
          'Medimos por canal e por coorte, com meta definida',
        ],
        recomendacao:
          'Defina o evento de ativação, instrumente e passe a acompanhar semanalmente. Melhorar ativação multiplica o resultado de todo o investimento em aquisição.',
        aula: 'ativacao-e-aha-moment',
        exercicio: 'mapear-funil',
      },
      {
        id: 'onboarding',
        texto: 'O onboarding foi desenhado para levar o usuário ao valor o mais rápido possível?',
        escala: [
          'Não temos onboarding',
          'Temos um tour genérico de funcionalidades',
          'Temos um fluxo, mas nunca foi revisado',
          'Fluxo desenhado em torno do momento de valor',
          'Fluxo otimizado por experimentos, com medição etapa a etapa',
        ],
        recomendacao:
          'Remova do onboarding tudo que não aproxima o usuário do momento de valor. Adie perfil, preferências e configurações para depois da primeira experiência boa.',
        aula: 'ativacao-e-aha-moment',
        material: 'playbook-ativacao',
      },
      {
        id: 'tela-vazia',
        texto: 'O usuário novo encontra uma tela vazia ao entrar no produto?',
        escala: [
          'Sim, começa do zero absoluto',
          'Sim, mas há um tutorial em texto',
          'Há alguma orientação inicial',
          'Oferecemos modelos prontos ou dados de exemplo',
          'Modelos, importação de dados e um próximo passo único e claro',
        ],
        recomendacao:
          'A tela vazia é um dos maiores destruidores de ativação. Carregue dados de exemplo ou ofereça modelos prontos para os 5 casos de uso mais comuns.',
        aula: 'ativacao-e-aha-moment',
        caso: 'notion-templates',
      },
      {
        id: 'reengajamento',
        texto: 'Quem começa e não conclui o onboarding recebe algum estímulo para voltar?',
        escala: [
          'Não, ninguém é contatado',
          'Recebem o mesmo e-mail genérico de todos',
          'Há um e-mail de boas-vindas, sem relação com o que faltou',
          'Há e-mail de retomada apontando o passo pendente',
          'Régua de retomada segmentada por onde a pessoa parou, medida e testada',
        ],
        recomendacao:
          'Crie um e-mail ou notificação em até 24h para quem começou e não terminou, retomando exatamente do ponto em que parou. É um dos testes de menor esforço e maior retorno.',
        aula: 'ativacao-e-aha-moment',
      },
    ],
  },

  {
    id: 'retencao',
    nome: 'Retenção',
    nomeCurto: 'Retenção',
    peso: 1.5,
    descricao:
      'A dimensão de maior peso: sem retenção, todo investimento em aquisição escapa.',
    perguntas: [
      {
        id: 'conhece-churn',
        texto: 'Você sabe qual percentual da sua base sai por mês?',
        escala: [
          'Não faço ideia',
          'Tenho uma sensação',
          'Sei aproximadamente',
          'Sei com precisão, mês a mês',
          'Sei por coorte, por canal e separando churn voluntário do involuntário',
        ],
        recomendacao:
          'Calcule o churn mensal e separe o voluntário (cancelou) do involuntário (falha de pagamento). O segundo costuma ser uma fatia relevante e é o mais barato de recuperar.',
        aula: 'retencao-e-coortes',
      },
      {
        id: 'curva',
        texto: 'A sua curva de retenção estabiliza em algum patamar acima de zero?',
        escala: [
          'Não sei — nunca levantei a curva',
          'Vai a zero: quase ninguém permanece',
          'Cai muito, estabiliza num patamar bem baixo',
          'Estabiliza num patamar razoável',
          'Estabiliza num patamar saudável, ou sobe com o tempo',
        ],
        recomendacao:
          'Levante a curva de retenção de uma coorte de 3 meses atrás. Se ela vai a zero, o problema é de product-market fit — não aumente a verba de aquisição.',
        aula: 'product-market-fit',
        material: 'planilha-coortes',
      },
      {
        id: 'sinais-risco',
        texto: 'Você identifica clientes em risco de cancelar antes que eles cancelem?',
        escala: [
          'Descobrimos quando o cancelamento chega',
          'Às vezes alguém percebe',
          'Temos alguns sinais informais',
          'Temos critérios definidos de risco e uma lista de contas',
          'Alertas automáticos de risco com ação definida para cada nível',
        ],
        recomendacao:
          'Defina 3 sinais de risco (queda de uso, redução de usuários ativos, chamado não resolvido) e crie uma lista semanal de contas em risco. Vale mais do que qualquer campanha genérica.',
        aula: 'retencao-e-coortes',
        material: 'playbook-retencao',
      },
      {
        id: 'cobranca',
        texto: 'Existe régua de recuperação para falhas de pagamento?',
        escala: [
          'Não temos nada',
          'Uma tentativa só, e o cliente é cancelado',
          'Algumas tentativas automáticas',
          'Régua de tentativas + aviso ao cliente',
          'Régua completa: tentativas, aviso prévio de vencimento e página fácil de atualizar o cartão',
        ],
        recomendacao:
          'Implemente novas tentativas em D+1, D+3 e D+7, aviso antes do vencimento do cartão e uma página simples para atualizar o pagamento. É receita que já era sua.',
        aula: 'retencao-e-coortes',
        material: 'playbook-retencao',
      },
      {
        id: 'habito',
        texto: 'O produto tem algum mecanismo que traz o cliente de volta sozinho?',
        escala: [
          'Nenhum — depende de o cliente lembrar',
          'Só e-mail de marketing genérico',
          'Notificações básicas, sem teste',
          'Gatilhos pensados e ligados ao valor do produto',
          'Loop de hábito desenhado, medido e testado, com contra-métrica de satisfação',
        ],
        recomendacao:
          'Mapeie gatilho → ação simples → recompensa → investimento acumulado. Sem um gatilho externo confiável, a retenção depende da memória do cliente.',
        aula: 'engajamento-e-loops-de-habito',
        caso: 'duolingo-streaks',
      },
    ],
  },

  {
    id: 'receita',
    nome: 'Receita e pricing',
    nomeCurto: 'Receita',
    peso: 1.1,
    descricao: 'Preço é a alavanca de resultado mais rápida — e a menos testada.',
    perguntas: [
      {
        id: 'margem',
        texto: 'Você sabe sua margem de contribuição por venda, com todos os custos variáveis?',
        escala: [
          'Não calculamos',
          'Sabemos a margem bruta aproximada',
          'Calculamos, sem incluir todos os custos',
          'Calculamos incluindo frete, taxas e embalagem',
          'Calculada por produto/plano e revisada periodicamente',
        ],
        recomendacao:
          'Monte a conta de unit economics por pedido incluindo produto, frete, taxa de pagamento, embalagem e impostos. Sem esse número, toda meta de ROAS é chute.',
        aula: 'monetizacao-e-pricing',
        material: 'planilha-unit-economics',
      },
      {
        id: 'teste-preco',
        texto: 'Quando foi a última vez que você testou preço ou empacotamento?',
        escala: [
          'Nunca testamos',
          'Mudamos uma vez, sem teste',
          'Testamos há mais de 2 anos',
          'Testamos no último ano',
          'Testamos e revisamos de forma recorrente',
        ],
        recomendacao:
          'Preço é o experimento de maior impacto por unidade de esforço. Teste uma faixa nova em uma landing segmentada por 2 semanas antes de mudar a tabela geral.',
        aula: 'monetizacao-e-pricing',
      },
      {
        id: 'expansao',
        texto: 'Existe um caminho claro para o cliente atual pagar mais ao longo do tempo?',
        escala: [
          'Não existe — o cliente paga sempre o mesmo',
          'Existe, mas ninguém trabalha isso',
          'Temos upsell reativo, quando o cliente pede',
          'Temos caminho de expansão definido e ofertado',
          'Expansão medida como métrica (NRR) e trabalhada ativamente',
        ],
        recomendacao:
          'Defina o caminho de expansão: mais assentos, mais volume, mais módulos. Crescer dentro da base é sempre mais barato do que adquirir cliente novo.',
        aula: 'monetizacao-e-pricing',
        tema: 'saas-b2b',
      },
      {
        id: 'desconto',
        texto: 'Com que frequência você usa desconto para fechar venda ou reter cliente?',
        escala: [
          'Quase sempre — desconto é parte do processo',
          'Com frequência, sem controle',
          'Às vezes, com aprovação',
          'Raramente, com política definida',
          'Política clara de desconto, com impacto medido na margem e na retenção',
        ],
        recomendacao:
          'Desconto recorrente é sintoma de proposta de valor mal comunicada. Antes de baixar o preço, teste mudar a comunicação e a estrutura de planos.',
        aula: 'monetizacao-e-pricing',
      },
      {
        id: 'ltv-cac',
        texto: 'Você acompanha a razão LTV/CAC e o payback do CAC?',
        escala: [
          'Não conheço esses indicadores',
          'Conheço, mas não calculo',
          'Calculo esporadicamente',
          'Acompanho mensalmente',
          'Acompanho por canal e por coorte, e uso para decidir investimento',
        ],
        recomendacao:
          'Calcule LTV/CAC com LTV sobre margem bruta e o payback em meses. São os dois números que dizem se você pode acelerar o investimento em aquisição.',
        aula: 'midia-paga-cac-payback',
      },
    ],
  },

  {
    id: 'indicacao',
    nome: 'Indicação e loops',
    nomeCurto: 'Indicação',
    peso: 0.8,
    descricao:
      'Peso menor de propósito: loops só funcionam depois que retenção e ativação estão de pé.',
    perguntas: [
      {
        id: 'mede-indicacao',
        texto: 'Você sabe quantos clientes chegam por indicação?',
        escala: [
          'Não medimos',
          'Sabemos por autodeclaração no cadastro',
          'Temos uma estimativa aproximada',
          'Rastreamos indicações com link ou código',
          'Rastreamos e acompanhamos a taxa de indicação como métrica',
        ],
        recomendacao:
          'Crie um mecanismo de rastreamento de indicação (link ou código próprio). Sem medir, é impossível saber se vale investir nesse canal.',
        aula: 'referral-e-loops-virais',
      },
      {
        id: 'programa',
        texto: 'Existe um programa ou mecanismo estruturado de indicação?',
        escala: [
          'Não existe nada',
          'Pedimos indicação informalmente',
          'Temos um programa, mas escondido no site',
          'Programa ativo, com prêmio para os dois lados',
          'Programa integrado ao produto, testado e otimizado',
        ],
        recomendacao:
          'Se a retenção já estiver saudável, monte um programa com prêmio para os dois lados e coloque o convite dentro do fluxo, logo após um momento de valor.',
        aula: 'referral-e-loops-virais',
        caso: 'dropbox-referral',
      },
      {
        id: 'loop',
        texto: 'O seu produto tem algum loop — algo que torna o próximo cliente mais fácil de conquistar?',
        escala: [
          'Nenhum: cada cliente novo custa o mesmo',
          'Temos boca a boca, mas não é sistemático',
          'Existe um loop fraco e não intencional',
          'Temos um loop identificado e sendo trabalhado',
          'Loop desenhado, medido e otimizado deliberadamente',
        ],
        recomendacao:
          'Pergunte: o que acontece de bom quando alguém vira cliente, que barateia o próximo? Se a resposta for "nada", você depende de comprar tráfego para sempre.',
        aula: 'funil-aarrr-e-flywheel',
        caso: 'figma-multiplayer',
      },
      {
        id: 'artefatos',
        texto: 'Algo que seu cliente usa ou envia expõe sua marca a não clientes?',
        escala: [
          'Nada é compartilhado externamente',
          'Alguns materiais, sem identificação nossa',
          'Há marca em alguns materiais',
          'Artefatos compartilháveis com identificação e link',
          'Artefatos desenhados como canal, com conversão medida',
        ],
        recomendacao:
          'Mapeie o que o cliente envia para fora — proposta, relatório, link, recibo, agendamento — e transforme esses artefatos em porta de entrada.',
        aula: 'referral-e-loops-virais',
        caso: 'calendly-viralidade-embutida',
      },
      {
        id: 'nps',
        texto: 'Você mede satisfação de forma estruturada e age sobre as respostas?',
        escala: [
          'Não medimos',
          'Medimos, mas ninguém olha',
          'Medimos e olhamos o número',
          'Medimos, lemos os comentários e respondemos',
          'Medimos, agimos e fechamos o ciclo com quem respondeu',
        ],
        recomendacao:
          'Meça satisfação após um momento de valor e sempre inclua a pergunta aberta. O valor está nas respostas escritas, não na nota.',
        aula: 'retencao-e-coortes',
      },
    ],
  },

  {
    id: 'processo',
    nome: 'Time e processo',
    nomeCurto: 'Processo',
    peso: 1.2,
    descricao:
      'A diferença entre um time que cresce e um que se esforça está no ritmo e na memória.',
    perguntas: [
      {
        id: 'experimentos',
        texto: 'Quantos experimentos você concluiu nos últimos 3 meses?',
        escala: [
          'Nenhum',
          '1 ou 2',
          '3 a 5',
          '6 a 12',
          'Mais de 12, com ritmo constante',
        ],
        recomendacao:
          'Velocidade de experimentação é o melhor indicador antecedente de crescimento. Comece com um teste por semana, mesmo que pequeno, e mantenha o ritmo.',
        aula: 'ritmo-semanal',
        caso: 'booking-experimentacao',
      },
      {
        id: 'hipoteses',
        texto: 'As ideias viram hipóteses escritas com critério de sucesso antes de serem executadas?',
        escala: [
          'Não — executamos direto',
          'Escrevemos o que vamos fazer, sem critério de sucesso',
          'Às vezes definimos uma meta',
          'Sempre escrevemos hipótese com critério',
          'Hipótese completa, com métrica principal e contra-métricas definidas antes',
        ],
        recomendacao:
          'Use o formato completo: evidência + mudança + efeito esperado + critério mensurável com prazo. Definir o sucesso depois do resultado anula o experimento.',
        aula: 'escrever-hipoteses',
      },
      {
        id: 'priorizacao',
        texto: 'Como você decide qual experimento fazer primeiro?',
        escala: [
          'Quem pede com mais insistência',
          'Decisão do gestor, sem critério explícito',
          'Discussão em grupo, sem método',
          'Usamos um método (ICE, RICE ou PXL)',
          'Método aplicado consistentemente, com backlog ordenado e revisado',
        ],
        recomendacao:
          'Adote um método explícito de priorização e aplique a todas as ideias. O método importa menos do que a consistência — o ganho vem de tirar o viés da sala.',
        aula: 'priorizacao-ice-rice-pxl',
      },
      {
        id: 'documentacao',
        texto: 'O que você aprendeu com os experimentos passados está registrado em algum lugar?',
        escala: [
          'Não registramos nada',
          'Está espalhado em conversas e apresentações',
          'Alguns resultados estão em planilhas',
          'Temos um repositório, parcialmente atualizado',
          'Repositório completo, consultado antes de propor novos testes',
        ],
        recomendacao:
          'Crie um repositório único de aprendizados, com uma frase por experimento. Sem isso, a empresa repete os mesmos testes a cada troca de time.',
        aula: 'backlog-e-documentacao',
      },
      {
        id: 'mandato',
        texto: 'Quem cuida de growth pode mexer no produto (onboarding, preço, fluxo)?',
        escala: [
          'Não — só em campanhas e anúncios',
          'Só com aprovação demorada, caso a caso',
          'Consegue influenciar, mas depende de outras áreas',
          'Tem autonomia em parte do produto',
          'Tem mandato claro e um campo de jogo definido para experimentar',
        ],
        recomendacao:
          'Sem acesso ao produto, growth vira só mídia. Negocie um "campo de jogo" — as áreas em que o time pode testar sem aprovação prévia.',
        aula: 'time-de-growth',
        caso: 'booking-experimentacao',
      },
    ],
  },
]

export const TOTAL_PERGUNTAS = DIMENSOES.reduce(
  (s, d) => s + d.perguntas.length,
  0
)

/* --------------------------------------------------------------------------
   Cálculo do resultado
   -------------------------------------------------------------------------- */

/**
 * Recebe { [dimensaoId.perguntaId]: 0..4 } e devolve scores, gargalo e ações.
 */
export function calcularDiagnostico(respostas = {}) {
  const chave = (d, p) => `${d.id}.${p.id}`

  const dimensoes = DIMENSOES.map((d) => {
    const notas = d.perguntas
      .map((p) => respostas[chave(d, p)])
      .filter((v) => v !== undefined && v !== null)

    const respondidas = notas.length
    const soma = notas.reduce((a, b) => a + b, 0)
    const maximo = respondidas * 4
    const score = maximo > 0 ? (soma / maximo) * 100 : null

    return {
      id: d.id,
      nome: d.nome,
      nomeCurto: d.nomeCurto,
      peso: d.peso,
      descricao: d.descricao,
      score,
      respondidas,
      total: d.perguntas.length,
    }
  })

  const comScore = dimensoes.filter((d) => d.score !== null)
  const somaPesos = comScore.reduce((s, d) => s + d.peso, 0)
  const scoreGlobal =
    somaPesos > 0
      ? comScore.reduce((s, d) => s + d.score * d.peso, 0) / somaPesos
      : null

  // Gargalo = maior (fraqueza x peso). Retenção fraca dói mais que indicação fraca.
  const gargalo =
    comScore.length > 0
      ? comScore.reduce((pior, d) => {
          const dor = (100 - d.score) * d.peso
          const dorPior = (100 - pior.score) * pior.peso
          return dor > dorPior ? d : pior
        })
      : null

  // Plano de ação: toda pergunta com nota <= 2 vira recomendação.
  const acoes = []
  DIMENSOES.forEach((d) => {
    d.perguntas.forEach((p) => {
      const nota = respostas[chave(d, p)]
      if (nota === undefined || nota === null || nota > 2) return
      acoes.push({
        id: chave(d, p),
        dimensao: d.nome,
        dimensaoId: d.id,
        peso: d.peso,
        nota,
        titulo: p.texto,
        recomendacao: p.recomendacao,
        aula: p.aula,
        tema: p.tema,
        caso: p.caso,
        material: p.material,
        exercicio: p.exercicio,
        // Prioridade: quanto menor a nota e maior o peso, mais urgente.
        prioridade: (4 - nota) * d.peso,
      })
    })
  })

  acoes.sort((a, b) => b.prioridade - a.prioridade)

  const respondidasTotal = Object.values(respostas).filter(
    (v) => v !== undefined && v !== null
  ).length

  return {
    dimensoes,
    scoreGlobal,
    gargalo,
    acoes,
    respondidas: respondidasTotal,
    totalPerguntas: TOTAL_PERGUNTAS,
    completo: respondidasTotal === TOTAL_PERGUNTAS,
  }
}

/**
 * Plano 30/60/90: distribui as ações priorizadas em três fases, com foco
 * declarado em cada uma.
 */
export function montarPlano90(acoes = []) {
  const alta = acoes.slice(0, 4)
  const media = acoes.slice(4, 9)
  const baixa = acoes.slice(9, 14)

  return [
    {
      fase: 'Primeiros 30 dias',
      foco: 'Parar a sangria e enxergar',
      descricao:
        'Nesta fase o objetivo não é crescer: é conseguir medir e tapar o maior vazamento. Resista à tentação de lançar campanha.',
      acoes: alta,
    },
    {
      fase: 'Dias 31 a 60',
      foco: 'Estruturar o funil e o ritmo',
      descricao:
        'Com medição de pé, comece o ciclo de experimentação e ataque as etapas com maior perda absoluta.',
      acoes: media,
    },
    {
      fase: 'Dias 61 a 90',
      foco: 'Escalar o que provou funcionar',
      descricao:
        'Agora sim: aumente o investimento no que já demonstrou retorno e comece a construir loops de longo prazo.',
      acoes: baixa,
    },
  ]
}
