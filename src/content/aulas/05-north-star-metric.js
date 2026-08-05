export default {
  id: 'north-star-metric',
  etapa: 'fundamentos',
  titulo: 'North Star Metric e árvore de métricas',
  resumo:
    'Como escolher a única métrica que alinha a empresa inteira e decompô-la em alavancas que os times conseguem mover.',
  duracao: 13,
  tags: ['fundamentos', 'métricas', 'kpi', 'estratégia'],
  objetivos: [
    'Escolher uma North Star Metric que represente valor entregue ao cliente',
    'Distinguir métrica-guia de métrica de vaidade e de métrica financeira',
    'Construir a árvore que liga a NSM às alavancas operacionais',
    'Definir os contra-indicadores que impedem otimizações destrutivas',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'North Star Metric (métrica-guia, ou métrica do norte) é o único número que melhor representa o valor que sua empresa entrega ao cliente. Ela existe para resolver um problema organizacional: quando cada time otimiza a própria métrica, a soma das otimizações locais frequentemente piora o resultado global.',
    },
    {
      t: 'exemplo',
      rotulo: 'O problema que a NSM resolve',
      texto:
        'Marketing é cobrado por leads e traz leads baratos e desqualificados. Vendas é cobrada por contratos fechados e promete o que o produto não faz. Suporte é cobrado por tempo de atendimento e encerra chamados sem resolver. Todos batem a meta. O cliente cancela em 60 dias e a empresa encolhe — com todos os painéis verdes.',
    },
    { t: 'h2', texto: 'Os quatro critérios de uma boa NSM' },
    {
      t: 'ol',
      itens: [
        '**Representa valor entregue ao cliente.** Se o número sobe, o cliente ganhou algo de verdade — não apenas a empresa.',
        '**Antecede a receita.** Ela sobe *antes* do faturamento subir. Receita é resultado, não guia: quando você percebe que caiu, o estrago é de meses atrás.',
        '**É influenciável pelos times.** Todo time precisa conseguir apontar como o próprio trabalho a move. Métrica que ninguém consegue mexer vira decoração de slide.',
        '**É compreensível sem explicação.** Se precisa de cinco minutos de contexto, ela não vai alinhar ninguém.',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Receita não é boa North Star',
      texto:
        'Faturamento é consequência, é atrasado e pode subir enquanto o negócio piora (aumentando preço para uma base que está fugindo). Use receita como resultado a acompanhar, e a NSM como o que você persegue.',
    },
    { t: 'h2', texto: 'Métrica de valor x métrica de vaidade' },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Métricas de valor',
        itens: [
          'Usuários que realizaram a ação central na semana',
          'Noites reservadas / pedidos entregues no prazo',
          'Mensagens trocadas entre equipes ativas',
          'Clientes que recompraram em 90 dias',
          'Horas de conteúdo efetivamente consumidas',
        ],
      },
      ruim: {
        titulo: 'Métricas de vaidade',
        itens: [
          'Total acumulado de cadastros desde sempre',
          'Seguidores e curtidas',
          'Downloads do app (sem uso)',
          'Impressões e alcance',
          'Número de funcionalidades lançadas',
        ],
      },
    },
    {
      t: 'p',
      texto:
        'O teste rápido: **uma métrica de vaidade só sobe.** Cadastros acumulados nunca caem, mesmo com a empresa afundando. Se o número não pode piorar quando o negócio piora, ele não serve para guiar decisão.',
    },
    { t: 'h2', texto: 'Exemplos por modelo de negócio' },
    {
      t: 'tabela',
      colunas: ['Modelo', 'North Star possível', 'Por que funciona'],
      linhas: [
        [
          'SaaS B2B colaborativo',
          'Equipes com 3+ membros ativos por semana',
          'Captura valor real e prevê retenção melhor que "logins"',
        ],
        [
          'E-commerce',
          'Pedidos entregues no prazo por cliente ativo',
          'Une volume e qualidade — pedido com problema não conta',
        ],
        [
          'Marketplace',
          'Transações concluídas entre as duas pontas',
          'Só sobe se oferta e demanda estiverem saudáveis',
        ],
        [
          'App de conteúdo',
          'Minutos de conteúdo consumidos por usuário ativo',
          'Tempo de uso é o valor entregue nessa categoria',
        ],
        [
          'Infoproduto / educação',
          'Alunos que concluíram um módulo na semana',
          'Progresso prevê satisfação, recompra e indicação',
        ],
        [
          'Serviço B2B / agência',
          'Clientes atingindo a meta contratada no trimestre',
          'Alinha o time ao resultado do cliente, não ao esforço',
        ],
        [
          'Negócio local',
          'Clientes atendidos que retornam em 6 meses',
          'Retorno é a prova de satisfação em serviço presencial',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'info',
      titulo: 'Referência histórica',
      texto:
        'O caso mais citado é o do Airbnb, que adotou **noites reservadas** em vez de cadastros: a métrica só sobe quando hóspede e anfitrião obtêm valor ao mesmo tempo. Marketplaces em geral fazem bem em escolher métricas que exigem as duas pontas saudáveis.',
    },
    { t: 'h2', texto: 'A árvore de métricas' },
    {
      t: 'p',
      texto:
        'Uma NSM sozinha é abstrata demais para orientar o trabalho de terça-feira. Ela precisa ser decomposta em fatores que multiplicam entre si até chegar em algo que uma pessoa consiga mudar.',
    },
    {
      t: 'formula',
      nome: 'Decomposição típica',
      corpo:
        'NSM = (Usuários ativos) × (Frequência de uso) × (Profundidade por uso)',
      nota: 'Cada fator vira responsabilidade de um time e se decompõe de novo até virar tarefa.',
    },
    {
      t: 'exemplo',
      rotulo: 'Árvore completa — SaaS de gestão de projetos',
      itens: [
        '**NSM:** equipes com 3+ membros ativos por semana',
        '**Nível 1 — Novas equipes ativadas:** tráfego qualificado × conversão em teste × taxa de ativação',
        '**Nível 1 — Equipes retidas:** retenção em D30 × retenção em D90 × taxa de expansão',
        '**Nível 2 — Taxa de ativação:** % que convida ao menos 1 colega × % que cria o primeiro projeto × % que conclui a primeira tarefa',
        '**Nível 3 — % que convida colega:** posição do convite no onboarding · texto do convite · atrito de importar contatos · incentivo oferecido',
      ],
    },
    {
      t: 'p',
      texto:
        'Só no nível 3 aparece algo que se transforma em experimento na segunda-feira: *"mover o convite de colega da tela 5 para a tela 2 do onboarding"*. É esse o objetivo da árvore — descer da estratégia até a alavanca operacional sem perder a linha que liga uma coisa à outra.',
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'Como usar a árvore na priorização',
      texto:
        'Antes de aprovar qualquer experimento, aponte no desenho **qual nó ele move**. Se o experimento não encontra lugar na árvore, ou a árvore está incompleta ou o experimento não deveria ser prioridade.',
    },
    { t: 'h2', texto: 'Contra-métricas: o freio de segurança' },
    {
      t: 'p',
      texto:
        'Toda métrica isolada pode ser otimizada de forma destrutiva. Por isso, cada NSM precisa de pelo menos uma **contra-métrica** — um número que não pode piorar enquanto o principal melhora.',
    },
    {
      t: 'tabela',
      colunas: ['Se a NSM é...', 'O atalho destrutivo é...', 'Contra-métrica'],
      linhas: [
        [
          'Pedidos por mês',
          'Cupons agressivos que destroem a margem',
          'Margem de contribuição por pedido',
        ],
        [
          'Tempo de uso do app',
          'Mecânicas viciantes que geram arrependimento',
          'Satisfação declarada e taxa de desinstalação',
        ],
        [
          'Novos cadastros',
          'Tráfego barato e desqualificado',
          'Taxa de ativação dos novos cadastros',
        ],
        [
          'Contratos fechados',
          'Vender para quem não tem encaixe',
          'Churn em 90 dias por coorte de venda',
        ],
        [
          'Chamados resolvidos',
          'Fechar sem resolver de fato',
          'Taxa de reabertura do mesmo chamado',
        ],
      ],
    },
    { t: 'h2', texto: 'Erros frequentes na adoção' },
    {
      t: 'ul',
      itens: [
        '**Escolher três NSMs.** Se são três, não é norte — é uma rosa dos ventos. Uma métrica-guia, com as outras como métricas de apoio na árvore.',
        '**Trocar a cada trimestre.** A NSM deve durar anos. O que muda a cada trimestre são as alavancas que você ataca dentro da árvore.',
        '**Escolher algo que o time não consegue mover.** "Participação de mercado" não é influenciável por ninguém em uma semana.',
        '**Nunca mostrar o número.** A NSM só alinha se estiver visível para todos, atualizada, com o histórico à vista.',
        '**Confundir com meta.** A NSM é a métrica; a meta é o valor que você quer atingir nela em um prazo.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Como começar sem travar',
      texto:
        'Não espere a métrica perfeita. Escolha a melhor candidata hoje, use por um trimestre e ajuste. Uma NSM imperfeita em uso vale infinitamente mais do que a ideal em discussão há seis meses. Monte a sua no [painel de KPIs](/kpis).',
    },
  ],
  resumoFinal: [
    'NSM é o único número que representa valor entregue ao cliente e antecede a receita.',
    'Métrica de vaidade só sobe; métrica de valor pode piorar quando o negócio piora.',
    'A árvore decompõe a NSM em fatores até chegar em alavancas operacionais testáveis.',
    'Toda NSM precisa de contra-métricas para impedir otimizações destrutivas.',
    'Uma NSM só, mantida por anos, visível para todos — as alavancas é que mudam.',
  ],
  aplicarHoje: [
    'Escreva três candidatas a NSM e aplique os quatro critérios a cada uma; escolha a que passar em mais.',
    'Decomponha a escolhida em dois níveis até chegar em algo que dá para testar em duas semanas.',
    'Defina uma contra-métrica e combine com o time que ela não pode piorar enquanto a NSM sobe.',
  ],
  relacionados: {
    casos: ['airbnb-craigslist', 'facebook-7-amigos'],
    temas: ['saas-b2b', 'ecommerce'],
  },
}
