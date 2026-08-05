export default {
  id: 'infoproduto',
  ordem: 5,
  titulo: 'Growth para infoproduto e creators',
  categoria: 'Por modelo de negócio',
  resumo:
    'Audiência como ativo, lançamento como evento e o problema real: conclusão, não venda.',
  duracao: 12,
  modelos: ['infoproduto'],
  tags: ['infoproduto', 'creator', 'audiência', 'lançamento'],
  blocos: [
    {
      t: 'p',
      texto:
        'Infoproduto tem uma economia peculiar: custo marginal quase zero, margem altíssima e um problema que quase ninguém mede — a maioria dos alunos nunca conclui. E aluno que não conclui não recompra, não indica e pede reembolso.',
    },
    { t: 'h2', texto: 'O ativo é a audiência, não o produto' },
    {
      t: 'p',
      texto:
        'Um curso pode ser copiado; uma audiência que confia em você, não. Por isso a métrica de saúde de longo prazo não é faturamento do lançamento — é o tamanho e o engajamento da base própria (lista de e-mail, comunidade, canal direto).',
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Rede social é canal alugado',
      texto:
        'Seguidores pertencem à plataforma. Mudança de algoritmo, suspensão de conta ou queda de alcance podem zerar sua distribuição da noite para o dia. Converta audiência de plataforma em lista própria continuamente — é a única parte que é sua.',
    },
    { t: 'h2', texto: 'O funil de lançamento' },
    {
      t: 'tabela',
      colunas: ['Etapa', 'Métrica', 'Onde costuma vazar'],
      linhas: [
        ['Conteúdo → lista', 'Custo por lead', 'Isca genérica, sem promessa específica'],
        ['Lista → evento/aula', 'Taxa de comparecimento', 'Falta de lembrete e de motivo para estar ao vivo'],
        ['Evento → página de venda', 'Taxa de clique', 'Oferta apresentada tarde ou sem clareza'],
        ['Página → compra', 'Conversão de venda', 'Preço sem justificativa de valor, objeções não tratadas'],
        ['Compra → conclusão', 'Taxa de conclusão', 'A etapa mais ignorada e a que decide a recompra'],
      ],
    },
    {
      t: 'p',
      texto:
        'A maioria dos produtores otimiza as quatro primeiras linhas e ignora a quinta. É exatamente o contrário do que sustenta o negócio: conclusão gera resultado, resultado gera depoimento, depoimento gera a venda seguinte com custo zero.',
    },
    { t: 'h2', texto: 'Conclusão é problema de growth' },
    {
      t: 'checklist',
      itens: [
        'Primeiro módulo curto e com resultado prático já na primeira aula',
        'Régua de e-mail acompanhando o progresso, não apenas divulgando',
        'Marco visível de progresso e reconhecimento de conclusão',
        'Encontro ao vivo com data marcada — compromisso social sustenta a rotina',
        'Comunidade onde alunos se ajudam, reduzindo o abandono por travamento',
        'Contato ativo com quem parou no módulo 1 — é onde está a maior evasão',
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A métrica-guia deste modelo',
      texto:
        'Alunos que **concluíram um módulo na semana**. Ela representa valor real entregue, antecede a recompra e todo mundo no time consegue influenciá-la — diferente de faturamento, que é resultado atrasado.',
    },
    { t: 'h2', texto: 'Perpétuo x lançamento' },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Lançamento',
        itens: [
          'Concentra atenção e cria urgência legítima',
          'Faturamento previsível em datas conhecidas',
          'Bom para produto novo e para validar oferta',
        ],
      },
      ruim: {
        titulo: 'Custos do lançamento',
        itens: [
          'Receita concentrada gera meses de vale',
          'Desgasta a base com campanhas intensas',
          'Toda a operação para para lançar',
          'Depende de picos de mídia cada vez mais caros',
        ],
      },
    },
    {
      t: 'p',
      texto:
        'O modelo mais estável combina os dois: um produto de entrada perpétuo, que roda o ano inteiro e financia a aquisição, e lançamentos pontuais para produtos maiores. Assim a receita não depende de um único evento por semestre.',
    },
    { t: 'h2', texto: 'Reembolso: o indicador de honestidade da oferta' },
    {
      t: 'p',
      texto:
        'Taxa de reembolso alta quase nunca é problema de produto: é desalinhamento entre o que foi prometido na venda e o que foi entregue. Se a comunicação de vendas exagera, o reembolso corrige a conta — com juros de reputação.',
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O custo invisível da promessa exagerada',
      texto:
        'Além do reembolso, promessa exagerada gera aluno que não conclui, não indica e fala mal publicamente. O ganho do lançamento aparece no mês; o dano à marca aparece nos três lançamentos seguintes, quando a conversão cai e ninguém entende por quê.',
    },
  ],
  aplicarHoje: [
    'Meça sua taxa de conclusão do primeiro módulo — costuma ser o maior vazamento e ninguém olha.',
    'Verifique qual percentual da sua audiência está em canal próprio (lista, comunidade) e não em rede social.',
    'Compare a taxa de reembolso com a promessa feita na página de vendas: elas conversam?',
  ],
  relacionados: {
    aulas: ['ativacao-e-aha-moment', 'referral-e-loops-virais', 'monetizacao-e-pricing'],
    casos: ['hotmart-afiliados', 'rd-station-educacao', 'glossier-comunidade'],
  },
}
