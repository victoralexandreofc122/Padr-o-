export default {
  id: 'mentalidade-experimentacao',
  etapa: 'fundamentos',
  titulo: 'Mentalidade de experimentação',
  resumo:
    'Como transformar opinião em hipótese testável, por que a maioria dos testes falha e o que fazer com isso.',
  duracao: 13,
  tags: ['fundamentos', 'experimentação', 'mentalidade', 'processo'],
  objetivos: [
    'Aplicar o método científico ao crescimento de um negócio',
    'Entender por que 70% a 90% dos testes não vencem — e por que isso é normal',
    'Trocar discussões de opinião por experimentos baratos',
    'Reconhecer os vieses que sabotam a leitura de resultados',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'A maior mudança que growth traz para uma empresa não é técnica, é cultural: parar de decidir por quem fala mais alto e passar a decidir por evidência. Isso soa óbvio e é raríssimo na prática.',
    },
    {
      t: 'citacao',
      texto:
        'Se você tem que adivinhar, faça o teste. Se você não tem que adivinhar, ainda assim faça o teste — porque você provavelmente está errado.',
      autor: 'Princípio operacional de times de experimentação',
    },
    { t: 'h2', texto: 'De opinião a hipótese' },
    {
      t: 'p',
      texto:
        'Toda reunião de marketing produz frases como "acho que o site está confuso" ou "nosso preço está caro". Nenhuma delas é acionável. Uma hipótese é. A diferença está em quatro elementos obrigatórios: **evidência, mudança, efeito esperado e critério de sucesso**.',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Hipótese',
        itens: [
          '"Porque **62% dos visitantes abandonam no formulário de 9 campos** (evidência), acreditamos que **reduzir para 3 campos** (mudança) vai **aumentar a conversão de visitante em lead** (efeito). Saberemos que funcionou se a conversão sair de **2,1% para 2,8% em 3 semanas** (critério)."',
        ],
      },
      ruim: {
        titulo: 'Opinião',
        itens: [
          '"Nosso formulário está muito grande, vamos diminuir."',
          '"O site precisa de um redesign."',
          '"Acho que deveríamos testar TikTok."',
          '"O concorrente faz assim, vamos fazer também."',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'O teste do "e se der errado?"',
      texto:
        'Uma boa hipótese é falsificável: existe um resultado possível que prova que você estava errado. Se nenhum resultado te faria mudar de ideia, você não tem uma hipótese — tem uma crença.',
    },
    { t: 'h2', texto: 'A taxa de acerto é baixa. E está tudo bem.' },
    {
      t: 'p',
      texto:
        'Empresas com programas maduros de experimentação relatam consistentemente que a maioria dos testes não produz ganho: as faixas mais citadas publicamente por times de produto e CRO ficam entre 10% e 30% de testes vencedores. Ou seja, **entre 7 e 9 de cada 10 testes não vencem**.',
    },
    {
      t: 'p',
      texto:
        'Isso tem três implicações que mudam completamente como você planeja o trabalho:',
    },
    {
      t: 'ol',
      itens: [
        '**Volume importa mais que genialidade.** Se sua taxa de acerto é ~20%, rodar 40 testes por ano dá ~8 ganhos; rodar 8 testes dá ~1,6. A diferença entre times não é a qualidade das ideias, é quantos ciclos completam.',
        '**Teste barato vence teste caro.** Se a maioria vai falhar, o custo de falhar precisa ser baixo. Prefira a versão de 3 dias à versão de 3 meses, mesmo que seja menos elegante.',
        '**Aprendizado é o produto.** Um teste perdedor que explica *por que* perdeu vale mais do que um vencedor que ninguém entende. O vencedor inexplicável não se repete.',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Cuidado com a métrica de vaidade do próprio processo',
      texto:
        'Times que são cobrados por "número de testes vencedores" começam a rodar só testes óbvios e seguros, e param de atacar as perguntas grandes. Cobre **número de testes concluídos com aprendizado documentado** — não a taxa de vitória.',
    },
    { t: 'h2', texto: 'O ciclo completo' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Observar',
          texto:
            'Olhar dados quantitativos (onde as pessoas somem) e qualitativos (por que somem). Sem essa etapa, as hipóteses viram chute com formatação bonita.',
        },
        {
          titulo: 'Hipotetizar',
          texto:
            'Escrever a hipótese completa, com evidência, mudança, efeito e critério de sucesso mensurável e com prazo.',
        },
        {
          titulo: 'Priorizar',
          texto:
            'Comparar com as outras hipóteses do backlog usando um método explícito (ICE, RICE ou PXL). Priorização por intuição é onde o viés entra pela porta da frente.',
        },
        {
          titulo: 'Testar',
          texto:
            'Rodar o experimento com amostra suficiente, por tempo suficiente, mudando uma coisa por vez sempre que possível.',
        },
        {
          titulo: 'Analisar',
          texto:
            'Ler o resultado contra o critério definido ANTES do teste. Se você redefine o sucesso depois de ver o número, o teste não serviu para nada.',
        },
        {
          titulo: 'Decidir e documentar',
          texto:
            'Escalar, iterar ou matar — e registrar o aprendizado em um lugar que a próxima pessoa vai encontrar. Essa é a etapa mais pulada e a mais valiosa no longo prazo.',
        },
      ],
    },
    { t: 'h2', texto: 'Os vieses que estragam o resultado' },
    {
      t: 'p',
      texto:
        'Não basta rodar o teste; é preciso proteger a leitura dele de você mesmo. Os quatro mais comuns:',
    },
    {
      t: 'tabela',
      colunas: ['Viés', 'Como aparece no dia a dia', 'Como se proteger'],
      linhas: [
        [
          'Confirmação',
          'Você corta o resultado até achar um segmento em que sua ideia venceu',
          'Definir a métrica principal e os segmentos ANTES de rodar',
        ],
        [
          'Sobrevivência',
          'Copiar o que empresa famosa fez, ignorando as mil que fizeram igual e quebraram',
          'Perguntar "o que era verdade nessa empresa que não é verdade aqui?"',
        ],
        [
          'Parada antecipada',
          'Encerrar o teste no dia em que ele está ganhando',
          'Definir duração e tamanho de amostra antes, e respeitar',
        ],
        [
          'Novidade',
          'Usuários reagem à mudança em si, e o efeito some em 2 semanas',
          'Rodar por pelo menos 2 ciclos semanais completos',
        ],
      ],
    },
    { t: 'h2', texto: 'Onde experimentar quando o volume é baixo' },
    {
      t: 'p',
      texto:
        'A objeção mais legítima ao teste A/B: "meu site tem 800 visitas por mês, nunca vou atingir significância". Verdade — e a resposta não é desistir de experimentar, é mudar o tipo de experimento.',
    },
    {
      t: 'ul',
      itens: [
        '**Teste mudanças grandes, não botões.** Com pouco volume, só efeitos grandes são detectáveis. Troque a proposta de valor inteira, não a cor do botão.',
        '**Use métricas mais frequentes.** Em vez de medir "compra" (rara), meça "clique no botão de orçamento" (comum) como sinal antecedente.',
        '**Teste sequencial (antes e depois).** Menos rigoroso, mas útil: compare 4 semanas antes com 4 semanas depois, ciente da sazonalidade.',
        '**Vá para o qualitativo.** Cinco entrevistas bem feitas com clientes que não compraram revelam mais do que um A/B sem amostra.',
        '**Teste no canal de saída.** E-mail, WhatsApp e vendas permitem testar mensagem com poucos contatos e resposta rápida.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Regra prática',
      texto:
        'Menos de ~1.000 conversões por mês no evento que você quer melhorar? Priorize pesquisa qualitativa e mudanças grandes. Acima disso, o A/B clássico começa a compensar. A [calculadora de amostra](/hipoteses) mostra o número exato para o seu caso.',
    },
    { t: 'h2', texto: 'Como isso muda a conversa interna' },
    {
      t: 'p',
      texto:
        'O ganho cultural mais concreto: discussões que travavam por semanas passam a ter data de resolução. "Acho que o preço está caro" deixa de ser uma disputa de autoridade e vira "vamos testar três faixas de preço em uma landing por duas semanas e voltamos com número".',
    },
    {
      t: 'p',
      texto:
        'Isso também reduz o custo político de errar. Quando a organização entende que 8 em 10 testes não vencem, propor uma ideia ousada deixa de ser arriscado para a carreira de quem propõe — e é exatamente aí que aparecem os ganhos grandes.',
    },
  ],
  resumoFinal: [
    'Hipótese = evidência + mudança + efeito esperado + critério de sucesso mensurável.',
    'A maioria dos testes não vence; o que diferencia os times é quantos ciclos completam, não quantas ideias têm.',
    'Defina métrica, duração e amostra antes de rodar — mudar o critério depois anula o teste.',
    'Com pouco volume, troque o A/B por mudanças grandes, sinais antecedentes e pesquisa qualitativa.',
    'O ativo de longo prazo é o aprendizado documentado, não o teste isolado.',
  ],
  aplicarHoje: [
    'Pegue a última decisão de marketing tomada por opinião e reescreva como hipótese completa, com critério de sucesso.',
    'Escolha uma discussão travada há semanas e proponha o experimento mais barato que a resolveria em 14 dias.',
    'Crie o documento (planilha ou página) onde os aprendizados vão morar. Um só, e que todo mundo saiba onde fica.',
  ],
  relacionados: {
    casos: ['booking-experimentacao', 'netflix-thumbnails'],
    temas: ['cro-landing-pages'],
  },
}
