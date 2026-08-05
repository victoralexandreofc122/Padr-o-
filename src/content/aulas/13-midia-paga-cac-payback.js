export default {
  id: 'midia-paga-cac-payback',
  etapa: 'aquisicao',
  titulo: 'Mídia paga: CAC, LTV e payback',
  resumo:
    'A matemática que decide quanto você pode pagar por cliente — e por que campanhas com ROAS positivo dão prejuízo.',
  duracao: 16,
  tags: ['aquisição', 'mídia paga', 'cac', 'ltv', 'unit economics'],
  objetivos: [
    'Calcular CAC corretamente, incluindo tudo que precisa entrar na conta',
    'Calcular LTV sobre margem bruta e definir o teto de CAC',
    'Entender payback e por que ele decide o ritmo de crescimento',
    'Escalar mídia sem destruir a economia da operação',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Mídia paga é o único canal que entrega volume imediato — e o único que cobra a conta imediatamente. Ele funciona bem quando a matemática está resolvida antes, e destrói caixa rapidamente quando não está. Esta aula é sobre a matemática.',
    },
    { t: 'h2', texto: 'CAC: o que entra na conta' },
    {
      t: 'formula',
      nome: 'Custo de Aquisição de Cliente',
      corpo: 'CAC = (Investimento em marketing + vendas) ÷ Novos clientes',
      nota: 'Clientes pagantes novos, não leads, não cadastros.',
    },
    {
      t: 'p',
      texto:
        'A parte que quase todo mundo erra é o numerador. O CAC honesto inclui:',
    },
    {
      t: 'ul',
      itens: [
        '**Mídia** — o valor pago às plataformas.',
        '**Salários** de quem trabalha em marketing e vendas, proporcionalmente.',
        '**Comissões** pagas por venda.',
        '**Agências e freelancers.**',
        '**Ferramentas** de automação, CRM, criativos.',
        '**Descontos e cupons** usados para fechar a venda — são custo de aquisição, não desconto comercial.',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'CAC "blended" esconde o problema',
      texto:
        'Dividir todo o investimento por todos os clientes — incluindo os que vieram de graça pelo orgânico — produz um número bonito e inútil. Calcule também o **CAC pago**: investimento em mídia dividido apenas pelos clientes vindos de mídia. É esse que determina se você pode escalar.',
    },
    { t: 'h2', texto: 'LTV: use margem, nunca receita' },
    {
      t: 'p',
      texto:
        'Este é o erro mais caro em growth, e ele é silencioso: calcular LTV sobre a receita faz você acreditar que pode pagar duas ou três vezes mais por cliente do que realmente pode.',
    },
    {
      t: 'formula',
      nome: 'LTV para receita recorrente',
      corpo: 'LTV = Receita mensal × Margem bruta × (1 ÷ churn mensal)',
      nota: 'O termo (1 ÷ churn) é o tempo de vida em meses. Com 4% de churn: 25 meses.',
    },
    {
      t: 'exemplo',
      rotulo: 'A diferença que muda a decisão',
      itens: [
        'Assinatura de R$ 200/mês, margem bruta de 70%, churn mensal de 5%.',
        '**LTV sobre receita (errado):** 200 × 20 meses = R$ 4.000. Teto de CAC pareceria R$ 1.333.',
        '**LTV sobre margem (correto):** 200 × 0,70 × 20 = R$ 2.800. Teto de CAC real: R$ 933.',
        'A diferença de R$ 400 por cliente, multiplicada por 500 clientes ao ano, são R$ 200 mil de prejuízo que ninguém vê até o caixa apertar.',
      ],
    },
    {
      t: 'formula',
      nome: 'LTV transacional (e-commerce, serviço)',
      corpo: 'LTV = Ticket médio × Margem × Compras por ano × Anos de vida',
      nota: 'Se você não sabe os anos de vida, use um horizonte conservador de 1 a 2 anos.',
    },
    { t: 'h2', texto: 'A razão LTV/CAC e seu limite' },
    {
      t: 'p',
      texto:
        'A referência mais citada em SaaS é **3:1** — cada real investido em aquisição devolve três em margem ao longo da vida do cliente. Ela cobre o custo de operação e sobra para lucro e reinvestimento.',
    },
    {
      t: 'tabela',
      colunas: ['LTV/CAC', 'Leitura', 'O que fazer'],
      linhas: [
        ['Abaixo de 1', 'Você perde dinheiro em cada cliente', 'Pare de escalar. Corrija margem, churn ou CAC'],
        ['1 a 2', 'Cobre o CAC, não cobre a operação', 'Melhorar retenção antes de investir mais'],
        ['3 a 5', 'Saudável', 'Escale com acompanhamento semanal'],
        ['Acima de 5', 'Provável subinvestimento', 'Você pode estar deixando crescimento na mesa'],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'Razão alta não é troféu',
      texto:
        'LTV/CAC de 10 costuma significar que você está com medo de investir, não que é eficiente. Se a economia é tão boa, existe crescimento disponível que você não está capturando — e um concorrente vai capturar.',
    },
    { t: 'h2', texto: 'Payback: o que decide o ritmo' },
    {
      t: 'p',
      texto:
        'LTV/CAC diz se o negócio é viável. **Payback** diz com que velocidade você pode crescer, porque ele mede quando o dinheiro volta para o caixa.',
    },
    {
      t: 'formula',
      nome: 'Payback do CAC',
      corpo: 'Payback (meses) = CAC ÷ (Receita mensal × Margem bruta)',
      nota: 'Referência usual em SaaS: até 12 meses é saudável; acima de 18 pressiona muito o caixa.',
    },
    {
      t: 'exemplo',
      rotulo: 'Por que payback limita crescimento',
      texto:
        'Duas empresas com LTV/CAC idêntico de 3:1. A primeira recupera o CAC em 3 meses; a segunda, em 15. A primeira pode reinvestir o mesmo dinheiro quatro vezes ao ano e cresce muito mais rápido com o mesmo capital. A segunda precisa financiar 15 meses de operação para cada lote de clientes — e cresce no limite do seu caixa, não do seu mercado.',
    },
    { t: 'h2', texto: 'ROAS e a armadilha da margem' },
    {
      t: 'p',
      texto:
        'ROAS mede receita sobre investimento em mídia. Ele ignora completamente a margem — e é por isso que campanhas "positivas" dão prejuízo.',
    },
    {
      t: 'formula',
      nome: 'ROAS de equilíbrio',
      corpo: 'ROAS mínimo = 1 ÷ Margem de contribuição',
      nota: 'Com 25% de margem, o equilíbrio está em 4x. Um ROAS de 3 é prejuízo.',
    },
    {
      t: 'tabela',
      colunas: ['Margem de contribuição', 'ROAS de equilíbrio', 'ROAS saudável'],
      linhas: [
        ['20%', '5,0x', 'acima de 7x'],
        ['30%', '3,3x', 'acima de 5x'],
        ['40%', '2,5x', 'acima de 3,5x'],
        ['50%', '2,0x', 'acima de 3x'],
        ['70%', '1,4x', 'acima de 2x'],
      ],
      nota:
        'Margem de contribuição = receita menos produto, frete, taxa de pagamento, embalagem e impostos.',
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'A conta que falta na maioria dos painéis',
      texto:
        'O painel da plataforma de anúncios mostra receita bruta. Ele não sabe do seu frete, da sua taxa de pagamento nem do seu custo de produto. Um "ROAS 3" celebrado em reunião pode ser prejuízo de 25% em cada venda.',
    },
    { t: 'h2', texto: 'Escalando sem quebrar' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Aumente devagar',
          texto:
            'De 20% a 30% de aumento de orçamento por semana. Saltos grandes reiniciam o aprendizado dos algoritmos e distorcem completamente a leitura do resultado.',
        },
        {
          titulo: 'Acompanhe o CAC marginal',
          texto:
            'O que importa não é o CAC médio histórico: é quanto custou o último lote de clientes. A média esconde a deterioração até ser tarde.',
        },
        {
          titulo: 'Espere o CAC subir',
          texto:
            'É esperado e é normal: o público mais barato e mais propenso acaba primeiro. Defina de antemão até que CAC ainda vale a pena continuar.',
        },
        {
          titulo: 'Renove criativos antes de saturar',
          texto:
            'A queda de desempenho por fadiga de criativo é confundida com saturação de canal. Tenha sempre a próxima leva de peças pronta.',
        },
        {
          titulo: 'Segmente a análise por coorte',
          texto:
            'Clientes adquiridos com orçamento alto costumam reter menos que os do começo. Compare a retenção por safra de aquisição antes de concluir que a escala funcionou.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Faça as contas agora',
      texto:
        'As [calculadoras de KPI](/kpis/calculadoras) fazem essa matemática com os seus números: CAC, LTV, LTV/CAC, payback, unit economics por pedido e ROAS de equilíbrio.',
    },
  ],
  resumoFinal: [
    'CAC inclui mídia, salários, comissões, ferramentas e cupons — e deve ser calculado também só para o pago.',
    'LTV sobre margem bruta, nunca sobre receita: o erro infla o teto de CAC em dezenas de por cento.',
    'LTV/CAC de 3:1 é a referência; acima de 5 costuma indicar subinvestimento, não eficiência.',
    'Payback decide a velocidade de crescimento porque determina quando o dinheiro volta ao caixa.',
    'ROAS ignora margem: com 25% de margem, o equilíbrio está em 4x, não em 1x.',
  ],
  aplicarHoje: [
    'Calcule seu CAC pago separado do blended e compare os dois números.',
    'Refaça o LTV usando margem bruta e veja quanto o seu teto de CAC muda.',
    'Calcule o ROAS de equilíbrio do seu negócio e compare com o ROAS que você celebra hoje.',
  ],
  relacionados: {
    casos: ['ifood-dois-lados', 'dollar-shave-club-video'],
    temas: ['ecommerce', 'pricing'],
  },
}
