/* ==========================================================================
   Growth OS — Biblioteca de KPIs
   ------------------------------------------------------------------------
   "referencia" traz FAIXAS DE REFERENCIA de mercado, nao promessas nem metas.
   Elas variam muito por setor, ticket e maturidade: use como ponto de partida
   para a conversa, e compare-se principalmente com o seu proprio historico.
   ========================================================================== */

export const CATEGORIAS_KPI = [
  { id: 'aquisicao', nome: 'Aquisição', cor: 'accent' },
  { id: 'ativacao', nome: 'Ativação', cor: 'purple' },
  { id: 'retencao', nome: 'Retenção', cor: 'brand' },
  { id: 'receita', nome: 'Receita', cor: 'warn' },
  { id: 'indicacao', nome: 'Indicação', cor: 'accent' },
  { id: 'financeiro', nome: 'Financeiro / unit economics', cor: 'danger' },
  { id: 'produto', nome: 'Produto e experimentação', cor: 'purple' },
]

export const KPIS = [
  /* ------------------------------------------------------------------ AQUISIÇÃO */
  {
    id: 'visitantes-unicos',
    nome: 'Visitantes únicos',
    sigla: 'UV',
    categoria: 'aquisicao',
    unidade: 'num',
    definicao:
      'Número de pessoas distintas que acessaram seu site ou app em um período.',
    formula: 'Contagem de identificadores únicos no período',
    comoMedir:
      'Ferramenta de analytics do site. Cuidado: a mesma pessoa em dois dispositivos conta como duas.',
    referencia:
      'Não existe referência universal — o que importa é a tendência e a qualidade do tráfego, não o valor absoluto.',
    armadilha:
      'É a métrica de vaidade mais comum. Tráfego que não converte custa dinheiro e não gera nada. Sempre olhe junto com a taxa de conversão.',
    modelos: ['saas', 'ecommerce', 'marketplace', 'infoproduto', 'servico'],
  },
  {
    id: 'cac',
    nome: 'Custo de Aquisição de Cliente',
    sigla: 'CAC',
    categoria: 'aquisicao',
    unidade: 'moeda',
    definicao:
      'Quanto custa, em média, conquistar um cliente pagante novo — somando marketing e vendas.',
    formula: 'CAC = (Investimento em marketing + vendas) ÷ Novos clientes',
    comoMedir:
      'Inclua mídia, ferramentas, salários da equipe de marketing e vendas, comissões e agências. Calcule por canal sempre que possível.',
    referencia:
      'Só faz sentido comparado ao LTV e ao ticket. A referência prática: CAC deve ser recuperado em menos de 12 meses em SaaS e na primeira compra em e-commerce.',
    armadilha:
      'CAC "blended" (tudo dividido por tudo) esconde o canal que está queimando dinheiro. Calcule também o CAC pago, separado do orgânico.',
    modelos: ['saas', 'ecommerce', 'marketplace', 'infoproduto', 'servico', 'fintech'],
  },
  {
    id: 'cpl',
    nome: 'Custo por Lead',
    sigla: 'CPL',
    categoria: 'aquisicao',
    unidade: 'moeda',
    definicao: 'Quanto custa gerar um contato qualificado, antes da venda.',
    formula: 'CPL = Investimento ÷ Leads gerados',
    comoMedir:
      'Por canal e por campanha. Separe lead bruto de lead qualificado (MQL): a diferença revela a qualidade real do canal.',
    referencia:
      'Varia de poucos reais em B2C a centenas em B2B enterprise. Compare canais entre si, não com o mercado.',
    armadilha:
      'Otimizar CPL isoladamente puxa a qualidade para baixo. O canal mais barato em CPL costuma ser o mais caro em CAC.',
    modelos: ['saas', 'servico', 'infoproduto'],
  },
  {
    id: 'taxa-conversao-visita-lead',
    nome: 'Conversão de visitante em lead',
    sigla: null,
    categoria: 'aquisicao',
    unidade: 'pct',
    definicao:
      'Percentual dos visitantes que deixam contato ou criam conta.',
    formula: 'Conversão = (Leads ÷ Visitantes) × 100',
    comoMedir: 'Por página de destino e por origem de tráfego.',
    referencia:
      'Faixas comumente citadas em landing pages ficam entre 2% e 10%, variando muito com a temperatura do tráfego e a oferta.',
    armadilha:
      'Aumentar essa taxa reduzindo a qualificação do formulário costuma piorar a conversão em venda. Otimize o funil inteiro, não a etapa.',
    modelos: ['saas', 'servico', 'infoproduto', 'ecommerce'],
  },
  {
    id: 'trafego-organico',
    nome: 'Participação do tráfego não pago',
    sigla: null,
    categoria: 'aquisicao',
    unidade: 'pct',
    definicao:
      'Percentual das aquisições que vieram de canais que não são mídia paga.',
    formula: '% orgânico = (Aquisições não pagas ÷ Aquisições totais) × 100',
    comoMedir: 'Modelo de atribuição do analytics, separando pago de orgânico, direto, indicação e e-mail.',
    referencia:
      'Quanto maior, mais resiliente é o negócio. Empresas muito dependentes de mídia paga ficam reféns do custo de leilão.',
    armadilha:
      'Tráfego direto costuma esconder mídia paga mal rastreada. Verifique a instrumentação antes de comemorar.',
    modelos: ['saas', 'ecommerce', 'marketplace', 'infoproduto'],
  },
  {
    id: 'roas',
    nome: 'Retorno sobre investimento em anúncios',
    sigla: 'ROAS',
    categoria: 'aquisicao',
    unidade: 'razao',
    definicao: 'Quantos reais de receita cada real investido em mídia gerou.',
    formula: 'ROAS = Receita atribuída ÷ Investimento em mídia',
    comoMedir:
      'Por campanha e por período. Defina a janela de atribuição antes e mantenha-a fixa.',
    referencia:
      'O ROAS mínimo depende da margem: com 30% de margem de contribuição, você precisa de pelo menos ~3,3x só para empatar.',
    armadilha:
      'ROAS ignora margem e recompra. Uma campanha com ROAS 4 em produto de margem baixa pode dar prejuízo; outra com ROAS 1,5 que gera recompra pode ser excelente.',
    modelos: ['ecommerce', 'infoproduto', 'app'],
  },
  {
    id: 'share-of-search',
    nome: 'Participação em buscas de marca',
    sigla: null,
    categoria: 'aquisicao',
    unidade: 'pct',
    definicao:
      'Sua fatia entre as buscas pelo nome das marcas da categoria.',
    formula: '% = (Buscas pela sua marca ÷ Buscas por todas as marcas) × 100',
    comoMedir: 'Ferramentas de tendência de busca e planejadores de palavra-chave.',
    referencia:
      'É um indicador antecedente de participação de mercado: costuma se mover antes das vendas.',
    armadilha:
      'Sensível a campanhas pontuais e a notícias. Use média móvel de 3 meses.',
    modelos: ['ecommerce', 'saas', 'servico'],
  },

  /* ------------------------------------------------------------------ ATIVAÇÃO */
  {
    id: 'taxa-ativacao',
    nome: 'Taxa de ativação',
    sigla: null,
    categoria: 'ativacao',
    unidade: 'pct',
    definicao:
      'Percentual dos cadastros que chegam ao momento de valor (aha moment) definido pelo seu produto.',
    formula: 'Ativação = (Usuários que ativaram ÷ Novos cadastros) × 100',
    comoMedir:
      'Exige um evento de ativação definido e instrumentado. É a métrica que mais muda de empresa para empresa.',
    referencia:
      'Em SaaS com teste grátis, faixas de 20% a 40% são comuns; produtos com onboarding assistido chegam bem acima disso.',
    armadilha:
      'Definir ativação como algo fácil demais (ex.: "confirmou o e-mail") deixa o número bonito e inútil. A ativação precisa prever retenção.',
    modelos: ['saas', 'app', 'marketplace', 'infoproduto'],
  },
  {
    id: 'tempo-ate-valor',
    nome: 'Tempo até o primeiro valor',
    sigla: 'TTV',
    categoria: 'ativacao',
    unidade: 'num',
    definicao:
      'Quanto tempo passa entre o cadastro e o momento em que o usuário obtém o primeiro resultado real.',
    formula: 'TTV = Média(data do evento de valor − data do cadastro)',
    comoMedir: 'Mediana costuma ser mais informativa que a média, por causa dos casos extremos.',
    referencia:
      'Quanto menor, melhor — sem exceção. Reduzir TTV é uma das alavancas mais confiáveis de ativação.',
    armadilha:
      'Reduzir o TTV cortando etapas necessárias transfere o problema para a retenção. Corte atrito, não valor.',
    modelos: ['saas', 'app', 'infoproduto'],
  },
  {
    id: 'conclusao-onboarding',
    nome: 'Conclusão do onboarding',
    sigla: null,
    categoria: 'ativacao',
    unidade: 'pct',
    definicao: 'Percentual dos usuários que completam o fluxo inicial inteiro.',
    formula: 'Conclusão = (Concluíram ÷ Iniciaram) × 100',
    comoMedir:
      'Meça também a taxa etapa a etapa: é assim que se encontra a tela que derruba o funil.',
    referencia:
      'Cada etapa adicional custa conversão. Fluxos com mais de 5 passos costumam perder metade do público no caminho.',
    armadilha:
      'Onboarding concluído não é o mesmo que ativação. A pessoa pode terminar o tour sem nunca ter usado o produto.',
    modelos: ['saas', 'app', 'fintech'],
  },
  {
    id: 'conversao-teste-pagante',
    nome: 'Conversão de teste grátis em pagante',
    sigla: null,
    categoria: 'ativacao',
    unidade: 'pct',
    definicao: 'Percentual dos usuários em teste que passam a pagar.',
    formula: 'Conversão = (Novos pagantes ÷ Testes iniciados) × 100',
    comoMedir:
      'Considere a coorte pelo mês de início do teste, não pelo mês da conversão.',
    referencia:
      'Faixas frequentemente citadas: 15% a 25% em teste com cartão exigido; 1% a 10% em freemium sem cartão. A diferença é do modelo, não da qualidade.',
    armadilha:
      'Exigir cartão sobe a taxa de conversão e derruba o volume de testes. O que importa é o número absoluto de pagantes, não o percentual.',
    modelos: ['saas'],
  },

  /* ------------------------------------------------------------------ RETENÇÃO */
  {
    id: 'retencao-d1-d7-d30',
    nome: 'Retenção D1 / D7 / D30',
    sigla: null,
    categoria: 'retencao',
    unidade: 'pct',
    definicao:
      'Percentual dos usuários de uma coorte que continuam ativos 1, 7 e 30 dias após o primeiro uso.',
    formula: 'Retenção Dn = (Ativos no dia n ÷ Total da coorte) × 100',
    comoMedir:
      'Sempre por coorte de entrada. Misturar coortes esconde melhora e piora ao mesmo tempo.',
    referencia:
      'Em apps de consumo, faixas frequentemente citadas como boas: ~40% em D1, ~20% em D7 e ~10% em D30 — com enorme variação por categoria.',
    armadilha:
      'Comparar sua retenção com a de outra categoria não diz nada. Compare com a sua própria curva do trimestre anterior.',
    modelos: ['app', 'saas', 'infoproduto'],
  },
  {
    id: 'churn-mensal',
    nome: 'Churn de clientes',
    sigla: null,
    categoria: 'retencao',
    unidade: 'pct',
    definicao: 'Percentual da base de clientes perdida no período.',
    formula: 'Churn = (Clientes perdidos no mês ÷ Clientes no início do mês) × 100',
    comoMedir:
      'Separe churn voluntário (cancelou) de involuntário (cartão recusado) — as soluções são completamente diferentes.',
    referencia:
      'Em SaaS B2B com contrato anual, faixas mensais abaixo de 1% são consideradas fortes; em produtos mensais de menor ticket, 3% a 5% ao mês é comum.',
    armadilha:
      'Churn baixo em base pequena e nova engana: o churn aparece quando as coortes envelhecem. Olhe por safra.',
    modelos: ['saas', 'fintech', 'servico'],
  },
  {
    id: 'churn-receita',
    nome: 'Churn de receita',
    sigla: null,
    categoria: 'retencao',
    unidade: 'pct',
    definicao:
      'Percentual da receita recorrente perdida no período por cancelamento e redução de plano.',
    formula: 'Churn de receita = (MRR perdido ÷ MRR inicial) × 100',
    comoMedir: 'Separe cancelamento (churn) de redução de plano (contração).',
    referencia:
      'Costuma diferir bastante do churn de clientes: perder muitos clientes pequenos pode pesar pouco na receita — e vice-versa.',
    armadilha:
      'Olhar só churn de clientes esconde a perda dos contratos grandes, que é a que realmente machuca.',
    modelos: ['saas', 'fintech'],
  },
  {
    id: 'nrr',
    nome: 'Retenção líquida de receita',
    sigla: 'NRR',
    categoria: 'retencao',
    unidade: 'pct',
    definicao:
      'Quanto a receita de uma mesma base de clientes cresceu ou encolheu, considerando expansão, contração e cancelamento.',
    formula:
      'NRR = ((MRR inicial + expansão − contração − churn) ÷ MRR inicial) × 100',
    comoMedir: 'Sempre sobre a mesma coorte de clientes, sem contar vendas novas.',
    referencia:
      'Acima de 100% significa crescer sem vender para ninguém novo. Em SaaS B2B, faixas acima de 110% são consideradas fortes.',
    armadilha:
      'NRR alto puxado por poucos contratos gigantes esconde fragilidade. Olhe a distribuição, não só a média.',
    modelos: ['saas', 'fintech'],
  },
  {
    id: 'grr',
    nome: 'Retenção bruta de receita',
    sigla: 'GRR',
    categoria: 'retencao',
    unidade: 'pct',
    definicao:
      'Quanto da receita da base foi preservado, sem contar expansão. Nunca passa de 100%.',
    formula: 'GRR = ((MRR inicial − contração − churn) ÷ MRR inicial) × 100',
    comoMedir: 'Mesma coorte, excluindo qualquer receita nova ou de upsell.',
    referencia:
      'É o indicador mais honesto de satisfação: mostra o que você segura sem maquiar com upsell.',
    armadilha:
      'Empresas com NRR alto e GRR baixo estão perdendo muitos clientes e compensando com poucos que crescem — modelo frágil.',
    modelos: ['saas'],
  },
  {
    id: 'dau-mau',
    nome: 'Razão DAU/MAU (aderência)',
    sigla: null,
    categoria: 'retencao',
    unidade: 'pct',
    definicao:
      'Quantos dias por mês, em média, o usuário ativo mensal usa o produto.',
    formula: 'Aderência = (Usuários ativos diários ÷ Usuários ativos mensais) × 100',
    comoMedir: 'Média do DAU do mês dividida pelo MAU do mesmo mês.',
    referencia:
      'Faixas frequentemente citadas: acima de 20% é bom para a maioria dos produtos; redes sociais de sucesso passam de 50%.',
    armadilha:
      'Nem todo produto deve ser usado diariamente. Para um software de imposto de renda, DAU/MAU alto seria péssimo sinal.',
    modelos: ['app', 'saas'],
  },
  {
    id: 'frequencia-compra',
    nome: 'Frequência de compra',
    sigla: null,
    categoria: 'retencao',
    unidade: 'num',
    definicao: 'Quantas vezes o cliente compra em um período.',
    formula: 'Frequência = Pedidos no período ÷ Clientes únicos no período',
    comoMedir: 'Por coorte e por categoria de produto.',
    referencia:
      'Depende inteiramente da categoria: café é semanal, colchão é a cada 8 anos. Compare com o seu histórico.',
    armadilha:
      'A média esconde a distribuição: geralmente poucos clientes muito frequentes puxam o número para cima.',
    modelos: ['ecommerce', 'marketplace', 'servico'],
  },
  {
    id: 'taxa-recompra',
    nome: 'Taxa de recompra',
    sigla: null,
    categoria: 'retencao',
    unidade: 'pct',
    definicao: 'Percentual dos clientes que compram uma segunda vez.',
    formula: 'Recompra = (Clientes com 2+ pedidos ÷ Clientes totais) × 100',
    comoMedir:
      'Defina uma janela clara (ex.: 90 dias após a primeira compra) e mantenha fixa.',
    referencia:
      'Em e-commerce, faixas de 20% a 30% em 12 meses são comuns; acima disso indica marca com relação forte.',
    armadilha:
      'Taxa alta puxada por cupons agressivos não é fidelidade — é desconto. Meça também a recompra sem incentivo.',
    modelos: ['ecommerce', 'marketplace'],
  },
  {
    id: 'nps',
    nome: 'Net Promoter Score',
    sigla: 'NPS',
    categoria: 'retencao',
    unidade: 'num',
    definicao:
      'Indicador de satisfação e propensão a indicar, em escala de −100 a +100.',
    formula: 'NPS = % promotores (9–10) − % detratores (0–6)',
    comoMedir:
      'Pergunte após um momento de valor, não aleatoriamente. Sempre inclua a pergunta aberta "por quê?".',
    referencia:
      'Faixas frequentemente usadas: acima de 50 é considerado excelente na maioria dos setores; a variação entre setores é grande.',
    armadilha:
      'NPS não prevê comportamento sozinho e é fácil de manipular escolhendo quando perguntar. O valor está nas respostas abertas, não na nota.',
    modelos: ['saas', 'ecommerce', 'servico', 'fintech'],
  },

  /* ------------------------------------------------------------------ RECEITA */
  {
    id: 'mrr',
    nome: 'Receita recorrente mensal',
    sigla: 'MRR',
    categoria: 'receita',
    unidade: 'moeda',
    definicao: 'Soma da receita previsível de assinaturas em um mês.',
    formula: 'MRR = Σ (valor mensal de cada assinatura ativa)',
    comoMedir:
      'Normalize contratos anuais dividindo por 12. Não inclua receita única (implantação, treinamento).',
    referencia:
      'O que importa é a taxa de crescimento mensal composta e a composição dos movimentos (novo, expansão, churn).',
    armadilha:
      'Incluir receita não recorrente no MRR infla o número e destrói a previsibilidade que a métrica deveria trazer.',
    modelos: ['saas', 'fintech'],
  },
  {
    id: 'arr',
    nome: 'Receita recorrente anual',
    sigla: 'ARR',
    categoria: 'receita',
    unidade: 'moeda',
    definicao: 'MRR anualizado — a fotografia anual da receita previsível.',
    formula: 'ARR = MRR × 12',
    comoMedir: 'Use o MRR do último mês fechado, não a média do ano.',
    referencia: 'Métrica padrão de comparação entre empresas de assinatura.',
    armadilha:
      'ARR projeta o presente para 12 meses e ignora o churn futuro. É fotografia, não previsão.',
    modelos: ['saas', 'fintech'],
  },
  {
    id: 'ticket-medio',
    nome: 'Ticket médio',
    sigla: 'AOV',
    categoria: 'receita',
    unidade: 'moeda',
    definicao: 'Valor médio de cada pedido ou contrato.',
    formula: 'Ticket médio = Receita ÷ Número de pedidos',
    comoMedir: 'Por canal, por categoria e por coorte de cliente.',
    referencia:
      'Aumentar o ticket é geralmente mais barato que aumentar o tráfego — e o efeito é imediato.',
    armadilha:
      'A média é distorcida por pedidos muito grandes. Olhe também a mediana e a distribuição.',
    modelos: ['ecommerce', 'marketplace', 'servico', 'infoproduto'],
  },
  {
    id: 'ltv',
    nome: 'Valor do tempo de vida do cliente',
    sigla: 'LTV',
    categoria: 'receita',
    unidade: 'moeda',
    definicao:
      'Lucro bruto que um cliente gera ao longo de todo o relacionamento com a empresa.',
    formula:
      'LTV (recorrente) = Receita mensal × Margem bruta × (1 ÷ churn mensal)',
    comoMedir:
      'Sempre use margem bruta, nunca receita bruta — senão você superestima o quanto pode pagar por cliente.',
    referencia:
      'O LTV só tem sentido comparado ao CAC. Isoladamente, é um número de apresentação.',
    armadilha:
      'Calcular LTV com receita em vez de margem é o erro mais comum e mais caro em growth: leva a pagar caro demais por cliente.',
    modelos: ['saas', 'ecommerce', 'fintech', 'servico'],
  },
  {
    id: 'arpu',
    nome: 'Receita média por usuário',
    sigla: 'ARPU',
    categoria: 'receita',
    unidade: 'moeda',
    definicao: 'Quanto cada usuário ativo gera de receita no período.',
    formula: 'ARPU = Receita do período ÷ Usuários ativos no período',
    comoMedir:
      'Em freemium, calcule também o ARPPU (só entre pagantes) — a diferença mostra o potencial de conversão.',
    referencia:
      'Útil para acompanhar o efeito de mudanças de preço e de mix ao longo do tempo.',
    armadilha:
      'ARPU pode subir enquanto o negócio piora, se você estiver perdendo os usuários gratuitos e mantendo só os pagantes.',
    modelos: ['saas', 'app', 'fintech'],
  },
  {
    id: 'take-rate',
    nome: 'Take rate',
    sigla: null,
    categoria: 'receita',
    unidade: 'pct',
    definicao:
      'Percentual do valor transacionado no marketplace que fica com a plataforma.',
    formula: 'Take rate = (Receita da plataforma ÷ GMV) × 100',
    comoMedir: 'Por categoria e por tipo de vendedor.',
    referencia:
      'Faixas comuns vão de 5% a 20% conforme o serviço agregado. Quanto mais a plataforma entrega (logística, pagamento, garantia), maior o take rate sustentável.',
    armadilha:
      'Aumentar o take rate demais empurra os melhores vendedores para fora ou para fora da plataforma (desintermediação).',
    modelos: ['marketplace'],
  },
  {
    id: 'gmv',
    nome: 'Volume bruto de mercadoria',
    sigla: 'GMV',
    categoria: 'receita',
    unidade: 'moeda',
    definicao: 'Valor total transacionado na plataforma, antes de qualquer dedução.',
    formula: 'GMV = Σ (valor de todas as transações)',
    comoMedir: 'Descontando cancelamentos e devoluções — senão o número não significa nada.',
    referencia:
      'É métrica de escala, não de saúde. Sempre acompanhe junto com take rate e margem.',
    armadilha:
      'GMV é a métrica de vaidade favorita de marketplaces: pode crescer com subsídio enquanto a empresa queima caixa.',
    modelos: ['marketplace', 'ecommerce'],
  },
  {
    id: 'margem-contribuicao',
    nome: 'Margem de contribuição',
    sigla: null,
    categoria: 'receita',
    unidade: 'pct',
    definicao:
      'O que sobra de cada venda depois dos custos variáveis, para cobrir os custos fixos.',
    formula: 'Margem = ((Receita − custos variáveis) ÷ Receita) × 100',
    comoMedir:
      'Inclua produto, frete, taxa de pagamento, embalagem e comissão. Não inclua salários fixos e aluguel.',
    referencia:
      'É o número que define quanto você pode pagar por cliente. Sem ele, qualquer meta de ROAS é chute.',
    armadilha:
      'Ignorar frete e taxa de pagamento infla a margem e leva a campanhas que dão prejuízo com ROAS "positivo".',
    modelos: ['ecommerce', 'marketplace', 'servico'],
  },

  /* ------------------------------------------------------------------ INDICAÇÃO */
  {
    id: 'fator-k',
    nome: 'Fator K (coeficiente viral)',
    sigla: 'K',
    categoria: 'indicacao',
    unidade: 'razao',
    definicao:
      'Quantos novos usuários cada usuário existente traz, em média, por ciclo.',
    formula: 'K = Convites por usuário × Taxa de conversão do convite',
    comoMedir: 'Por coorte e por período (o ciclo viral), não acumulado desde sempre.',
    referencia:
      'K ≥ 1 significa crescimento autossustentado — extremamente raro e geralmente temporário. K entre 0,3 e 0,7 já reduz muito o CAC.',
    armadilha:
      'K acumulado desde o início do produto sempre parece bom. Meça por ciclo e por coorte para ver a realidade.',
    modelos: ['app', 'saas', 'marketplace'],
  },
  {
    id: 'taxa-indicacao',
    nome: 'Taxa de indicação',
    sigla: null,
    categoria: 'indicacao',
    unidade: 'pct',
    definicao: 'Percentual dos clientes que indicaram ao menos uma pessoa.',
    formula: 'Taxa = (Clientes que indicaram ÷ Clientes ativos) × 100',
    comoMedir: 'Considere apenas indicações rastreadas e concluídas.',
    referencia:
      'Programas de indicação bem implementados costumam ficar na faixa de 5% a 15% de participação da base ativa.',
    armadilha:
      'Muita indicação sem conversão indica atrito na página de destino do convite, não falta de vontade de indicar.',
    modelos: ['saas', 'ecommerce', 'fintech', 'app'],
  },
  {
    id: 'ciclo-viral',
    nome: 'Tempo de ciclo viral',
    sigla: null,
    categoria: 'indicacao',
    unidade: 'num',
    definicao:
      'Tempo médio entre um usuário entrar e trazer o próximo usuário.',
    formula: 'Ciclo = Média(data de entrada do indicado − data de entrada do indicador)',
    comoMedir: 'Só é calculável com rastreamento de origem por indicação.',
    referencia:
      'Ciclo curto multiplica o efeito do mesmo fator K: K=0,5 com ciclo de 2 dias cresce muito mais rápido que K=0,5 com ciclo de 30 dias.',
    armadilha:
      'Times focam em aumentar K e esquecem que encurtar o ciclo costuma ser mais fácil e igualmente poderoso.',
    modelos: ['app', 'saas'],
  },

  /* ------------------------------------------------------------------ FINANCEIRO */
  {
    id: 'ltv-cac',
    nome: 'Razão LTV / CAC',
    sigla: null,
    categoria: 'financeiro',
    unidade: 'razao',
    definicao:
      'Quantas vezes o valor gerado por um cliente cobre o custo de adquiri-lo.',
    formula: 'Razão = LTV ÷ CAC',
    comoMedir: 'Com LTV calculado sobre margem bruta, não sobre receita.',
    referencia:
      'A referência mais citada em SaaS é 3:1. Abaixo de 1:1 você perde dinheiro por cliente; muito acima de 5:1 pode indicar que você está investindo pouco em crescimento.',
    armadilha:
      'Razão altíssima costuma ser sinal de subinvestimento em aquisição, não de eficiência. Não é um número para maximizar sem limite.',
    modelos: ['saas', 'ecommerce', 'fintech', 'servico'],
  },
  {
    id: 'payback-cac',
    nome: 'Payback do CAC',
    sigla: null,
    categoria: 'financeiro',
    unidade: 'meses',
    definicao: 'Em quantos meses o cliente devolve o custo de aquisição.',
    formula: 'Payback = CAC ÷ (Receita mensal × Margem bruta)',
    comoMedir: 'Por canal e por coorte de aquisição.',
    referencia:
      'Referência amplamente usada em SaaS: até 12 meses é saudável; acima de 18 meses pressiona muito o caixa.',
    armadilha:
      'Payback longo pode ser aceitável com capital abundante e churn baixo — e fatal sem caixa. Avalie junto com a sua realidade financeira.',
    modelos: ['saas', 'fintech', 'servico'],
  },
  {
    id: 'burn-multiple',
    nome: 'Múltiplo de queima',
    sigla: null,
    categoria: 'financeiro',
    unidade: 'razao',
    definicao:
      'Quanto de caixa a empresa queima para gerar cada real de receita nova recorrente.',
    formula: 'Múltiplo = Queima líquida de caixa ÷ ARR líquido novo',
    comoMedir: 'No período de 12 meses, para suavizar sazonalidade.',
    referencia:
      'Referências de mercado tratam valores abaixo de 1,5 como muito eficientes e acima de 3 como preocupantes.',
    armadilha:
      'Cortar investimento melhora o múltiplo no curto prazo e mata o crescimento futuro. É um indicador de eficiência, não uma meta isolada.',
    modelos: ['saas', 'fintech'],
  },
  {
    id: 'quick-ratio',
    nome: 'Quick Ratio de receita',
    sigla: null,
    categoria: 'financeiro',
    unidade: 'razao',
    definicao:
      'Relação entre a receita que você ganha e a que você perde no mesmo período.',
    formula: 'Quick Ratio = (Novo + Expansão) ÷ (Contração + Churn)',
    comoMedir: 'Com os movimentos de MRR do mês.',
    referencia:
      'Referência comum: acima de 4 indica crescimento eficiente; abaixo de 1 significa que você está encolhendo.',
    armadilha:
      'Quick ratio bom com churn alto significa que você corre para se manter no lugar — caro e insustentável.',
    modelos: ['saas', 'fintech'],
  },
  {
    id: 'break-even',
    nome: 'Ponto de equilíbrio',
    sigla: null,
    categoria: 'financeiro',
    unidade: 'num',
    definicao:
      'Quantas unidades ou clientes você precisa para cobrir todos os custos fixos.',
    formula: 'Ponto de equilíbrio = Custos fixos ÷ Margem de contribuição unitária',
    comoMedir: 'Refaça sempre que a estrutura de custos mudar.',
    referencia:
      'Saber esse número muda a conversa sobre meta: ele transforma "quanto queremos vender" em "quanto precisamos vender".',
    armadilha:
      'Esquecer custos fixos ocultos (ferramentas, impostos, taxas de plataforma) desloca o ponto de equilíbrio para cima.',
    modelos: ['ecommerce', 'servico', 'infoproduto'],
  },

  /* ------------------------------------------------------------------ PRODUTO */
  {
    id: 'velocidade-experimentos',
    nome: 'Velocidade de experimentação',
    sigla: null,
    categoria: 'produto',
    unidade: 'num',
    definicao: 'Quantos experimentos são concluídos por mês, com aprendizado registrado.',
    formula: 'Velocidade = Experimentos concluídos ÷ Meses',
    comoMedir: 'Só conte os que chegaram a uma decisão e foram documentados.',
    referencia:
      'É o melhor indicador antecedente de crescimento em times de growth: prevê resultado melhor do que qualquer meta de tráfego.',
    armadilha:
      'Cobrar volume sem exigir qualidade gera testes triviais. Combine com "% de testes com aprendizado documentado".',
    modelos: ['saas', 'ecommerce', 'marketplace', 'app'],
  },
  {
    id: 'taxa-vitoria-testes',
    nome: 'Taxa de testes vencedores',
    sigla: null,
    categoria: 'produto',
    unidade: 'pct',
    definicao: 'Percentual dos experimentos que produziram ganho estatisticamente confiável.',
    formula: 'Taxa = (Testes vencedores ÷ Testes concluídos) × 100',
    comoMedir: 'Considere apenas testes com amostra suficiente.',
    referencia:
      'Faixas relatadas por times maduros ficam entre 10% e 30%. Taxa muito alta geralmente significa que só se testam mudanças óbvias.',
    armadilha:
      'Nunca use como meta. Otimizar taxa de vitória leva o time a evitar as perguntas grandes e arriscadas — justamente as que trazem ganho relevante.',
    modelos: ['saas', 'ecommerce', 'app'],
  },
  {
    id: 'cobertura-instrumentacao',
    nome: 'Cobertura de instrumentação',
    sigla: null,
    categoria: 'produto',
    unidade: 'pct',
    definicao:
      'Percentual dos eventos críticos do funil que estão medidos, nomeados e confiáveis.',
    formula: 'Cobertura = (Eventos instrumentados ÷ Eventos críticos mapeados) × 100',
    comoMedir: 'A partir do plano de rastreamento (tracking plan) documentado.',
    referencia:
      'Abaixo de 100% nos eventos críticos, todo o resto do painel fica sob suspeita.',
    armadilha:
      'Ter o evento não é o mesmo que ter o evento correto. Valide manualmente uma amostra antes de confiar.',
    modelos: ['saas', 'ecommerce', 'app', 'marketplace'],
  },
  {
    id: 'tempo-ciclo-experimento',
    nome: 'Tempo de ciclo do experimento',
    sigla: null,
    categoria: 'produto',
    unidade: 'num',
    definicao:
      'Dias entre a hipótese entrar no backlog e a decisão ser tomada com o resultado.',
    formula: 'Ciclo = Média(data da decisão − data de entrada da hipótese)',
    comoMedir: 'A partir do backlog, considerando apenas experimentos concluídos.',
    referencia:
      'Reduzir esse tempo aumenta o número de ciclos por ano com o mesmo time — é a alavanca mais direta de velocidade de aprendizado.',
    armadilha:
      'Reduzir o ciclo cortando a duração mínima do teste produz falsos vencedores. Corte a espera, não o teste.',
    modelos: ['saas', 'ecommerce', 'app', 'marketplace'],
  },

  /* ------------------------------------------------------ AQUISIÇÃO (extras) */
  {
    id: 'ctr',
    nome: 'Taxa de cliques',
    sigla: 'CTR',
    categoria: 'aquisicao',
    unidade: 'pct',
    definicao: 'Percentual de quem viu o anúncio ou o resultado e clicou.',
    formula: 'CTR = (Cliques ÷ Impressões) × 100',
    comoMedir: 'Por criativo, por público e por posicionamento.',
    referencia:
      'Serve para comparar criativos entre si dentro da mesma campanha, não para comparar canais diferentes.',
    armadilha:
      'CTR alto com conversão baixa costuma indicar promessa exagerada no anúncio — você paga por clique de quem se sentiu enganado.',
    modelos: ['ecommerce', 'saas', 'infoproduto', 'app'],
  },
  {
    id: 'cpm',
    nome: 'Custo por mil impressões',
    sigla: 'CPM',
    categoria: 'aquisicao',
    unidade: 'moeda',
    definicao: 'Quanto custa exibir o anúncio mil vezes.',
    formula: 'CPM = (Investimento ÷ Impressões) × 1.000',
    comoMedir: 'Por plataforma, público e período.',
    referencia:
      'Sobe em datas de alta concorrência (fim de ano, grandes promoções). Compare com o mesmo período do ano anterior.',
    armadilha:
      'CPM baixo pode significar público de baixa qualidade ou posicionamento ruim. É custo de mídia, não de resultado.',
    modelos: ['ecommerce', 'app', 'infoproduto'],
  },
  {
    id: 'cpc',
    nome: 'Custo por clique',
    sigla: 'CPC',
    categoria: 'aquisicao',
    unidade: 'moeda',
    definicao: 'Quanto custa cada clique no anúncio.',
    formula: 'CPC = Investimento ÷ Cliques',
    comoMedir: 'Por campanha e por termo, quando houver busca paga.',
    referencia:
      'O CPC aceitável depende da sua taxa de conversão e da margem: CPC alto com conversão alta pode ser mais barato que o contrário.',
    armadilha:
      'Otimizar CPC isoladamente leva a público mais barato e menos propenso a comprar.',
    modelos: ['ecommerce', 'saas', 'servico'],
  },
  {
    id: 'taxa-qualificacao-lead',
    nome: 'Taxa de qualificação de leads',
    sigla: null,
    categoria: 'aquisicao',
    unidade: 'pct',
    definicao:
      'Percentual dos leads gerados que o time de vendas considera oportunidade real.',
    formula: 'Qualificação = (Leads qualificados ÷ Leads gerados) × 100',
    comoMedir: 'Com critério de qualificação escrito e aplicado de forma consistente.',
    referencia:
      'É a contra-métrica obrigatória de qualquer teste que aumente o volume de leads.',
    armadilha:
      'Se o critério de qualificação for subjetivo, a métrica vira opinião do vendedor sobre o próprio trabalho.',
    modelos: ['saas', 'servico'],
  },
  {
    id: 'custo-por-reuniao',
    nome: 'Custo por reunião qualificada',
    sigla: null,
    categoria: 'aquisicao',
    unidade: 'moeda',
    definicao:
      'Quanto custa cada reunião realizada com uma oportunidade real, em operações de vendas ativas.',
    formula: 'Custo = (Custo total da operação de prospecção) ÷ Reuniões qualificadas',
    comoMedir: 'Inclua salários, encargos, ferramentas e listas.',
    referencia:
      'Multiplicado pelo inverso da taxa de fechamento, dá o CAC de outbound. É a conta que decide se o canal cabe no seu ticket.',
    armadilha:
      'Contar reuniões agendadas em vez de realizadas infla o número e esconde a taxa de ausência.',
    modelos: ['saas', 'servico'],
  },
  {
    id: 'participacao-canal',
    nome: 'Participação do maior canal',
    sigla: null,
    categoria: 'aquisicao',
    unidade: 'pct',
    definicao:
      'Percentual das aquisições que vem do canal mais relevante — indicador de risco de concentração.',
    formula: '% = (Clientes do maior canal ÷ Clientes totais) × 100',
    comoMedir: 'Mensalmente, com atribuição preservada até a venda.',
    referencia:
      'Acima de 70% é risco estrutural: uma mudança de algoritmo ou de política pode cortar o crescimento sem aviso.',
    armadilha:
      'Diversificar cedo demais também custa caro. O ponto é começar a construir o segundo canal antes de precisar dele.',
    modelos: ['saas', 'ecommerce', 'marketplace', 'infoproduto'],
  },

  /* ------------------------------------------------------- ATIVAÇÃO (extras) */
  {
    id: 'conclusao-cadastro',
    nome: 'Conclusão do cadastro',
    sigla: null,
    categoria: 'ativacao',
    unidade: 'pct',
    definicao: 'Percentual de quem inicia o cadastro e chega a concluí-lo.',
    formula: 'Conclusão = (Cadastros concluídos ÷ Cadastros iniciados) × 100',
    comoMedir: 'Campo a campo, para achar exatamente onde a pessoa desiste.',
    referencia:
      'Cada campo adicional custa conversão. Formulários acima de 5 campos costumam perder metade do público.',
    armadilha:
      'Aumentar essa taxa removendo campos necessários transfere o problema para a qualificação.',
    modelos: ['saas', 'app', 'servico', 'fintech'],
  },
  {
    id: 'taxa-convite-colega',
    nome: 'Contas que convidam colegas',
    sigla: null,
    categoria: 'ativacao',
    unidade: 'pct',
    definicao:
      'Percentual das contas novas que trazem ao menos mais uma pessoa na primeira semana.',
    formula: '% = (Contas com 2+ usuários ÷ Contas novas) × 100',
    comoMedir: 'Por coorte de entrada, na janela dos primeiros 7 dias.',
    referencia:
      'Em produtos colaborativos, é um dos preditores mais fortes de retenção — contas de usuário único têm churn muito maior.',
    armadilha:
      'Forçar o convite antes de a pessoa perceber valor gera convite ignorado e desgaste da relação dela com os contatos.',
    modelos: ['saas'],
  },
  {
    id: 'taxa-integracao',
    nome: 'Contas que integram outra ferramenta',
    sigla: null,
    categoria: 'ativacao',
    unidade: 'pct',
    definicao:
      'Percentual das contas que conectam o produto a alguma ferramenta que já usam.',
    formula: '% = (Contas com 1+ integração ÷ Contas ativas) × 100',
    comoMedir: 'Considerando apenas integrações que passaram a ser usadas de fato.',
    referencia:
      'Integração é sinal forte de intenção de permanência e aumenta muito o custo de troca.',
    armadilha:
      'Contar integrações configuradas e abandonadas infla a métrica e esconde o problema.',
    modelos: ['saas'],
  },

  /* ------------------------------------------------------- RETENÇÃO (extras) */
  {
    id: 'tempo-vida-cliente',
    nome: 'Tempo de vida do cliente',
    sigla: null,
    categoria: 'retencao',
    unidade: 'num',
    definicao: 'Quantos meses, em média, o cliente permanece pagando.',
    formula: 'Tempo de vida (meses) = 1 ÷ churn mensal',
    comoMedir:
      'Use o churn de uma janela estável. Para bases jovens, o cálculo superestima — as coortes ainda não envelheceram.',
    referencia:
      'É o multiplicador do LTV: dobrar o tempo de vida dobra quanto você pode pagar por cliente.',
    armadilha:
      'Com churn muito baixo, a fórmula produz tempos irreais (churn de 0,5% daria 200 meses). Limite o horizonte a algo defensável.',
    modelos: ['saas', 'fintech', 'servico'],
  },
  {
    id: 'taxa-reativacao',
    nome: 'Taxa de reativação',
    sigla: null,
    categoria: 'retencao',
    unidade: 'pct',
    definicao: 'Percentual dos clientes perdidos que voltam a ser ativos.',
    formula: 'Reativação = (Clientes reativados ÷ Clientes perdidos) × 100',
    comoMedir: 'Em janelas definidas (30, 90, 180 dias após a saída).',
    referencia:
      'Reativar costuma custar bem menos que adquirir — a pessoa já conhece o produto e já confiou uma vez.',
    armadilha:
      'Reativação comprada com desconto agressivo tende a gerar um segundo cancelamento rápido.',
    modelos: ['saas', 'ecommerce', 'app'],
  },
  {
    id: 'retencao-por-canal',
    nome: 'Retenção por canal de aquisição',
    sigla: null,
    categoria: 'retencao',
    unidade: 'pct',
    definicao:
      'Retenção em 90 dias segmentada pela origem do cliente.',
    formula: 'Retenção do canal = (Ativos em D90 do canal ÷ Entrantes do canal) × 100',
    comoMedir: 'Exige que a origem esteja preservada do primeiro toque até a venda.',
    referencia:
      'É a métrica que revela o canal barato que traz cliente que não fica — e que por isso é o mais caro de todos.',
    armadilha:
      'Comparar canais com volumes muito diferentes exige cautela: canais pequenos oscilam muito.',
    modelos: ['saas', 'ecommerce', 'app', 'fintech'],
  },

  /* --------------------------------------------------------- RECEITA (extras) */
  {
    id: 'arppu',
    nome: 'Receita média por usuário pagante',
    sigla: 'ARPPU',
    categoria: 'receita',
    unidade: 'moeda',
    definicao: 'Quanto cada usuário que paga gera de receita no período.',
    formula: 'ARPPU = Receita ÷ Usuários pagantes',
    comoMedir: 'Compare com o ARPU: a diferença mostra o potencial de conversão da base gratuita.',
    referencia:
      'Em freemium, ARPPU alto e ARPU baixo indicam que o produto monetiza bem quem converte — o gargalo está na conversão.',
    armadilha:
      'ARPPU pode subir apenas porque os pagantes menores cancelaram. Olhe junto com o número de pagantes.',
    modelos: ['saas', 'app', 'fintech'],
  },
  {
    id: 'mrr-expansao',
    nome: 'MRR de expansão',
    sigla: null,
    categoria: 'receita',
    unidade: 'moeda',
    definicao:
      'Receita recorrente adicional vinda de clientes que já estavam na base.',
    formula: 'Expansão = Σ (aumentos de plano, assentos e volume no período)',
    comoMedir: 'Separado de receita nova; é o componente que leva o NRR acima de 100%.',
    referencia:
      'Em SaaS maduro, uma parcela relevante do crescimento vem daqui — e sem custo de aquisição.',
    armadilha:
      'Expansão concentrada em poucos contratos grandes esconde fragilidade. Olhe a distribuição.',
    modelos: ['saas', 'fintech'],
  },
  {
    id: 'taxa-upgrade',
    nome: 'Taxa de upgrade',
    sigla: null,
    categoria: 'receita',
    unidade: 'pct',
    definicao: 'Percentual dos clientes que sobem de plano em um período.',
    formula: 'Upgrade = (Clientes que subiram de plano ÷ Clientes ativos) × 100',
    comoMedir: 'Mensal, por plano de origem — o caminho de upgrade não é igual para todos.',
    referencia:
      'Taxa baixa costuma indicar que o limite do plano está mal colocado, não que falta vontade de pagar.',
    armadilha:
      'Contar upgrades forçados por mudança de tabela não mede comportamento do cliente.',
    modelos: ['saas', 'fintech'],
  },
  {
    id: 'itens-por-pedido',
    nome: 'Itens por pedido',
    sigla: null,
    categoria: 'receita',
    unidade: 'num',
    definicao: 'Quantidade média de produtos em cada pedido.',
    formula: 'Itens por pedido = Itens vendidos ÷ Pedidos',
    comoMedir: 'Por categoria e por origem de tráfego.',
    referencia:
      'É a alavanca mais rápida de ticket médio: kit, produto complementar e frete grátis a partir de um valor.',
    armadilha:
      'Subir itens por pedido com desconto no combo pode reduzir a margem total do pedido.',
    modelos: ['ecommerce', 'marketplace'],
  },

  /* ------------------------------------------------------- INDICAÇÃO (extras) */
  {
    id: 'convites-por-usuario',
    nome: 'Convites por usuário',
    sigla: null,
    categoria: 'indicacao',
    unidade: 'num',
    definicao: 'Quantos convites cada usuário envia, em média, por ciclo.',
    formula: 'Convites por usuário = Convites enviados ÷ Usuários ativos',
    comoMedir: 'Por coorte e por período do ciclo viral, nunca acumulado.',
    referencia:
      'É um dos dois fatores do fator K. Mexer nele costuma ser mais fácil do que mexer na conversão do convite.',
    armadilha:
      'Aumentar convites por usuário derrubando a conversão não muda o K — e desgasta a relação do usuário com seus contatos.',
    modelos: ['app', 'saas'],
  },
  {
    id: 'conversao-convite',
    nome: 'Conversão do convite',
    sigla: null,
    categoria: 'indicacao',
    unidade: 'pct',
    definicao: 'Percentual dos convites enviados que se transformam em novo usuário.',
    formula: 'Conversão = (Convites aceitos ÷ Convites enviados) × 100',
    comoMedir: 'Com link rastreável por pessoa que indicou.',
    referencia:
      'Conversão baixa costuma apontar atrito na página de destino do convite, não falta de interesse.',
    armadilha:
      'Contar como convite aceito quem já era usuário infla a métrica e distorce o fator K.',
    modelos: ['app', 'saas', 'ecommerce'],
  },

  /* ------------------------------------------------------ FINANCEIRO (extras) */
  {
    id: 'margem-bruta',
    nome: 'Margem bruta',
    sigla: null,
    categoria: 'financeiro',
    unidade: 'pct',
    definicao:
      'O que sobra da receita depois do custo direto de entregar o produto ou serviço.',
    formula: 'Margem bruta = ((Receita − custo de entrega) ÷ Receita) × 100',
    comoMedir:
      'Em software, inclua infraestrutura, suporte e taxas de pagamento. Em serviço, inclua as horas do time de entrega.',
    referencia:
      'É o multiplicador do LTV. Calcular LTV sem ela é o erro mais caro em growth.',
    armadilha:
      'Deixar suporte e infraestrutura de fora infla a margem e leva a pagar demais por cliente.',
    modelos: ['saas', 'ecommerce', 'servico', 'fintech'],
  },
  {
    id: 'custo-servir',
    nome: 'Custo de servir por cliente',
    sigla: null,
    categoria: 'financeiro',
    unidade: 'moeda',
    definicao:
      'Quanto custa manter um cliente em operação: suporte, infraestrutura e sucesso do cliente.',
    formula: 'Custo de servir = (Custos de operação e suporte) ÷ Clientes ativos',
    comoMedir: 'Por faixa de plano — clientes pequenos costumam custar quase o mesmo que grandes.',
    referencia:
      'Em planos de ticket baixo, o custo de servir pode consumir toda a margem sem que ninguém perceba.',
    armadilha:
      'Ignorar essa conta faz o plano de entrada parecer lucrativo quando ele está subsidiando a operação.',
    modelos: ['saas', 'fintech', 'servico'],
  },
  {
    id: 'runway',
    nome: 'Meses de caixa (runway)',
    sigla: null,
    categoria: 'financeiro',
    unidade: 'meses',
    definicao: 'Por quantos meses o caixa atual sustenta a operação no ritmo de queima atual.',
    formula: 'Runway = Caixa disponível ÷ Queima líquida mensal',
    comoMedir: 'Com a média de queima dos últimos 3 meses, não do último mês isolado.',
    referencia:
      'É o número que define quanto payback você pode tolerar: com caixa curto, payback longo é inviável mesmo com LTV/CAC bom.',
    armadilha:
      'Runway calculado com o melhor mês recente cria falsa segurança. Use a média e simule cenários.',
    modelos: ['saas', 'ecommerce', 'marketplace', 'fintech'],
  },
]

export const KPIS_POR_ID = Object.fromEntries(KPIS.map((k) => [k.id, k]))

export function kpisDaCategoria(categoriaId) {
  return KPIS.filter((k) => k.categoria === categoriaId)
}

export function kpisDoModelo(modeloId) {
  return KPIS.filter((k) => (k.modelos || []).includes(modeloId))
}

// Enriquece com o nome da categoria (usado pela busca).
KPIS.forEach((k) => {
  k.categoriaNome = CATEGORIAS_KPI.find((c) => c.id === k.categoria)?.nome || ''
})
