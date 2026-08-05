export default {
  id: 'funil-aarrr-e-flywheel',
  etapa: 'fundamentos',
  titulo: 'Funil AARRR e o modelo de flywheel',
  resumo:
    'As cinco etapas que estruturam qualquer negócio, como adaptá-las ao seu caso e quando o funil deixa de ser a melhor metáfora.',
  duracao: 14,
  tags: ['fundamentos', 'funil', 'aarrr', 'loops'],
  objetivos: [
    'Mapear as cinco etapas do funil AARRR no seu próprio negócio',
    'Definir com precisão o que conta como ativação, retenção e receita no seu caso',
    'Entender por que a ordem de ataque das etapas não é a ordem do funil',
    'Saber quando trocar a lógica de funil pela de flywheel (loop)',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'O funil AARRR — proposto por Dave McClure e conhecido como "métricas pirata" — é o mapa mais útil já criado para organizar o crescimento de um negócio. Ele divide a relação com o cliente em cinco etapas, cada uma com sua própria métrica e suas próprias alavancas.',
    },
    {
      t: 'tabela',
      colunas: ['Etapa', 'Pergunta que responde', 'Métrica típica'],
      linhas: [
        [
          '**A**quisição',
          'Como as pessoas descobrem que você existe?',
          'Visitantes, leads, custo por lead',
        ],
        [
          '**A**tivação',
          'Elas têm uma primeira experiência boa o suficiente?',
          '% que chega ao "aha moment"',
        ],
        [
          '**R**etenção',
          'Elas voltam?',
          'Retenção em D7/D30, churn mensal',
        ],
        [
          '**R**eceita',
          'Elas pagam, e quanto?',
          'Ticket médio, LTV, taxa de conversão em pagante',
        ],
        [
          'Ind**i**cação (Referral)',
          'Elas trazem outras pessoas?',
          '% que indica, fator K, NPS',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'info',
      titulo: 'Por que "pirata"',
      texto:
        'AARRR — a sigla das cinco etapas soa como o grunhido de um pirata. É uma piada boba que ajudou o modelo a ser lembrado por uma geração inteira de fundadores.',
    },
    { t: 'h2', texto: 'O erro de tratar o funil como sequência de trabalho' },
    {
      t: 'p',
      texto:
        'A ordem A-A-R-R-R descreve a jornada do cliente, não a ordem em que você deve trabalhar. A maioria das empresas ataca as etapas na ordem literal — investe em aquisição primeiro — e é exatamente por isso que a maioria queima dinheiro.',
    },
    {
      t: 'p',
      texto:
        'A ordem correta de trabalho, para quase todo negócio, começa no meio:',
    },
    {
      t: 'ol',
      itens: [
        '**Retenção primeiro.** Se as pessoas não voltam, nada mais importa. Todo real investido em aquisição escapa por um balde furado.',
        '**Ativação em seguida.** Muita gente "não retém" simplesmente porque nunca chegou a experimentar o valor do produto. Ativação é o conserto mais barato disponível na maioria dos negócios.',
        '**Receita depois.** Com gente ativa e retida, ajustar preço e empacotamento produz resultado imediato e sem custo de mídia.',
        '**Aquisição em quarto lugar.** Agora sim: com funil vedado e LTV conhecido, você sabe quanto pode pagar por cliente e qual canal se paga.',
        '**Indicação por último.** Loops de indicação só funcionam quando existe gente satisfeita o suficiente para indicar. Antes disso, é campanha de convite sem lastro.',
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O sintoma clássico',
      texto:
        '"Investimos mais em anúncios, o CAC subiu e o faturamento ficou igual." Isso quase nunca é problema de mídia. É funil furado depois do clique.',
    },
    { t: 'h2', texto: 'Definindo cada etapa no SEU negócio' },
    {
      t: 'p',
      texto:
        'O modelo é genérico; a aplicação precisa ser específica. A pergunta que resolve: **qual evento, medível, marca a passagem de uma etapa para a outra?** Compare como isso muda entre modelos de negócio:',
    },
    {
      t: 'tabela',
      colunas: ['Modelo', 'Ativação', 'Retenção', 'Receita'],
      linhas: [
        [
          'SaaS B2B',
          'Convidou 1 colega e criou o primeiro projeto',
          'Login semanal + uso da função central',
          'Assinatura ativa, expansão de plano',
        ],
        [
          'E-commerce',
          'Primeira compra concluída sem cupom',
          'Segunda compra em 90 dias',
          'Ticket médio e frequência',
        ],
        [
          'App de consumo',
          'Completou o cadastro e usou 3 vezes na 1ª semana',
          'Uso em D7 e D30',
          'Assinatura, anúncio ou compra no app',
        ],
        [
          'Marketplace',
          'Primeira transação entre as duas pontas',
          'Recompra do comprador e recorrência do vendedor',
          'Take rate sobre GMV',
        ],
        [
          'Infoproduto',
          'Assistiu ao primeiro módulo até o fim',
          'Progresso no curso e presença nas lives',
          'Compra do produto seguinte',
        ],
        [
          'Serviço local',
          'Primeiro atendimento realizado',
          'Retorno em 6 meses',
          'Valor do serviço e adicionais',
        ],
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'Como escolher a definição de ativação',
      texto:
        'Pegue os clientes que ficaram com você por mais de 6 meses e os que saíram no primeiro mês. Procure um comportamento que quase todos do primeiro grupo tiveram na primeira semana e quase ninguém do segundo. Esse comportamento é a sua ativação. Se nenhum aparecer, seu produto ainda não tem um momento de valor claro — e esse é o problema a resolver antes de qualquer coisa.',
    },
    { t: 'h2', texto: 'Fazendo a conta do funil' },
    {
      t: 'p',
      texto:
        'Um funil só vira ferramenta de decisão quando tem números. Preencha esta estrutura com os seus:',
    },
    {
      t: 'exemplo',
      rotulo: 'Funil de exemplo — SaaS B2B mensal',
      itens: [
        'Visitantes no site: **20.000**',
        'Cadastros no teste grátis: **600** (3,0% dos visitantes)',
        'Ativados (criaram o primeiro projeto): **210** (35% dos cadastros)',
        'Convertidos em pagantes: **63** (30% dos ativados)',
        'Ainda pagantes em 90 dias: **44** (70% dos convertidos)',
        'Conversão total, do visitante ao cliente retido: **0,22%**',
      ],
    },
    {
      t: 'p',
      texto:
        'Com esses números, a pergunta deixa de ser subjetiva. Onde está a maior perda absoluta? Do cadastro para a ativação: 390 pessoas somem ali. Dobrar a taxa de ativação de 35% para 70% levaria os pagantes de 63 para 126 — sem um real a mais em mídia. Nenhuma otimização de anúncio entrega isso.',
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'Regra do maior vazamento',
      texto:
        'Priorize a etapa com a **maior perda absoluta de pessoas**, não a de menor percentual. Uma etapa com 90% de conversão que recebe 100 mil pessoas perde mais gente do que uma com 20% que recebe 500.',
    },
    { t: 'h2', texto: 'Quando o funil deixa de servir: o flywheel' },
    {
      t: 'p',
      texto:
        'O funil tem uma limitação séria: ele termina. Trata o cliente como algo que entra por cima e sai por baixo, e sugere que cada novo cliente exige um novo investimento em aquisição.',
    },
    {
      t: 'p',
      texto:
        'O modelo de **flywheel** (volante de inércia) corrige isso: o resultado de uma etapa alimenta a entrada da próxima volta. Cliente satisfeito gera conteúdo, indicação e dado — que reduzem o custo de trazer o próximo cliente. Cada volta fica mais barata que a anterior.',
    },
    {
      t: 'exemplo',
      rotulo: 'Três loops que se pagam',
      itens: [
        '**Loop de conteúdo:** usuário cria conteúdo público → conteúdo ranqueia no buscador → novos usuários chegam de graça → criam mais conteúdo. (É o motor de marketplaces de templates e comunidades.)',
        '**Loop viral:** usuário precisa colaborar para extrair valor → convida colegas → colegas viram usuários → convidam os seus. (Ferramentas de trabalho colaborativo.)',
        '**Loop de dados:** mais uso → recomendação melhor → produto mais útil → mais uso e mais tempo de permanência. (Streaming, e-commerce, redes sociais.)',
      ],
    },
    {
      t: 'p',
      texto:
        'A pergunta a se fazer sobre o próprio negócio: **o que acontece de bom quando alguém vira meu cliente, que torna o próximo cliente mais fácil ou mais barato de conquistar?** Se a resposta for "nada", você tem um funil linear — e vai depender de comprar tráfego para sempre. Achar esse loop é um dos trabalhos de maior retorno em growth.',
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Funil e flywheel não competem',
      texto:
        'Use o funil para **diagnosticar** — ele mostra onde está a perda. Use o loop para **projetar estratégia** — ele mostra de onde virá o crescimento composto. Times maduros usam os dois ao mesmo tempo.',
    },
    { t: 'h2', texto: 'Montando o seu' },
    {
      t: 'checklist',
      itens: [
        'Escrevi as cinco etapas com o evento medível que marca cada passagem',
        'Consegui puxar o número real de pessoas em cada etapa no último mês',
        'Calculei a taxa de conversão entre etapas e a conversão total',
        'Identifiquei a etapa com a maior perda absoluta',
        'Respondi por escrito qual loop (se algum) o meu negócio tem hoje',
      ],
    },
  ],
  resumoFinal: [
    'AARRR: Aquisição, Ativação, Retenção, Receita e Indicação — cinco etapas, cinco métricas.',
    'A ordem de trabalho não é a ordem do funil: comece por retenção e ativação, termine em aquisição e indicação.',
    'Cada etapa precisa de um evento medível específico do seu negócio, não da definição genérica.',
    'Priorize pela maior perda absoluta de pessoas, não pelo menor percentual.',
    'O flywheel mostra o que o funil esconde: o que cada cliente novo faz para baratear o próximo.',
  ],
  aplicarHoje: [
    'Desenhe seu funil em cinco linhas, com o evento medível de cada etapa e o número do último mês.',
    'Calcule a perda absoluta de cada passagem e circule a maior — é a sua prioridade.',
    'Responda por escrito: qual loop meu negócio tem? Se não houver, qual seria o mais viável de construir?',
  ],
  relacionados: {
    casos: ['canva-templates-seo', 'notion-templates'],
    temas: ['growth-loops', 'plg'],
  },
}
