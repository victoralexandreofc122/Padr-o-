export default {
  id: 'outbound-e-vendas',
  etapa: 'aquisicao',
  titulo: 'Outbound e vendas como canal de growth',
  resumo:
    'Quando prospecção ativa faz sentido, como estruturar a máquina e por que a maioria das abordagens é ignorada.',
  duracao: 15,
  tags: ['aquisição', 'outbound', 'vendas', 'b2b'],
  objetivos: [
    'Saber se o seu ticket sustenta uma operação de outbound',
    'Construir uma lista segmentada em vez de comprar base',
    'Escrever abordagens que recebem resposta',
    'Medir a máquina de vendas com as métricas certas',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Outbound é ir buscar o cliente que ainda não sabe que precisa de você. É o canal mais previsível de todos — dá para estimar quantas reuniões você terá no mês que vem — e o mais caro por cliente. Essa combinação define exatamente quando ele funciona.',
    },
    { t: 'h2', texto: 'A conta que decide' },
    {
      t: 'p',
      texto:
        'Antes de qualquer tática: outbound só fecha a conta quando o ticket paga o custo humano envolvido. Faça esta estimativa antes de contratar alguém.',
    },
    {
      t: 'exemplo',
      rotulo: 'Custo real de uma reunião fechada',
      itens: [
        'Um profissional de prospecção custa, com encargos e ferramentas, algo em torno de R$ 8.000 a R$ 12.000 por mês.',
        'Uma operação bem-feita produz, por profissional, algo entre 10 e 25 reuniões qualificadas por mês.',
        'Isso coloca o custo por reunião na faixa de R$ 400 a R$ 1.000.',
        'Com 25% de conversão de reunião em contrato, o CAC fica entre R$ 1.600 e R$ 4.000 — antes de contar o vendedor que fecha.',
        '**Conclusão:** com ticket anual abaixo de ~R$ 5.000, a conta raramente fecha. Nesses casos, autosserviço e inbound são melhores caminhos.',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Números indicativos',
      texto:
        'As faixas acima são ordens de grandeza para você fazer a conta com os seus custos, não referências de mercado. O que importa é o método: estime custo por reunião, aplique sua taxa de fechamento e compare com o seu LTV.',
    },
    { t: 'h2', texto: 'Lista: qualidade vence volume, sempre' },
    {
      t: 'p',
      texto:
        'A diferença entre uma operação que funciona e uma que só incomoda pessoas está quase toda na lista. Abordar 1.000 empresas erradas produz menos resultado do que abordar 100 certas — e queima sua reputação e seu domínio de e-mail.',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Lista construída',
        itens: [
          'Filtrada pelos critérios do seu ICP, um a um',
          'Com um sinal de contexto: contratou alguém, abriu unidade, publicou vaga, mudou de sistema',
          'Contato certo identificado por cargo e responsabilidade',
          'Enriquecida com algo específico daquela empresa',
          'Menor e revisada por gente',
        ],
      },
      ruim: {
        titulo: 'Lista comprada',
        itens: [
          'Milhares de contatos sem critério',
          'Dados desatualizados, e-mails que não existem',
          'Sem contexto nenhum sobre a empresa',
          'Mesma mensagem para todos',
          'Queima o domínio e gera denúncia de spam',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'Base comprada é problema legal, não só de eficácia',
      texto:
        'No Brasil, a LGPD exige base legal para tratar dados pessoais. Prospecção B2B tem caminhos legítimos (legítimo interesse, dados públicos de empresa), mas comprar lista de dados pessoais sem consentimento nem origem rastreável expõe a empresa. Construa a lista; não compre.',
    },
    { t: 'h2', texto: 'A abordagem que recebe resposta' },
    {
      t: 'p',
      texto:
        'Quem você quer alcançar recebe dezenas de abordagens por semana, quase todas iguais. As três características que separam as que recebem resposta:',
    },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Primeira frase sobre a pessoa, não sobre você',
          texto:
            'A primeira linha decide se o resto será lido. Ela precisa provar que você olhou para aquela empresa especificamente. "Vi que vocês abriram três lojas este ano" funciona; "somos líderes em soluções inovadoras" é descartado.',
        },
        {
          titulo: 'Uma hipótese, não um catálogo',
          texto:
            'Diga qual problema você acredita que eles têm e por que acredita nisso. Estar errado é aceitável — e frequentemente gera resposta corrigindo você, o que abre a conversa.',
        },
        {
          titulo: 'Pedido pequeno e específico',
          texto:
            '"Faz sentido conversar 15 minutos na quinta?" converte muito melhor que "gostaria de agendar uma apresentação da nossa solução". Reduza o custo de dizer sim.',
        },
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'Estrutura de mensagem curta',
      itens: [
        '**Linha 1 (contexto específico):** "Vi que vocês abriram duas unidades em Campinas neste semestre."',
        '**Linha 2 (hipótese do problema):** "Normalmente, nessa fase, controlar agenda e estoque em planilhas separadas começa a gerar retrabalho na recepção."',
        '**Linha 3 (prova curta):** "Ajudamos 40 clínicas com esse problema — a [nome] reduziu o tempo de fechamento de mês de 2 dias para 2 horas."',
        '**Linha 4 (pedido pequeno):** "Faz sentido 15 minutos na quinta para eu entender como vocês fazem hoje?"',
        'Total: quatro linhas. Mensagens longas em prospecção não são lidas.',
      ],
    },
    { t: 'h2', texto: 'Cadência: persistência sem perseguição' },
    {
      t: 'p',
      texto:
        'A maioria das respostas positivas não vem no primeiro contato. Também não vem no décimo. Uma cadência razoável tem de 5 a 8 toques distribuídos em 2 a 3 semanas, variando o canal.',
    },
    {
      t: 'tabela',
      colunas: ['Toque', 'Canal', 'Conteúdo'],
      linhas: [
        ['Dia 1', 'E-mail', 'Abordagem principal, curta e específica'],
        ['Dia 3', 'Rede social profissional', 'Conexão sem pitch'],
        ['Dia 5', 'E-mail', 'Conteúdo útil, sem pedir nada'],
        ['Dia 9', 'Telefone', 'Ligação curta, referenciando os e-mails'],
        ['Dia 12', 'E-mail', 'Caso de cliente parecido'],
        ['Dia 16', 'E-mail', 'Encerramento: "posso parar de insistir?"'],
      ],
      nota:
        'O último e-mail, que oferece explicitamente encerrar o contato, costuma ter uma das maiores taxas de resposta da cadência.',
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Respeite o não',
      texto:
        'Quando alguém pede para não ser mais contatado, remova imediatamente e registre. Além de ser exigência legal, insistir gera denúncia de spam — que prejudica a entrega de todos os seus e-mails, inclusive os de clientes.',
    },
    { t: 'h2', texto: 'Métricas da máquina' },
    {
      t: 'p',
      texto:
        'Outbound é o canal mais fácil de medir porque cada etapa é contável. Acompanhe a cadeia inteira — o gargalo aparece sozinho.',
    },
    {
      t: 'tabela',
      colunas: ['Métrica', 'Diagnóstico quando está ruim'],
      linhas: [
        ['Taxa de entrega', 'Problema técnico de domínio ou lista suja'],
        ['Taxa de abertura', 'Assunto fraco ou remetente sem credibilidade'],
        ['Taxa de resposta', 'Mensagem genérica ou lista fora do ICP'],
        ['Resposta → reunião agendada', 'Qualificação frouxa ou pedido grande demais'],
        ['Reunião → oportunidade', 'Lista errada: você fala com quem não decide'],
        ['Oportunidade → contrato', 'Preço, produto ou concorrência'],
        ['Contrato → cliente retido', 'Venda mal qualificada — o pior problema de todos'],
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'A métrica que revela vendas mal feitas',
      texto:
        'Acompanhe o churn em 90 dias **por origem de venda**. Se os clientes vindos de outbound cancelam muito mais que os de inbound, o time está vendendo para quem não tem encaixe — e cada venda dessas custa suporte, reputação e reembolso.',
    },
    { t: 'h2', texto: 'Vendas e growth no mesmo time' },
    {
      t: 'p',
      texto:
        'Outbound é território natural de experimentação: ciclo curto de feedback, volume suficiente para comparar variações e custo baixo por teste. As variáveis que mais movem o resultado:',
    },
    {
      t: 'ul',
      itens: [
        '**Segmento da lista** — o teste de maior impacto e o menos feito. Compare a taxa de resposta entre dois segmentos antes de mexer no texto.',
        '**Primeira linha da mensagem** — muda a taxa de resposta mais do que qualquer outro elemento.',
        '**Tamanho do pedido** — "15 minutos" contra "uma conversa" contra "uma demonstração".',
        '**Canal do primeiro toque** — e-mail, rede social ou telefone mudam completamente o resultado por setor.',
        '**Prova social usada** — cliente do mesmo setor supera cliente famoso de outro setor.',
      ],
    },
  ],
  resumoFinal: [
    'Outbound só fecha a conta com ticket alto: estime custo por reunião, aplique sua taxa de fechamento e compare com o LTV.',
    'Lista construída com critério e contexto vence lista comprada em resultado e em risco legal.',
    'A primeira linha precisa provar que você olhou para aquela empresa; mensagens longas não são lidas.',
    'Cadência de 5 a 8 toques em 2 a 3 semanas, com canais variados e encerramento explícito.',
    'Acompanhe o churn por origem de venda: outbound com churn alto significa venda mal qualificada.',
  ],
  aplicarHoje: [
    'Faça a conta: custo mensal do time ÷ reuniões geradas × (1 ÷ taxa de fechamento) = seu CAC de outbound.',
    'Reescreva sua abordagem padrão em quatro linhas, começando com um contexto específico da empresa abordada.',
    'Compare o churn em 90 dias dos clientes vindos de outbound com os de outros canais.',
  ],
  relacionados: {
    casos: ['gympass-b2b2c', 'rd-station-educacao'],
    temas: ['saas-b2b', 'servico-b2b'],
  },
}
