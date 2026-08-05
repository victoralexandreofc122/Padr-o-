export default {
  id: 'monetizacao-e-pricing',
  etapa: 'retencao',
  titulo: 'Monetização: pricing, empacotamento e expansão',
  resumo:
    'A alavanca de resultado mais rápida do funil — e a menos testada em praticamente toda empresa.',
  duracao: 16,
  tags: ['receita', 'pricing', 'monetização', 'planos'],
  objetivos: [
    'Entender por que preço tem o maior impacto por unidade de esforço',
    'Escolher o eixo de cobrança que acompanha o valor entregue',
    'Estruturar planos que conduzem à escolha certa',
    'Construir o caminho de expansão dentro da base',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Preço é a única variável do negócio que vai **inteira** para a última linha. Aumentar o preço em 10% aumenta o lucro em 10% do faturamento; aumentar o volume em 10% aumenta o lucro apenas na proporção da margem. Mesmo assim, a maioria das empresas nunca testou preço — e definiu o atual olhando o concorrente.',
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A hierarquia de impacto',
      texto:
        'Entre as alavancas clássicas — preço, volume, custo variável e custo fixo — **preço costuma ter o maior impacto por unidade de esforço**. E é a única que produz efeito no mês seguinte à mudança.',
    },
    { t: 'h2', texto: 'O eixo de cobrança' },
    {
      t: 'p',
      texto:
        'Antes de decidir *quanto* cobrar, decida *por que* cobrar. O eixo (também chamado de métrica de valor) é o que faz a conta subir. Um bom eixo cresce junto com o valor que o cliente recebe.',
    },
    {
      t: 'tabela',
      colunas: ['Eixo', 'Cobra por', 'Bom quando', 'Risco'],
      linhas: [
        [
          'Assento',
          'Número de usuários',
          'Valor cresce com o time',
          'Cliente compartilha login para economizar',
        ],
        [
          'Uso / volume',
          'Transações, envios, requisições',
          'Valor é proporcional ao consumo',
          'Receita imprevisível e conta que assusta',
        ],
        [
          'Funcionalidade',
          'O que está liberado em cada plano',
          'Públicos com necessidades bem distintas',
          'Cliente fica no plano baixo para sempre',
        ],
        [
          'Resultado',
          'Percentual do valor gerado',
          'O resultado é claramente atribuível a você',
          'Difícil de medir e de auditar',
        ],
        [
          'Faixa de porte',
          'Tamanho da empresa ou faturamento',
          'Grandes extraem muito mais valor',
          'Precisa verificar a informação declarada',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'O teste do bom eixo',
      texto:
        'Um bom eixo faz o cliente pagar mais **quando ele está tendo mais sucesso**, não quando está sofrendo. Cobrar por armazenamento de backup pune quem cresce; cobrar por transação processada acompanha quem prospera. O segundo gera muito menos atrito na renovação.',
    },
    { t: 'h2', texto: 'Estruturando os planos' },
    {
      t: 'p',
      texto:
        'Três planos costuma ser o número que funciona: menos limita a segmentação, mais paralisa a decisão. O que importa não é a quantidade, e sim como eles conduzem a escolha.',
    },
    {
      t: 'ol',
      itens: [
        '**Plano de entrada.** Precisa ser genuinamente útil, não uma versão frustrante. Frustração no plano barato não gera upgrade: gera abandono e má reputação.',
        '**Plano principal.** É onde você quer a maioria. Deve ser o mais destacado e resolver o caso de uso mais comum por completo.',
        '**Plano superior (âncora).** Existe também para tornar o do meio razoável em comparação. Sem uma opção mais cara, o plano principal parece o caro.',
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'O efeito da âncora',
      itens: [
        'Com dois planos, de R$ 49 e R$ 99, o de R$ 99 parece a opção cara.',
        'Adicionando um de R$ 249, o de R$ 99 passa a parecer o equilibrado — e a distribuição de escolhas se desloca para ele.',
        'O plano de R$ 249 pode vender pouco e ainda assim se pagar, apenas por deslocar a percepção. Esse é um efeito bem documentado em pesquisa de comportamento do consumidor.',
      ],
    },
    { t: 'h3', texto: 'Onde colocar o limite do plano gratuito' },
    {
      t: 'p',
      texto:
        'Em freemium, a decisão mais importante não é o preço: é **onde o limite dói**. Ele precisa apertar exatamente depois de a pessoa já ter percebido o valor — nunca antes.',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Limite bem colocado',
        itens: [
          'Chega quando a pessoa já usa o produto com regularidade',
          'Está ligado ao sucesso dela (mais projetos, mais clientes, mais volume)',
          'É previsível e comunicado com antecedência',
          'O upgrade resolve o problema imediatamente',
        ],
      },
      ruim: {
        titulo: 'Limite mal colocado',
        itens: [
          'Bloqueia antes da primeira experiência de valor',
          'Aparece de surpresa, no meio de uma tarefa',
          'Limita algo que não tem relação com o valor recebido',
          'Torna a versão gratuita inútil — ninguém chega ao hábito',
        ],
      },
    },
    { t: 'h2', texto: 'Como testar preço sem quebrar a confiança' },
    {
      t: 'p',
      texto:
        'Testar preço assusta porque parece arriscado e irreversível. Existem formas de reduzir o risco:',
    },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Teste em novos clientes apenas',
          texto:
            'Nunca altere o preço de quem já é cliente durante um teste. Mudança de preço na base existente é decisão estratégica, comunicada com antecedência — não experimento.',
        },
        {
          titulo: 'Use uma landing page separada',
          texto:
            'Direcione parte do tráfego novo para uma página com a nova faixa. Compare conversão, ticket médio e receita por visitante — não apenas a taxa de conversão, que naturalmente cai com preço maior.',
        },
        {
          titulo: 'Meça receita por visitante, não conversão',
          texto:
            'Um preço 30% maior que converte 15% menos gera mais receita. Olhar só a conversão leva à conclusão errada em quase todo teste de preço.',
        },
        {
          titulo: 'Acompanhe até a retenção',
          texto:
            'Preço mais alto pode atrair um cliente mais comprometido e reter melhor, ou atrair expectativa maior e reter pior. Só o acompanhamento por coorte responde.',
        },
        {
          titulo: 'Honre o preço de quem entrou',
          texto:
            'Quem se cadastrou vendo um preço mantém aquele preço. Isso não é só ética comercial: quebrar essa expectativa gera cancelamento e reclamação pública que custam mais que o ganho.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'A pesquisa de preço que não funciona',
      texto:
        'Perguntar "quanto você pagaria?" produz números fantasiosos. O que funciona é observar comportamento: quanto a pessoa já gasta hoje resolvendo o problema, o que ela paga por soluções adjacentes e como reage a uma faixa concreta apresentada em uma página real.',
    },
    { t: 'h2', texto: 'Expansão: crescer sem vender de novo' },
    {
      t: 'p',
      texto:
        'Vender mais para quem já é cliente é sempre mais barato do que conquistar um novo — não há CAC, não há ciclo de venda, não há construção de confiança. Em negócios recorrentes, é o que separa crescimento eficiente de esteira.',
    },
    {
      t: 'ul',
      itens: [
        '**Expansão por uso:** o cliente cresce e naturalmente consome mais. É a melhor forma, porque não exige nenhuma ação comercial.',
        '**Upgrade de plano:** funcionalidades avançadas que a pessoa passa a precisar com a maturidade.',
        '**Módulos adicionais:** produtos complementares vendidos separadamente.',
        '**Mais usuários:** o produto se espalha para outras áreas da mesma empresa.',
        '**Serviços:** implementação, treinamento, suporte prioritário.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'A pergunta que orienta o roadmap',
      texto:
        'O que faria um cliente atual pagar mais no ano que vem **sem que a gente precise vender nada**? Se a resposta for "nada", sua receita depende inteiramente de aquisição — e isso limita o crescimento ao seu orçamento de marketing.',
    },
    { t: 'h2', texto: 'Erros que custam caro' },
    {
      t: 'tabela',
      colunas: ['Erro', 'Consequência'],
      linhas: [
        ['Definir preço olhando só o concorrente', 'Sua estrutura de custo e seu valor são diferentes'],
        ['Desconto recorrente para fechar venda', 'Vira preço real e desvaloriza a tabela'],
        ['Plano gratuito que resolve tudo', 'Ninguém tem motivo para pagar'],
        ['Nunca revisar preço', 'A inflação corrói a margem em silêncio'],
        ['Cobrar por algo que o cliente não controla', 'Conta imprevisível gera cancelamento'],
        ['Mudar preço da base sem aviso', 'Cancelamento em massa e dano de reputação'],
      ],
    },
  ],
  resumoFinal: [
    'Preço vai inteiro para a última linha: é a alavanca de maior impacto por unidade de esforço.',
    'Escolha um eixo de cobrança que cresça junto com o sucesso do cliente, não com o sofrimento dele.',
    'Três planos, com o superior servindo de âncora para tornar o principal a escolha natural.',
    'Teste preço só em clientes novos, medindo receita por visitante — não conversão isolada.',
    'Expansão dentro da base é o crescimento mais barato que existe: não tem CAC nem ciclo de venda.',
  ],
  aplicarHoje: [
    'Escreva qual é o seu eixo de cobrança hoje e se ele acompanha o valor que o cliente recebe.',
    'Verifique se você tem um plano âncora acima do principal; se não tiver, desenhe um.',
    'Responda por escrito: o que faria um cliente atual pagar mais no ano que vem sem venda ativa?',
  ],
  relacionados: {
    casos: ['amazon-recomendacao', 'wise-transparencia', 'calendly-viralidade-embutida'],
    temas: ['pricing', 'saas-b2b'],
  },
}
