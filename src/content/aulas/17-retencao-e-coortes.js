export default {
  id: 'retencao-e-coortes',
  etapa: 'retencao',
  titulo: 'Retenção: coortes, churn e curvas',
  resumo:
    'Como ler a curva que revela se o seu negócio se sustenta, e o que fazer com cada formato dela.',
  duracao: 16,
  tags: ['retenção', 'coorte', 'churn', 'dados'],
  objetivos: [
    'Montar e ler uma tabela de coortes',
    'Diagnosticar o problema pelo formato da curva de retenção',
    'Separar churn voluntário de involuntário e atacar cada um',
    'Identificar clientes em risco antes do cancelamento',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Retenção é a métrica que decide se você tem um negócio ou uma esteira. Ela multiplica tudo: aumenta o LTV, permite pagar mais por cliente, financia o crescimento e transforma clientes em indicadores. Nenhuma outra alavanca tem esse efeito em cadeia.',
    },
    { t: 'h2', texto: 'Por que a média mente' },
    {
      t: 'p',
      texto:
        'Olhar "retenção geral" é o erro que impede empresas de perceberem que estão piorando. O motivo é simples: a média mistura clientes de épocas diferentes, e clientes antigos são naturalmente mais fiéis — eles já sobreviveram à seleção.',
    },
    {
      t: 'exemplo',
      rotulo: 'Como a média esconde a piora',
      itens: [
        'Uma empresa tem retenção média de 82% e comemora estabilidade há três meses.',
        'Ao separar por safra: clientes que entraram há 2 anos retêm 94%; os que entraram nos últimos 3 meses retêm 61%.',
        'A média está estável apenas porque a base antiga, muito fiel, pesa mais.',
        'A verdade é que a empresa está piorando rápido — e só a análise por coorte revela isso a tempo.',
      ],
    },
    { t: 'h2', texto: 'Montando a tabela de coortes' },
    {
      t: 'p',
      texto:
        'Uma coorte é um grupo de clientes que entrou no mesmo período. A tabela tem safras nas linhas e meses de vida nas colunas — e é a análise mais valiosa que você pode montar em uma planilha.',
    },
    {
      t: 'tabela',
      colunas: ['Coorte', 'Tamanho', 'M0', 'M1', 'M2', 'M3', 'M4', 'M5'],
      linhas: [
        ['Janeiro', '420', '100%', '68%', '54%', '48%', '45%', '44%'],
        ['Fevereiro', '510', '100%', '71%', '57%', '51%', '49%', '—'],
        ['Março', '480', '100%', '74%', '61%', '55%', '—', '—'],
        ['Abril', '600', '100%', '79%', '66%', '—', '—', '—'],
        ['Maio', '650', '100%', '81%', '—', '—', '—', '—'],
      ],
      nota: 'Números ilustrativos, para exercitar a leitura.',
    },
    {
      t: 'ul',
      itens: [
        '**Leia na horizontal** para ver a curva de uma safra ao longo do tempo. A de janeiro cai forte até M3 e depois estabiliza em torno de 44% — sinal de que existe um núcleo fiel.',
        '**Leia na vertical** para comparar safras no mesmo momento de vida. Em M1, a retenção subiu de 68% (janeiro) para 81% (maio): as mudanças feitas no produto estão funcionando.',
        'A leitura vertical é a que prova impacto de mudanças. A horizontal é a que revela se existe PMF.',
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A pergunta que a tabela responde',
      texto:
        '"O que fizemos nos últimos meses melhorou a retenção?" Só a comparação vertical entre safras responde isso. Qualquer outra leitura confunde efeito de mudança com efeito de composição da base.',
    },
    { t: 'h2', texto: 'Diagnóstico pelo formato da curva' },
    {
      t: 'tabela',
      colunas: ['Formato', 'Diagnóstico', 'Onde atacar'],
      linhas: [
        [
          'Queda brutal em D1–D7',
          'Problema de ativação: a pessoa nunca chegou ao valor',
          'Onboarding e aha moment',
        ],
        [
          'Cai sem estabilizar, até perto de zero',
          'Ausência de product-market fit',
          'Produto e segmentação. **Não aumente a verba de aquisição**',
        ],
        [
          'Estabiliza e cai de novo no mês 3–6',
          'O valor se esgota: falta profundidade ou novidade',
          'Novos casos de uso, expansão do produto',
        ],
        [
          'Estabiliza num patamar saudável',
          'Existe um núcleo fiel — isso é PMF',
          'Descubra quem é esse núcleo e vá buscar mais gente parecida',
        ],
        [
          'Estabiliza e depois sobe',
          'Efeito de rede ou hábito consolidado',
          'Escale com agressividade',
        ],
        [
          'Queda concentrada em um mês específico',
          'Falha de cobrança ou fim de ciclo de contrato',
          'Régua de pagamento e processo de renovação',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Cuidado com benchmark de outra categoria',
      texto:
        'Retenção varia enormemente entre categorias: um app de consumo com 10% em D30 pode estar bem, enquanto um SaaS B2B com o mesmo número está em colapso. Compare com a sua própria curva de trimestres anteriores antes de comparar com qualquer número de fora.',
    },
    { t: 'h2', texto: 'Churn voluntário x involuntário' },
    {
      t: 'p',
      texto:
        'Em negócios de assinatura, uma parcela relevante dos cancelamentos não é decisão do cliente: é cartão expirado, limite insuficiente ou falha na cobrança. É o churn mais barato de recuperar e o mais negligenciado.',
    },
    {
      t: 'checklist',
      itens: [
        'Régua de novas tentativas de cobrança em dias distintos (por exemplo D+1, D+3 e D+7)',
        'Aviso ao cliente antes do vencimento do cartão cadastrado',
        'Página simples para atualizar o meio de pagamento, sem exigir login completo',
        'Período de carência com acesso mantido antes do bloqueio',
        'Oferta de meio de pagamento alternativo (Pix, boleto) antes de cancelar',
      ],
    },
    {
      t: 'p',
      texto:
        'Cada item dessa lista é receita que já era sua e que você está devolvendo por falha operacional. É o conjunto de melhorias com melhor retorno por hora de trabalho em todo o funil.',
    },
    { t: 'h2', texto: 'Atacando o churn voluntário' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Pergunte a quem cancela — e leia',
          texto:
            'Um campo aberto obrigatório no fluxo de cancelamento é a pesquisa mais honesta que existe: a pessoa não tem mais nada a perder. Leia todas as respostas toda semana, sem exceção.',
        },
        {
          titulo: 'Identifique sinais antecedentes',
          texto:
            'Cancelamento é o fim de um processo, não um evento. Queda de uso, redução de usuários ativos na conta, chamado de suporte não resolvido e não abertura de e-mails antecedem a saída em semanas.',
        },
        {
          titulo: 'Crie a lista semanal de risco',
          texto:
            'Uma lista com as contas que cruzaram algum sinal de risco, revisada toda semana por alguém, vale mais do que qualquer campanha genérica de relacionamento.',
        },
        {
          titulo: 'Ofereça alternativa antes do cancelamento',
          texto:
            'Pausar, migrar para plano menor ou congelar preserva receita futura que o cancelamento zera. Cliente pausado volta; cliente cancelado raramente.',
        },
        {
          titulo: 'Ataque a causa, não o sintoma',
          texto:
            'Retenção comprada com desconto adia o cancelamento e piora a margem. Se o motivo é preço, o problema costuma ser valor percebido — e desconto não resolve valor percebido.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O padrão que revela venda mal qualificada',
      texto:
        'Se o churn se concentra nos primeiros 60 dias, o problema raramente é o produto: é a expectativa criada na venda ou o público que o canal está trazendo. Segmente o churn por origem de aquisição antes de mexer no produto.',
    },
    { t: 'h2', texto: 'De churn a receita' },
    {
      t: 'p',
      texto:
        'Em negócios recorrentes, churn de clientes e churn de receita são coisas diferentes — e a diferença importa muito.',
    },
    {
      t: 'formula',
      nome: 'Retenção líquida de receita',
      corpo: 'NRR = (MRR inicial + expansão − contração − churn) ÷ MRR inicial',
      nota: 'Acima de 100% significa que a mesma base cresce sozinha, sem nenhuma venda nova.',
    },
    {
      t: 'p',
      texto:
        'Uma empresa pode perder 5% dos clientes por mês e ainda crescer em receita, se os que ficam expandem. Outra pode ter churn baixo de clientes e receita encolhendo, porque perde justamente os contratos grandes. Acompanhe os dois números — e a distribuição, não só a média.',
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Ferramentas prontas',
      texto:
        'A [calculadora de MRR, NRR e GRR](/kpis/calculadoras) faz essas contas com os seus números, e o [modelo de coortes](/material/planilha-coortes) traz a planilha pronta para montar a tabela.',
    },
  ],
  resumoFinal: [
    'Retenção média mistura safras e esconde piora: analise sempre por coorte.',
    'Leitura vertical (mesmo mês de vida entre safras) é a que prova se suas mudanças funcionaram.',
    'O formato da curva dá o diagnóstico: queda inicial é ativação; curva que vai a zero é falta de PMF.',
    'Churn involuntário é o mais barato de recuperar — régua de cobrança é receita que já era sua.',
    'Churn concentrado nos primeiros 60 dias indica venda mal qualificada, não problema de produto.',
  ],
  aplicarHoje: [
    'Monte a tabela de coortes dos últimos 6 meses e compare M1 entre as safras.',
    'Descubra qual percentual dos seus cancelamentos é por falha de pagamento e implante a régua de novas tentativas.',
    'Coloque um campo aberto obrigatório no fluxo de cancelamento e agende 15 minutos semanais para ler as respostas.',
  ],
  relacionados: {
    casos: ['duolingo-streaks', 'amazon-recomendacao', 'clubhouse-escassez'],
    temas: ['saas-b2b', 'email-ciclo-de-vida'],
  },
}
