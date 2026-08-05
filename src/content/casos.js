/* ==========================================================================
   Growth OS — Casos de sucesso
   ------------------------------------------------------------------------
   REGRA DE INTEGRIDADE: numeros so aparecem quando foram divulgados
   publicamente pela propria empresa ou pela imprensa, sempre com a marcacao
   de origem e a epoca. Onde nao existe numero publico confiavel, o caso e
   descrito qualitativamente. Nada de metrica inventada.
   ========================================================================== */

export const ETAPAS_FUNIL = [
  { id: 'aquisicao', nome: 'Aquisição' },
  { id: 'ativacao', nome: 'Ativação' },
  { id: 'retencao', nome: 'Retenção' },
  { id: 'receita', nome: 'Receita' },
  { id: 'indicacao', nome: 'Indicação' },
]

export const MODELOS_NEGOCIO = [
  { id: 'saas', nome: 'SaaS / software' },
  { id: 'ecommerce', nome: 'E-commerce' },
  { id: 'marketplace', nome: 'Marketplace' },
  { id: 'app', nome: 'App / consumo' },
  { id: 'infoproduto', nome: 'Infoproduto / creator' },
  { id: 'servico', nome: 'Serviço / B2B' },
  { id: 'fintech', nome: 'Fintech' },
]

export const CASOS = [
  {
    id: 'dropbox-referral',
    empresa: 'Dropbox',
    titulo: 'O programa de indicação que virou manual',
    setor: 'Armazenamento em nuvem',
    pais: 'EUA',
    epoca: '2008–2010',
    modelos: ['saas'],
    etapaFunil: 'indicacao',
    canais: ['Indicação', 'Produto'],
    tags: ['referral', 'loop viral', 'freemium', 'ativação'],
    resumo:
      'Trocar verba de mídia por espaço de armazenamento transformou cada usuário em canal de aquisição.',
    contexto:
      'O Dropbox vendia algo difícil de explicar em anúncio: sincronização de arquivos que "simplesmente funciona". O custo por aquisição em busca paga era alto demais para um produto com plano gratuito — a empresa relatou que o CAC via anúncios chegava a superar em muito o valor do plano anual.',
    problema:
      'Como crescer sem depender de mídia paga em um produto de baixo ticket e com proposta de valor que só é entendida depois do uso?',
    hipotese:
      'Se o prêmio da indicação for o próprio produto (espaço extra), o custo marginal por novo usuário cai perto de zero e o incentivo fica alinhado com o uso: quem ganha espaço precisa usar mais o Dropbox.',
    acoes: [
      'Programa de indicação de mão dupla: quem convida e quem aceita ganham espaço extra (500 MB por indicação, com teto).',
      'Convite colocado dentro do fluxo do produto, não em campanha à parte — inclusive como passo do tour inicial.',
      'Integração com a agenda de contatos para reduzir o atrito de convidar.',
      'Vídeo explicativo na home, feito para a comunidade técnica, que resolvia o problema de "não dá para explicar o produto".',
    ],
    resultado:
      'Segundo apresentações públicas de Drew Houston (cofundador), a base saiu de cerca de 100 mil usuários em setembro de 2008 para 4 milhões em dezembro de 2009 — crescimento próximo de 3.900% em 15 meses — com as indicações respondendo por uma fatia relevante dos cadastros no período.',
    numeros: [
      { valor: '100 mil → 4 mi', rotulo: 'Usuários em 15 meses (set/2008 a dez/2009)' },
      { valor: '~3.900%', rotulo: 'Crescimento no período' },
      { valor: '500 MB', rotulo: 'Prêmio por indicação, para os dois lados' },
    ],
    principio:
      'O melhor prêmio de indicação é o próprio produto. Ele custa pouco, aprofunda o uso de quem recebe e atrai gente com o mesmo problema — em vez de caçadores de desconto.',
    aplicar: [
      'Pergunte: existe algo no meu produto que tem custo marginal baixo e valor percebido alto? (crédito, espaço, um mês extra, um recurso premium)',
      'Sempre premie os dois lados: só premiar quem indica gera convite; premiar os dois gera aceitação.',
      'Coloque o convite dentro do fluxo de uso, no momento em que a pessoa acabou de ter uma experiência boa — não em um banner no rodapé.',
      'Se o seu prêmio precisa ser dinheiro, atenção: você provavelmente está comprando um cliente que sai quando o incentivo acaba.',
    ],
    fonte:
      'Números divulgados por Drew Houston em apresentação pública ("Dropbox startup lessons learned", 2010) e amplamente reproduzidos pela imprensa de tecnologia.',
  },

  {
    id: 'airbnb-craigslist',
    empresa: 'Airbnb',
    titulo: 'Pegar carona no público de outra plataforma',
    setor: 'Marketplace de hospedagem',
    pais: 'EUA',
    epoca: '2010–2012',
    modelos: ['marketplace'],
    etapaFunil: 'aquisicao',
    canais: ['Integração', 'Parceria'],
    tags: ['marketplace', 'cold start', 'aquisição', 'integração'],
    resumo:
      'Sem base de anfitriões, o Airbnb foi buscar onde eles já estavam anunciando: o Craigslist.',
    contexto:
      'Todo marketplace enfrenta o problema do ovo e da galinha: sem anfitriões não há hóspedes, e sem hóspedes os anfitriões não aparecem. O Craigslist já concentrava milhões de pessoas anunciando quartos nos EUA.',
    problema:
      'Como conseguir os primeiros milhares de anúncios e a primeira demanda ao mesmo tempo, sem verba de mídia?',
    hipotese:
      'Se o anfitrião puder republicar o anúncio do Airbnb no Craigslist com um clique, ele leva a própria audiência do Craigslist para dentro do Airbnb — e descobre que a experiência do Airbnb é melhor.',
    acoes: [
      'Construíram uma integração que permitia ao anfitrião publicar o anúncio do Airbnb no Craigslist em poucos cliques, com o link de volta.',
      'Envio de mensagens para quem já anunciava no Craigslist, convidando a listar também no Airbnb.',
      'O anúncio republicado exibia fotos e formatação melhores, criando contraste favorável ao Airbnb.',
    ],
    resultado:
      'A tática é reconhecida publicamente como um dos motores dos primeiros anos de oferta do Airbnb. Não há número oficial divulgado pela empresa isolando o efeito, e a integração foi descontinuada quando o Craigslist mudou seus termos — o que é parte da lição.',
    numeros: [],
    principio:
      'Quando você não tem público, vá até onde ele já se reuniu. Plataformas grandes com experiência ruim são as melhores fontes de usuários iniciais — mas essa porta sempre fecha.',
    aplicar: [
      'Liste onde seu cliente ideal já está reunido hoje: grupos, marketplaces, fóruns, diretórios, planilhas compartilhadas.',
      'Pergunte: existe uma integração, exportação ou atalho que torne trivial para ele levar o conteúdo dele para você?',
      'Trate esses canais como aceleradores temporários, nunca como estratégia permanente — o dono da plataforma sempre fecha a torneira.',
      'Respeite os termos de uso da plataforma de origem: canais construídos em zona cinzenta cobram a conta depois.',
    ],
    fonte:
      'Caso documentado por Andrew Chen e amplamente reportado pela imprensa de tecnologia; sem números oficiais da empresa isolando o efeito.',
  },

  {
    id: 'airbnb-fotografia',
    empresa: 'Airbnb',
    titulo: 'A solução que não escalava — e por isso funcionou',
    setor: 'Marketplace de hospedagem',
    pais: 'EUA',
    epoca: '2009–2012',
    modelos: ['marketplace'],
    etapaFunil: 'ativacao',
    canais: ['Produto', 'Operação'],
    tags: ['marketplace', 'oferta', 'qualidade', 'conversão'],
    resumo:
      'Os fundadores alugaram uma câmera e foram fotografar apartamentos à mão para descobrir por que os anúncios não convertiam.',
    contexto:
      'Nova York tinha anúncios no Airbnb, mas as reservas não aconteciam. Em vez de olhar só o painel, os fundadores foram até os anfitriões.',
    problema:
      'Por que anúncios existentes em uma cidade com demanda evidente não geravam reservas?',
    hipotese:
      'As fotos ruins tiradas pelos próprios anfitriões impediam a decisão de reserva. Se as fotos forem profissionais, a conversão do anúncio sobe.',
    acoes: [
      'Os fundadores alugaram uma câmera profissional e foram, pessoalmente, fotografar apartamentos em Nova York.',
      'Com o resultado positivo, criaram um programa estruturado de fotógrafos profissionais gratuito para anfitriões.',
      'Depois, transformaram fotografia em parte do padrão de qualidade da plataforma.',
    ],
    resultado:
      'A empresa relata publicamente que os anúncios com fotografia profissional passaram a ter desempenho substancialmente superior aos demais, e o programa de fotógrafos foi expandido para diversas cidades. Os percentuais que circulam na internet variam bastante entre fontes; o efeito direcional, esse sim, é consenso.',
    numeros: [],
    principio:
      'Faça coisas que não escalam para descobrir o que escala. O trabalho manual é um instrumento de diagnóstico barato — depois você automatiza o que provou funcionar.',
    aplicar: [
      'Antes de construir automação, faça o processo à mão para 10 clientes e observe onde o valor realmente aparece.',
      'Se a conversão é baixa e você não sabe por quê, vá até o cliente. O painel mostra onde as pessoas somem; só a conversa mostra o porquê.',
      'Em marketplaces, a qualidade da oferta costuma ser mais determinante que a quantidade.',
    ],
    fonte:
      'Relatos públicos dos fundadores (Brian Chesky e Joe Gebbia) em entrevistas e no ensaio "Do Things That Don\'t Scale", de Paul Graham (2013).',
  },

  {
    id: 'hotmail-assinatura',
    empresa: 'Hotmail',
    titulo: 'A assinatura no rodapé que criou o marketing viral',
    setor: 'E-mail',
    pais: 'EUA',
    epoca: '1996–1997',
    modelos: ['app'],
    etapaFunil: 'indicacao',
    canais: ['Produto'],
    tags: ['viral', 'loop', 'produto como canal', 'clássico'],
    resumo:
      'Uma linha automática no fim de cada e-mail transformou toda mensagem enviada em anúncio.',
    contexto:
      'O Hotmail era um dos primeiros serviços de e-mail gratuito na web, com verba de marketing muito limitada frente aos concorrentes.',
    problema:
      'Como divulgar um produto de consumo em massa sem orçamento para mídia?',
    hipotese:
      'Se cada e-mail enviado carregar um convite, o próprio uso do produto vira distribuição — e o custo por novo usuário tende a zero.',
    acoes: [
      'Adicionaram a frase "PS: I love you. Get your free e-mail at Hotmail" ao rodapé de todas as mensagens enviadas.',
      'O link levava direto para o cadastro, com um fluxo curto.',
      'O convite chegava pelo canal de maior confiança possível: um e-mail de alguém conhecido.',
    ],
    resultado:
      'É amplamente reportado que o serviço alcançou cerca de 12 milhões de usuários em aproximadamente 18 meses, número expressivo para a base de internautas da época, e foi vendido à Microsoft em 1997.',
    numeros: [
      { valor: '~12 milhões', rotulo: 'Usuários em ~18 meses (reportado)' },
      { valor: '1 linha', rotulo: 'Tamanho da mudança no produto' },
    ],
    principio:
      'O melhor canal de distribuição costuma estar dentro do próprio produto. Pergunte o que seus usuários já enviam para outras pessoas — e coloque o convite ali.',
    aplicar: [
      'Mapeie tudo que o seu usuário compartilha externamente: relatórios, propostas, links, recibos, agendamentos, fotos.',
      'Coloque uma assinatura discreta e útil nesses artefatos, com um caminho claro de cadastro.',
      'Meça: quantos convites cada usuário gera e qual a conversão do convite — é o seu fator K.',
      'Cuidado com o exagero: marca d\'água agressiva em contexto profissional pode reduzir o compartilhamento em vez de aumentar.',
    ],
    fonte:
      'Caso clássico documentado por Steve Jurvetson e Tim Draper (investidores da empresa), que cunharam o termo "marketing viral"; números amplamente reproduzidos pela imprensa.',
  },

  {
    id: 'facebook-7-amigos',
    empresa: 'Facebook',
    titulo: '7 amigos em 10 dias: achar o número mágico da ativação',
    setor: 'Rede social',
    pais: 'EUA',
    epoca: '2008–2012',
    modelos: ['app'],
    etapaFunil: 'ativacao',
    canais: ['Produto'],
    tags: ['ativação', 'aha moment', 'dados', 'onboarding'],
    resumo:
      'O time de growth encontrou o comportamento que previa retenção e reorganizou o produto inteiro em volta dele.',
    contexto:
      'Com o crescimento acelerado, o time de growth precisava de um alvo único e acionável em vez de dezenas de métricas de engajamento.',
    problema:
      'Qual comportamento na primeira semana determina se o usuário permanece ou abandona?',
    hipotese:
      'Existe um limiar de conexões sociais a partir do qual a rede passa a ter valor próprio e o usuário retorna sozinho, sem precisar de estímulo externo.',
    acoes: [
      'Análise comparativa entre usuários retidos e evadidos para encontrar comportamentos que separassem os grupos.',
      'Identificação de um limiar de amigos conectados em um período curto como forte preditor de retenção.',
      'Reorganização do onboarding e das notificações para levar o usuário a esse limiar o mais rápido possível — importação de contatos, sugestões de amizade, lembretes.',
    ],
    resultado:
      'A métrica "7 amigos em 10 dias" ficou conhecida publicamente como o alvo de ativação do time de growth do Facebook no período. Executivos da empresa já apontaram que o número virou lenda simplificada demais — a lição metodológica, porém, permanece válida.',
    numeros: [
      { valor: '7 amigos / 10 dias', rotulo: 'Limiar de ativação amplamente reportado' },
    ],
    principio:
      'Encontre o comportamento que separa quem fica de quem sai, transforme em meta numérica e redesenhe o onboarding inteiro para levar o usuário até lá.',
    aplicar: [
      'Separe clientes retidos há 6+ meses de clientes que saíram no primeiro mês.',
      'Procure ações da primeira semana presentes em quase todos do primeiro grupo e raras no segundo.',
      'Teste o limiar: 3, 5, 7? Qual valor maximiza a diferença de retenção entre quem passou e quem não passou.',
      'Cuidado com correlação x causa: leve pessoas até o comportamento e verifique se a retenção sobe. Se não subir, era só correlação.',
    ],
    fonte:
      'Amplamente reportado por Chamath Palihapitiya (ex-VP de growth) em entrevistas públicas; a própria empresa já relativizou a precisão do número.',
  },

  {
    id: 'slack-2000-mensagens',
    empresa: 'Slack',
    titulo: '2.000 mensagens: o ponto sem volta de um time',
    setor: 'Software de colaboração',
    pais: 'EUA',
    epoca: '2014–2016',
    modelos: ['saas'],
    etapaFunil: 'ativacao',
    canais: ['Produto', 'Indicação'],
    tags: ['ativação', 'b2b', 'aha moment', 'plg'],
    resumo:
      'A unidade de ativação não era o usuário: era o time inteiro, medido por mensagens trocadas.',
    contexto:
      'O Slack cresceu por adoção de baixo para cima: um time começa a usar e a ferramenta se espalha pela empresa. Medir usuários individuais dava um sinal fraco.',
    problema:
      'Qual sinal indica que um time adotou de verdade a ferramenta e não vai voltar atrás?',
    hipotese:
      'Existe um volume de mensagens trocadas a partir do qual o histórico da equipe se torna valioso demais para ser abandonado — o custo de sair passa a ser alto.',
    acoes: [
      'Definiram a equipe (não o usuário) como unidade de análise de ativação.',
      'Identificaram um patamar em torno de 2.000 mensagens trocadas como marco de adoção consolidada.',
      'Direcionaram onboarding, integrações e time de sucesso do cliente para levar equipes novas a cruzar esse patamar rápido.',
    ],
    resultado:
      'O marco de 2.000 mensagens foi citado publicamente por executivos da empresa como o ponto a partir do qual a probabilidade de a equipe continuar usando ficava muito alta. A empresa não divulgou a taxa exata associada.',
    numeros: [
      { valor: '2.000 mensagens', rotulo: 'Marco de adoção por equipe (citado publicamente)' },
    ],
    principio:
      'Em produtos B2B colaborativos, a unidade de ativação raramente é o indivíduo. Meça a conta, o time ou a empresa — é o nível em que a decisão de continuar é tomada.',
    aplicar: [
      'Defina qual é a sua unidade de decisão: usuário, equipe, empresa ou família.',
      'Meça a ativação nessa unidade, não no indivíduo.',
      'Procure o marco de acúmulo (dados, histórico, integrações) que torna a saída custosa.',
      'Acelere a chegada a esse marco com onboarding assistido nas primeiras semanas.',
    ],
    fonte:
      'Citado por executivos do Slack em entrevistas públicas, incluindo declarações de Stewart Butterfield e materiais de investidores.',
  },

  {
    id: 'superhuman-pmf',
    empresa: 'Superhuman',
    titulo: 'Transformar product-market fit em número que se persegue',
    setor: 'Software de e-mail',
    pais: 'EUA',
    epoca: '2017–2019',
    modelos: ['saas'],
    etapaFunil: 'retencao',
    canais: ['Produto', 'Pesquisa'],
    tags: ['pmf', 'pesquisa', 'segmentação', 'produto'],
    resumo:
      'Em vez de tratar PMF como sensação, o fundador criou um processo mensurável e repetível para melhorá-lo.',
    contexto:
      'A empresa construía um cliente de e-mail premium e precisava saber se estava pronta para escalar — sem depender do instinto do fundador.',
    problema:
      'Como medir product-market fit de forma contínua e, principalmente, o que fazer quando o resultado é baixo?',
    hipotese:
      'Aplicando a pergunta de Sean Ellis e focando exclusivamente no segmento que responde "muito decepcionado", é possível mover o indicador de forma deliberada.',
    acoes: [
      'Enviaram a pergunta "como você se sentiria se não pudesse mais usar o produto?" a usuários ativos.',
      'Segmentaram os "muito decepcionados" e descreveram esse perfil em detalhe.',
      'Passaram a construir roadmap ouvindo apenas esse segmento — ignorando deliberadamente os pedidos de quem não ficaria decepcionado.',
      'Repetiram a medição em ciclos para acompanhar a evolução do indicador.',
    ],
    resultado:
      'Rahul Vohra, fundador, relatou publicamente no First Round Review que o percentual de "muito decepcionado" saiu de 22% para 58% ao longo do processo.',
    numeros: [
      { valor: '22% → 58%', rotulo: '"Muito decepcionado" (reportado pelo fundador)' },
      { valor: '40%', rotulo: 'Referência de PMF proposta por Sean Ellis' },
    ],
    principio:
      'PMF é mensurável e melhorável. O caminho quase sempre passa por estreitar o público — atender melhor quem já ama, em vez de agradar quem é indiferente.',
    aplicar: [
      'Rode a pesquisa com quem usou o produto pelo menos 2 vezes nas últimas 2 semanas; busque 40+ respostas.',
      'Separe os "muito decepcionados" e descreva cargo, empresa, problema e forma de uso.',
      'Construa o próximo trimestre de roadmap ouvindo só esse grupo.',
      'Refaça a medição a cada 6 a 8 semanas e acompanhe a curva.',
    ],
    fonte:
      'Rahul Vohra, "How Superhuman Built an Engine to Find Product-Market Fit", First Round Review (2018).',
  },

  {
    id: 'duolingo-streaks',
    empresa: 'Duolingo',
    titulo: 'Gamificação levada a sério como sistema de retenção',
    setor: 'Educação / app',
    pais: 'EUA',
    epoca: '2018–2024',
    modelos: ['app', 'infoproduto'],
    etapaFunil: 'retencao',
    canais: ['Produto', 'Notificações'],
    tags: ['retenção', 'hábito', 'gamificação', 'notificações'],
    resumo:
      'Sequências diárias, lembretes e mecânicas sociais transformaram estudo de idioma em rotina diária.',
    contexto:
      'Aprender idioma é uma intenção que quase todo mundo abandona. O desafio central do produto não é ensinar: é fazer a pessoa voltar amanhã.',
    problema:
      'Como sustentar o uso diário de um produto cuja recompensa (falar outra língua) só chega meses depois?',
    hipotese:
      'Se o produto criar recompensas de curtíssimo prazo e um custo psicológico de interromper a rotina, o usuário volta mesmo sem sentir progresso imediato.',
    acoes: [
      'Sequência diária (streak) com destaque visual forte e a possibilidade de proteger a sequência.',
      'Notificações com timing e conteúdo testados exaustivamente, incluindo variações de tom.',
      'Ligas e placares que introduzem competição social semanal.',
      'Metas diárias curtas, ajustáveis ao nível de compromisso do usuário.',
    ],
    resultado:
      'A empresa passou a divulgar em seus relatórios públicos de resultados um crescimento consistente de usuários ativos diários, atribuindo publicamente parte relevante do desempenho às mecânicas de engajamento e ao trabalho de experimentação contínua.',
    numeros: [],
    principio:
      'Quando a recompensa real do produto é distante, você precisa construir recompensas intermediárias. Retenção em produtos de hábito é engenharia, não sorte.',
    aplicar: [
      'Identifique a recompensa distante do seu produto e crie um marcador de progresso visível no curto prazo.',
      'Dê ao usuário algo que ele não queira perder (sequência, histórico, status) — a aversão à perda é mais forte que o desejo de ganho.',
      'Teste notificações como se fossem anúncios: horário, texto e frequência mudam o resultado drasticamente.',
      'Ética conta: mecânicas que geram culpa excessiva aumentam desinstalação. Acompanhe a contra-métrica.',
    ],
    fonte:
      'Relatórios públicos de resultados da empresa e materiais divulgados por seu time de produto e growth.',
  },

  {
    id: 'canva-templates-seo',
    empresa: 'Canva',
    titulo: 'Templates como motor de SEO e de ativação ao mesmo tempo',
    setor: 'Design / SaaS',
    pais: 'Austrália',
    epoca: '2014–2024',
    modelos: ['saas'],
    etapaFunil: 'aquisicao',
    canais: ['SEO', 'Produto'],
    tags: ['seo programático', 'freemium', 'loop de conteúdo', 'ativação'],
    resumo:
      'Milhares de páginas de template capturam busca de intenção específica e entregam o usuário direto no editor.',
    contexto:
      'Ferramentas de design profissional eram caras e difíceis. Existia enorme demanda de busca por "modelo de convite", "template de currículo", "post para Instagram".',
    problema:
      'Como capturar demanda de busca extremamente pulverizada e converter em uso do produto sem fricção?',
    hipotese:
      'Se cada tipo de peça tiver sua própria página otimizada, com o template pronto e um clique para editar, a busca orgânica vira canal de aquisição e ativação simultaneamente.',
    acoes: [
      'Criação de milhares de páginas de destino, uma por tipo de template e caso de uso.',
      'O clique na página leva direto ao editor com o template carregado — sem cadastro obrigatório antes de experimentar.',
      'Templates criados pela comunidade e por parceiros ampliam continuamente o acervo (e o número de páginas).',
      'Modelo freemium: a pessoa cria a peça e só encontra o paywall em recursos avançados.',
    ],
    resultado:
      'A empresa divulgou publicamente marcos de mais de 100 milhões de usuários ativos mensais (2023) e valuation multibilionário, com o tráfego orgânico reconhecido no mercado como um de seus principais motores de aquisição.',
    numeros: [
      { valor: '100 mi+', rotulo: 'Usuários ativos mensais divulgados (2023)' },
    ],
    principio:
      'SEO programático funciona quando cada página resolve uma intenção específica E o produto entrega o valor na mesma sessão. Página que só descreve não converte.',
    aplicar: [
      'Liste as variações de intenção do seu mercado: "para [público]", "de [categoria]", "em [cidade]", "para [ocasião]".',
      'Crie uma página por variação, com conteúdo genuinamente útil — não apenas o mesmo texto com a palavra trocada.',
      'Entregue valor antes do cadastro. Pedir e-mail antes de mostrar o produto mata a conversão do tráfego frio.',
      'Se possível, faça o usuário gerar conteúdo que vira nova página: o acervo cresce sozinho.',
    ],
    fonte:
      'Marcos de usuários divulgados publicamente pela empresa; papel do orgânico amplamente analisado por ferramentas de mercado.',
  },

  {
    id: 'zapier-seo-programatico',
    empresa: 'Zapier',
    titulo: 'Uma página para cada par de integrações',
    setor: 'Automação / SaaS',
    pais: 'EUA',
    epoca: '2013–2020',
    modelos: ['saas'],
    etapaFunil: 'aquisicao',
    canais: ['SEO', 'Parceria'],
    tags: ['seo programático', 'long tail', 'parcerias', 'b2b'],
    resumo:
      'Combinar N aplicativos gerou milhares de páginas de altíssima intenção de busca.',
    contexto:
      'O Zapier conecta aplicativos entre si. Cada usuário procurava algo hiperespecífico: "como conectar Gmail ao Trello".',
    problema:
      'Como aparecer para milhares de buscas diferentes, todas de baixo volume individual, mas de intenção altíssima?',
    hipotese:
      'Se existir uma página para cada aplicativo e para cada par de aplicativos, a soma da cauda longa supera qualquer termo de cabeça — e quem busca assim já está pronto para usar.',
    acoes: [
      'Geração programática de páginas por aplicativo e por combinação de aplicativos.',
      'Cada página traz casos de uso reais e modelos prontos de automação ("zaps") para começar em um clique.',
      'Parcerias com os próprios aplicativos integrados, que também divulgam a conexão para suas bases.',
      'Conteúdo editorial de apoio para os termos de maior volume.',
    ],
    resultado:
      'A estratégia é reconhecida como um dos casos mais estudados de SEO programático em B2B, com a empresa chegando a operar dezenas de milhares de páginas indexadas e alcançando avaliação bilionária com aquisição majoritariamente não paga.',
    numeros: [],
    principio:
      'Cauda longa vence cabeça quando a intenção é alta. Mil buscas de 10 acessos com intenção de compra valem mais que uma de 10 mil acessos curiosos.',
    aplicar: [
      'Encontre as duas dimensões que se combinam no seu mercado: produto × cidade, cargo × ferramenta, problema × setor.',
      'Só gere a página se ela puder ser genuinamente útil. Página vazia gerada em massa é penalizada e queima domínio.',
      'Coloque a ação principal na própria página — modelo pronto, calculadora, orçamento.',
      'Aproveite o efeito de parceria: quem está do outro lado da combinação costuma ter interesse em divulgar também.',
    ],
    fonte:
      'Estratégia amplamente documentada em análises públicas de SEO e em entrevistas do time da empresa.',
  },

  {
    id: 'hubspot-ferramenta-gratuita',
    empresa: 'HubSpot',
    titulo: 'Ferramenta gratuita como isca de topo de funil',
    setor: 'SaaS de marketing',
    pais: 'EUA',
    epoca: '2007–2015',
    modelos: ['saas'],
    etapaFunil: 'aquisicao',
    canais: ['Conteúdo', 'Ferramenta gratuita'],
    tags: ['inbound', 'conteúdo', 'lead magnet', 'b2b'],
    resumo:
      'Um avaliador de sites gratuito gerou centenas de milhares de leads qualificados e ancorou toda a estratégia de inbound.',
    contexto:
      'A empresa vendia software de marketing para pequenas e médias empresas e precisava educar o mercado sobre um conceito novo — inbound marketing — enquanto gerava demanda.',
    problema:
      'Como gerar volume alto de leads qualificados em um mercado que ainda não sabia que tinha o problema?',
    hipotese:
      'Se oferecermos um diagnóstico gratuito e instantâneo do site da própria empresa, o visitante descobre o problema sozinho — e quem descobre um problema busca a solução.',
    acoes: [
      'Lançamento do Website Grader: a pessoa digita a URL e recebe uma nota com pontos de melhoria.',
      'O relatório mostra problemas reais e sugere o caminho — que leva naturalmente ao produto.',
      'Produção massiva de conteúdo educativo em blog, com certificações gratuitas em academia própria.',
      'Camada gratuita do CRM criada depois, ampliando a lógica para dentro do produto.',
    ],
    resultado:
      'A empresa divulgou publicamente que o Website Grader analisou milhões de sites, tornando-se uma de suas maiores fontes históricas de geração de leads, e é hoje uma companhia de capital aberto com receita anual na casa dos bilhões de dólares.',
    numeros: [
      { valor: 'Milhões de sites', rotulo: 'Analisados pela ferramenta (divulgado pela empresa)' },
    ],
    principio:
      'A melhor isca não é um e-book: é uma ferramenta que dá um diagnóstico personalizado. Ela prova competência e cria consciência do problema no mesmo minuto.',
    aplicar: [
      'Pergunte: que diagnóstico eu consigo dar em 30 segundos que meu cliente pagaria para receber?',
      'Entregue valor real antes de pedir o e-mail — ou peça o e-mail apenas para o relatório completo.',
      'Torne o resultado compartilhável: nota, selo, comparação com o mercado.',
      'Conecte o resultado ao produto de forma honesta: mostre o problema, ofereça o caminho, não force.',
    ],
    fonte:
      'Dados divulgados publicamente pela HubSpot em materiais institucionais e relatórios a investidores.',
  },

  {
    id: 'notion-templates',
    empresa: 'Notion',
    titulo: 'Comunidade de criadores como força de vendas',
    setor: 'SaaS de produtividade',
    pais: 'EUA',
    epoca: '2019–2023',
    modelos: ['saas'],
    etapaFunil: 'aquisicao',
    canais: ['Comunidade', 'Conteúdo', 'Indicação'],
    tags: ['comunidade', 'templates', 'creators', 'loop de conteúdo'],
    resumo:
      'Em vez de contratar vendedores, a empresa deu ferramentas e palco para quem já amava o produto.',
    contexto:
      'O Notion é flexível demais para ser explicado em uma frase — a tela em branco é ao mesmo tempo seu poder e sua maior barreira de ativação.',
    problema:
      'Como mostrar o valor de um produto que faz "qualquer coisa", sem afundar o usuário novo na tela em branco?',
    hipotese:
      'Se os próprios usuários criarem e publicarem modelos prontos, cada modelo vira ao mesmo tempo material de aquisição, prova social e atalho de ativação.',
    acoes: [
      'Compartilhamento público de páginas com um clique, transformando qualquer documento em página indexável.',
      'Galeria oficial de templates e programa de embaixadores para a comunidade.',
      'Apoio a criadores que passaram a vender templates próprios — construindo economia em volta do produto.',
      'Plano gratuito generoso para uso pessoal, permitindo que o hábito nasça antes da cobrança.',
    ],
    resultado:
      'A empresa divulgou publicamente marcos de dezenas de milhões de usuários e valuation de US$ 10 bilhões (rodada de 2021), com aquisição fortemente ancorada em comunidade e conteúdo em vez de vendas tradicionais.',
    numeros: [
      { valor: 'US$ 10 bi', rotulo: 'Valuation na rodada de 2021 (divulgado)' },
    ],
    principio:
      'Quando o produto é flexível demais, templates são o antídoto: eles transformam possibilidade abstrata em resultado concreto em 30 segundos.',
    aplicar: [
      'Crie modelos prontos para os 5 casos de uso mais comuns do seu produto e coloque-os no onboarding.',
      'Permita que usuários publiquem e compartilhem suas configurações — cada compartilhamento é aquisição gratuita.',
      'Identifique seus 20 maiores fãs e dê a eles acesso antecipado, palco e reconhecimento. Custa pouco e rende muito.',
      'Meça quantos usuários novos chegam por conteúdo de terceiros: é o sinal de que o loop está girando.',
    ],
    fonte:
      'Marcos de valuation e usuários divulgados publicamente pela empresa e reportados pela imprensa de negócios.',
  },

  {
    id: 'figma-multiplayer',
    empresa: 'Figma',
    titulo: 'Colaboração em tempo real como loop de aquisição',
    setor: 'Design / SaaS',
    pais: 'EUA',
    epoca: '2016–2022',
    modelos: ['saas'],
    etapaFunil: 'indicacao',
    canais: ['Produto'],
    tags: ['plg', 'loop viral', 'colaboração', 'b2b'],
    resumo:
      'Compartilhar um link de arquivo trazia colegas para dentro do produto sem nenhuma ação de marketing.',
    contexto:
      'Ferramentas de design eram instaladas no computador e os arquivos circulavam por e-mail. Quem não tinha a licença não conseguia nem abrir.',
    problema:
      'Como crescer em um mercado dominado por um incumbente com décadas de vantagem?',
    hipotese:
      'Se o arquivo viver no navegador e o link funcionar para qualquer pessoa, todo compartilhamento leva um não usuário para dentro do produto — e a colaboração vira o motivo da troca.',
    acoes: [
      'Produto inteiro no navegador, sem instalação, com edição simultânea de várias pessoas.',
      'Link de compartilhamento que abre para qualquer um, inclusive quem não tem conta, no modo de visualização e comentário.',
      'Comentários dentro do arquivo trouxeram para o produto perfis que não eram designers: produto, engenharia, marketing.',
      'Plano gratuito robusto, com cobrança apenas em times maiores.',
    ],
    resultado:
      'A empresa foi objeto de proposta de aquisição pela Adobe por cerca de US$ 20 bilhões em 2022 (acordo posteriormente encerrado por questões regulatórias) e abriu capital em 2025, com adoção construída majoritariamente de baixo para cima.',
    numeros: [
      { valor: 'US$ 20 bi', rotulo: 'Valor da proposta da Adobe em 2022 (reportado)' },
    ],
    principio:
      'O loop viral mais forte não é o convite: é a dependência funcional. Quando o valor do produto exige outra pessoa, o convite acontece sem campanha.',
    aplicar: [
      'Pergunte: existe algum momento em que meu usuário precisa de outra pessoa para concluir o trabalho?',
      'Torne trivial trazer essa pessoa: link aberto, sem cadastro obrigatório, com permissão limitada.',
      'Deixe o convidado experimentar valor antes de pedir conta — a conta vem quando ele quiser editar.',
      'Meça a taxa de conversão de convidado em usuário ativo: é o coração do loop.',
    ],
    fonte:
      'Valor da proposta de aquisição amplamente reportado pela imprensa de negócios em setembro de 2022.',
  },

  {
    id: 'calendly-viralidade-embutida',
    empresa: 'Calendly',
    titulo: 'Todo uso do produto é um anúncio para outra pessoa',
    setor: 'SaaS de agendamento',
    pais: 'EUA',
    epoca: '2016–2022',
    modelos: ['saas'],
    etapaFunil: 'indicacao',
    canais: ['Produto'],
    tags: ['loop viral', 'plg', 'b2b', 'produto como canal'],
    resumo:
      'O produto só cumpre sua função quando é exposto a um não usuário — a distribuição está embutida no uso.',
    contexto:
      'Marcar reunião por e-mail consome várias mensagens de ida e volta. O Calendly resolve isso com um link de disponibilidade.',
    problema:
      'Como crescer um SaaS de baixo ticket sem uma operação cara de vendas ou mídia?',
    hipotese:
      'Cada vez que um usuário envia o link, um não usuário vê o produto funcionando e resolvendo um problema que ele também tem.',
    acoes: [
      'O uso central do produto é enviar o link para alguém de fora — a exposição é obrigatória, não opcional.',
      'Marca discreta na página de agendamento no plano gratuito.',
      'Plano gratuito funcional o bastante para uso profissional real.',
      'Integrações com calendário e videoconferência que reduzem o atrito de adoção.',
    ],
    resultado:
      'A empresa divulgou publicamente ARR na casa das centenas de milhões de dólares e recebeu aporte com avaliação de US$ 3 bilhões em 2021, com crescimento fortemente apoiado nesse mecanismo.',
    numeros: [
      { valor: 'US$ 3 bi', rotulo: 'Valuation na rodada de 2021 (divulgado)' },
    ],
    principio:
      'A viralidade mais eficiente é a que não pede nada ao usuário. Se usar o produto já expõe o produto, você não precisa de programa de indicação.',
    aplicar: [
      'Mapeie os artefatos que seu usuário envia para fora: proposta, link, relatório, recibo, convite, agendamento.',
      'Torne esses artefatos bonitos, úteis e identificáveis — eles são sua vitrine.',
      'No plano gratuito, uma marca discreta é justa e converte. No plano pago, deixe removê-la.',
      'Meça: de cada 100 pessoas que recebem o artefato, quantas viram usuárias?',
    ],
    fonte:
      'Valuation e faixa de ARR divulgados publicamente pela empresa e reportados pela imprensa em 2021.',
  },

  {
    id: 'netflix-thumbnails',
    empresa: 'Netflix',
    titulo: 'Testar a capa: personalização como alavanca de engajamento',
    setor: 'Streaming',
    pais: 'EUA',
    epoca: '2014–2018',
    modelos: ['app'],
    etapaFunil: 'retencao',
    canais: ['Produto'],
    tags: ['experimentação', 'personalização', 'retenção', 'teste a/b'],
    resumo:
      'A imagem que representa um título muda por perfil de usuário — e essa escolha altera de forma mensurável quem assiste.',
    contexto:
      'Com catálogo enorme, a decisão do usuário acontece em segundos de navegação. A empresa identificou que a arte de capa é o elemento de maior peso nessa decisão.',
    problema:
      'Como aumentar a chance de o usuário encontrar algo que ele goste antes de desistir e fechar o app?',
    hipotese:
      'Diferentes pessoas respondem a diferentes elementos visuais. Se a capa for escolhida por algoritmo conforme o histórico do perfil, a taxa de início de reprodução aumenta.',
    acoes: [
      'Geração de múltiplas variações de arte para cada título.',
      'Testes A/B em larga escala para medir qual imagem gera mais reproduções, por segmento.',
      'Personalização algorítmica da capa exibida conforme o histórico do perfil.',
      'Cultura de experimentação documentada publicamente no blog de tecnologia da empresa.',
    ],
    resultado:
      'A empresa publicou em seu blog de engenharia que a seleção de arte por evidência produz ganhos consistentes e mensuráveis em engajamento, sem divulgar o percentual agregado consolidado.',
    numeros: [],
    principio:
      'Elementos que parecem "detalhe de design" costumam ser as maiores alavancas de conversão. A única forma de saber é testar — a intuição erra sistematicamente aqui.',
    aplicar: [
      'Identifique o elemento visual que precede a decisão no seu funil: foto do produto, thumbnail, primeira tela.',
      'Crie 3 a 5 variações genuinamente diferentes (não versões da mesma ideia) e teste.',
      'Se você tem volume, personalize por segmento em vez de escolher um vencedor único.',
      'Registre o aprendizado sobre o que funciona por tipo de conteúdo — ele se acumula.',
    ],
    fonte:
      'Netflix Technology Blog, publicações sobre seleção de artwork e experimentação (2016–2018).',
  },

  {
    id: 'booking-experimentacao',
    empresa: 'Booking.com',
    titulo: 'Cultura de experimentação em escala industrial',
    setor: 'Viagens / marketplace',
    pais: 'Holanda',
    epoca: '2010–2020',
    modelos: ['marketplace'],
    etapaFunil: 'receita',
    canais: ['Produto'],
    tags: ['experimentação', 'cultura', 'teste a/b', 'processo'],
    resumo:
      'Qualquer funcionário pode lançar um teste em produção — sem pedir autorização.',
    contexto:
      'A empresa construiu uma das maiores infraestruturas de experimentação do mundo, com milhares de testes rodando simultaneamente.',
    problema:
      'Como manter velocidade de aprendizado alta em uma organização grande, sem que a hierarquia vire gargalo?',
    hipotese:
      'Se qualquer pessoa puder testar sem aprovação, e o sistema proteger automaticamente contra danos, o volume de aprendizado cresce muito além do que um comitê central conseguiria produzir.',
    acoes: [
      'Plataforma interna de experimentação que qualquer funcionário pode usar.',
      'Democratização da decisão: o teste, não o cargo mais sênior, decide.',
      'Salvaguardas automáticas que interrompem experimentos com efeito negativo relevante.',
      'Registro de todos os experimentos, incluindo os que falharam, formando memória organizacional.',
    ],
    resultado:
      'Executivos e engenheiros da empresa relataram publicamente a operação de mais de mil experimentos simultâneos, com a cultura de testes apontada como diferencial competitivo central do negócio.',
    numeros: [
      { valor: '1.000+', rotulo: 'Experimentos simultâneos relatados publicamente' },
    ],
    principio:
      'Velocidade de aprendizado é vantagem competitiva. Ela vem de remover aprovações do caminho, não de ter pessoas mais inteligentes.',
    aplicar: [
      'Reduza o número de pessoas que precisam aprovar um teste. Idealmente: uma.',
      'Defina limites claros do que pode ser testado sem aprovação (o "campo de jogo") e libere dentro dele.',
      'Crie salvaguardas: interrupção automática se a métrica principal cair além de um limite.',
      'Registre todos os testes, principalmente os perdedores. Eles evitam retrabalho por anos.',
    ],
    fonte:
      'Relatos públicos de líderes de produto e engenharia da Booking.com em conferências e publicações do setor.',
  },

  {
    id: 'spotify-wrapped',
    empresa: 'Spotify',
    titulo: 'Wrapped: transformar dado do usuário em campanha anual',
    setor: 'Streaming de música',
    pais: 'Suécia',
    epoca: '2016–2024',
    modelos: ['app'],
    etapaFunil: 'indicacao',
    canais: ['Produto', 'Redes sociais'],
    tags: ['viral', 'dados', 'campanha', 'compartilhamento'],
    resumo:
      'Os dados que o produto já tinha viraram um retrato pessoal que milhões de pessoas compartilham espontaneamente todo ano.',
    contexto:
      'A empresa acumula um histórico riquíssimo de escuta de cada usuário — um ativo normalmente invisível para quem usa.',
    problema:
      'Como gerar um pico de aquisição e de conversa sobre a marca sem depender de mídia paga?',
    hipotese:
      'Se devolvermos ao usuário o próprio histórico em formato visual, pessoal e feito para redes sociais, ele compartilha — porque o conteúdo fala sobre ele, não sobre a marca.',
    acoes: [
      'Retrospectiva anual personalizada com os artistas, músicas e gêneros mais ouvidos.',
      'Formato desenhado para telas verticais de redes sociais, com compartilhamento em um toque.',
      'Elementos de identidade e comparação social ("você está no top 1% dos ouvintes de…").',
      'Lançamento sempre na mesma época, criando expectativa recorrente.',
    ],
    resultado:
      'A campanha se tornou um evento anual de internet, com a empresa divulgando engajamento na casa de dezenas de milhões de usuários participantes e picos expressivos de downloads e menções nas semanas de lançamento.',
    numeros: [],
    principio:
      'O conteúdo mais compartilhável é aquele que fala sobre quem compartilha. Devolver dados em forma de identidade transforma o usuário em mídia.',
    aplicar: [
      'Que dados você já coleta que o cliente acharia interessante ver sobre si mesmo? (economia gerada, evolução, ranking, tempo usado)',
      'Devolva em formato visual pronto para compartilhar, no formato da rede que seu público usa.',
      'Adicione comparação social com cuidado — ela multiplica o compartilhamento, mas pode constranger.',
      'Torne recorrente e previsível: a expectativa é parte do resultado.',
    ],
    fonte:
      'Dados de engajamento divulgados anualmente pela Spotify em seus comunicados de imprensa.',
  },

  {
    id: 'nubank-convites',
    empresa: 'Nubank',
    titulo: 'Lista de espera e convites em um mercado de baixa confiança',
    setor: 'Fintech',
    pais: 'Brasil',
    epoca: '2014–2018',
    modelos: ['fintech', 'app'],
    etapaFunil: 'indicacao',
    canais: ['Indicação', 'Atendimento'],
    tags: ['referral', 'escassez', 'atendimento', 'brasil', 'fintech'],
    resumo:
      'Convites limitados criaram desejo e filtraram demanda, enquanto o atendimento gerava indicação espontânea.',
    contexto:
      'O mercado bancário brasileiro era concentrado e a relação do cliente com o banco era de desconfiança. Um cartão sem anuidade, gerido por app, era uma proposta nova e exigia confiança.',
    problema:
      'Como conquistar clientes em um produto financeiro que depende de confiança, com verba de mídia limitada e necessidade de controlar o crescimento por risco de crédito?',
    hipotese:
      'Se a entrada for por convite de alguém conhecido, a confiança é transferida junto — e o crescimento controlado permite manter qualidade de crédito e de atendimento.',
    acoes: [
      'Lista de espera e sistema de convites distribuídos aos clientes existentes.',
      'Investimento pesado em atendimento com linguagem humana e resolução real, gerando relatos espontâneos em redes sociais.',
      'Ações de encantamento pontuais e altamente compartilháveis.',
      'Produto sem anuidade e com controle total pelo app — diferença sentida no primeiro uso.',
    ],
    resultado:
      'A empresa divulgou publicamente ter ultrapassado 100 milhões de clientes na América Latina (marco anunciado em 2024) e afirma em seus documentos públicos que a maior parte de sua base foi adquirida por canais não pagos, com destaque para indicação boca a boca.',
    numeros: [
      { valor: '100 mi+', rotulo: 'Clientes na América Latina (marco divulgado em 2024)' },
    ],
    principio:
      'Em categorias que dependem de confiança, a indicação de um conhecido vale mais do que qualquer anúncio. Atendimento excelente é investimento em aquisição, não custo de operação.',
    aplicar: [
      'Se o seu produto depende de confiança, priorize canais com transferência de confiança: indicação, comunidade, prova social real.',
      'Calcule quanto vale um cliente vindo de indicação (retenção e ticket costumam ser superiores) e invista proporcionalmente nisso.',
      'Escassez controlada funciona quando há motivo real (capacidade, risco) — se for teatro, o público percebe.',
      'Trate atendimento como canal de growth: cada resolução memorável é conteúdo que circula sozinho.',
    ],
    fonte:
      'Marcos de base de clientes divulgados publicamente pelo Nubank e documentos enviados a investidores.',
  },

  {
    id: 'magalu-digitalizacao',
    empresa: 'Magazine Luiza',
    titulo: 'Digitalizar a operação inteira e abrir o marketplace',
    setor: 'Varejo',
    pais: 'Brasil',
    epoca: '2015–2021',
    modelos: ['ecommerce', 'marketplace'],
    etapaFunil: 'receita',
    canais: ['Loja física', 'App', 'Marketplace'],
    tags: ['varejo', 'omnichannel', 'marketplace', 'brasil'],
    resumo:
      'Uma varejista tradicional transformou lojas físicas em ativos digitais e abriu a plataforma para terceiros.',
    contexto:
      'Rede de varejo físico consolidada enfrentando a concorrência de players nascidos digitais, com risco de ver as lojas virarem apenas custo fixo.',
    problema:
      'Como competir com o e-commerce puro sem descartar a maior vantagem existente: a rede física e a relação local com o cliente?',
    hipotese:
      'Se as lojas virarem pontos de retirada, estoque avançado e canal de venda digital assistida, elas deixam de ser passivo e viram vantagem competitiva de logística e conversão.',
    acoes: [
      'Aplicativo próprio como centro da experiência, integrando estoque das lojas.',
      'Vendedores da loja física habilitados a vender pelo digital, com comissão preservada — o que reduziu resistência interna.',
      'Abertura do marketplace para vendedores terceiros, ampliando o sortimento sem capital de estoque.',
      'Retirada em loja e logística apoiada na malha física existente.',
      'Presença de marca construída com uma personagem digital de forte alcance nas redes.',
    ],
    resultado:
      'A companhia divulgou em seus resultados públicos um crescimento expressivo da participação do canal digital sobre a receita total ao longo do período, tornando-se referência de transformação digital no varejo brasileiro.',
    numeros: [],
    principio:
      'Ativos "antigos" viram vantagem quando reposicionados dentro do modelo novo. E toda transformação digital é, antes, um problema de incentivo interno.',
    aplicar: [
      'Liste seus ativos físicos ou analógicos e pergunte que papel cada um teria em uma operação digital.',
      'Ajuste a remuneração antes de pedir mudança de comportamento: ninguém canibaliza a própria comissão.',
      'Marketplace amplia sortimento sem imobilizar capital — mas exige curadoria para não destruir a experiência.',
      'Retirada em loja aumenta conversão e reduz custo de frete: é uma alavanca subutilizada no varejo.',
    ],
    fonte:
      'Resultados trimestrais e comunicados públicos da companhia ao mercado.',
  },

  {
    id: 'rd-station-educacao',
    empresa: 'RD Station (Resultados Digitais)',
    titulo: 'Educar o mercado para criar a própria demanda',
    setor: 'SaaS de marketing',
    pais: 'Brasil',
    epoca: '2011–2020',
    modelos: ['saas'],
    etapaFunil: 'aquisicao',
    canais: ['Conteúdo', 'Evento', 'Parceria'],
    tags: ['inbound', 'conteúdo', 'b2b', 'brasil', 'parcerias'],
    resumo:
      'Quando o mercado não conhece a categoria, o trabalho de growth é ensinar antes de vender.',
    contexto:
      'No início dos anos 2010, "marketing digital" ainda era pouco estruturado nas pequenas e médias empresas brasileiras. Não havia demanda estabelecida por uma ferramenta de automação.',
    problema:
      'Como vender uma ferramenta para um problema que o cliente ainda não sabe nomear?',
    hipotese:
      'Se ensinarmos o método (inbound marketing) de forma gratuita e completa, criamos a consciência do problema — e quem aprende o método precisa da ferramenta para executá-lo.',
    acoes: [
      'Produção contínua de materiais educativos gratuitos: blog, e-books, webinars, certificações.',
      'Criação de um grande evento anual de marketing digital, consolidando a marca como referência da categoria.',
      'Rede de agências parceiras certificadas, que passaram a implementar o método e revender a ferramenta.',
      'Conteúdo desenhado por etapa de consciência, do iniciante ao avançado.',
    ],
    resultado:
      'A empresa se consolidou como líder de sua categoria no Brasil, com milhares de clientes e centenas de agências parceiras, e foi adquirida pela TOTVS em 2021 em transação divulgada publicamente ao mercado.',
    numeros: [],
    principio:
      'Em mercado imaturo, conteúdo educativo não é canal de aquisição: é criação de categoria. Quem ensina o método vira a escolha natural para executá-lo.',
    aplicar: [
      'Avalie o nível de consciência do seu mercado. Se o cliente não sabe que tem o problema, comece por educação, não por oferta.',
      'Produza a melhor peça gratuita da categoria — não a mais curta, a melhor.',
      'Construa rede de parceiros que implementam: eles escalam a distribuição sem crescer sua folha.',
      'Um evento próprio, mesmo pequeno, cria autoridade de forma desproporcional ao custo.',
    ],
    fonte:
      'Comunicados públicos da companhia e da TOTVS sobre a aquisição em 2021.',
  },

  {
    id: 'hotmart-afiliados',
    empresa: 'Hotmart',
    titulo: 'Rede de afiliados como força de vendas distribuída',
    setor: 'Plataforma de infoprodutos',
    pais: 'Brasil',
    epoca: '2011–2022',
    modelos: ['infoproduto', 'marketplace'],
    etapaFunil: 'aquisicao',
    canais: ['Afiliados', 'Parceria'],
    tags: ['afiliados', 'infoproduto', 'marketplace', 'brasil'],
    resumo:
      'Pagar comissão apenas por venda concretizada criou um exército de vendedores sem custo fixo.',
    contexto:
      'Criadores de conteúdo tinham produto, mas não tinham distribuição. Havia gente com audiência, mas sem produto para vender.',
    problema:
      'Como conectar quem produz conhecimento a quem tem audiência, com risco baixo para os dois lados?',
    hipotese:
      'Se a plataforma cuidar de pagamento, entrega e rastreamento de comissão, criadores e afiliados podem se encontrar e transacionar sem contrato nem confiança prévia.',
    acoes: [
      'Rastreamento confiável de origem da venda e divisão automática de comissão.',
      'Marketplace onde afiliados encontram produtos e criadores encontram distribuição.',
      'Infraestrutura completa de pagamento, entrega e área de membros — reduzindo a barreira de entrada do criador.',
      'Materiais e formação para os dois lados, elevando o nível médio da rede.',
    ],
    resultado:
      'A empresa divulgou publicamente marcos de milhões de usuários cadastrados e presença em dezenas de países, tornando-se uma das maiores plataformas de produtos digitais da América Latina.',
    numeros: [],
    principio:
      'Modelo de afiliados transfere risco de aquisição para quem tem audiência: você só paga quando vende. Em compensação, exige rastreamento impecável e curadoria de qualidade.',
    aplicar: [
      'Se sua margem suporta comissão relevante (20%+), afiliados podem ser um canal de custo variável puro.',
      'Invista primeiro no rastreamento: sem atribuição confiável, a rede não confia e não vende.',
      'Faça curadoria. Rede de afiliados sem controle vira promessa exagerada e destrói a marca.',
      'Dê materiais prontos: quanto menor o esforço do afiliado, maior a adesão.',
    ],
    fonte:
      'Marcos divulgados publicamente pela Hotmart em comunicados institucionais.',
  },

  {
    id: 'ifood-dois-lados',
    empresa: 'iFood',
    titulo: 'Subsídio dos dois lados para vencer a corrida de rede',
    setor: 'Marketplace de delivery',
    pais: 'Brasil',
    epoca: '2015–2021',
    modelos: ['marketplace', 'app'],
    etapaFunil: 'aquisicao',
    canais: ['Mídia paga', 'Parceria', 'Promoção'],
    tags: ['marketplace', 'dois lados', 'efeito de rede', 'brasil'],
    resumo:
      'Em mercado de efeito de rede local, chegar primeiro à densidade crítica em cada cidade define o vencedor.',
    contexto:
      'Delivery é um mercado de rede local: o consumidor quer restaurantes perto, e o restaurante quer pedidos. A disputa acontece bairro a bairro, não nacionalmente.',
    problema:
      'Como atingir a densidade mínima de oferta e demanda em cada praça antes dos concorrentes?',
    hipotese:
      'Investindo simultaneamente em atrair restaurantes (oferta) e em subsidiar o consumidor (cupom, frete grátis), a rede atinge o ponto em que passa a se sustentar — e a partir daí o custo cai.',
    acoes: [
      'Aquisição agressiva de restaurantes parceiros, com equipe comercial em campo por praça.',
      'Cupons e frete subsidiado para criar hábito de pedido no consumidor.',
      'Investimento pesado em marca para se tornar o verbo da categoria.',
      'Expansão de serviços (mercado, farmácia) para aumentar frequência de uso da mesma base.',
    ],
    resultado:
      'A empresa divulgou publicamente marcos de dezenas de milhões de pedidos mensais e consolidou posição de liderança no delivery brasileiro no período.',
    numeros: [],
    principio:
      'Em marketplaces com rede local, o vencedor é quem atinge densidade primeiro em cada praça. Subsídio é investimento em atingir o ponto de virada — mas precisa ter fim e ter conta.',
    aplicar: [
      'Defina qual é a sua unidade de rede: cidade, bairro, categoria, setor. Ganhe uma antes de abrir a próxima.',
      'Calcule quanto custa atingir densidade em uma unidade e quanto ela gera depois — se não fecha, o modelo não escala.',
      'Subsídio precisa ter data de término e uma métrica de saída (frequência de recompra sem cupom).',
      'Cuidado: subsídio permanente compra volume, não hábito. Meça a recompra sem incentivo.',
    ],
    fonte:
      'Marcos operacionais divulgados publicamente pela empresa e por seu controlador em relatórios ao mercado.',
  },

  {
    id: 'amazon-recomendacao',
    empresa: 'Amazon',
    titulo: 'Recomendação e assinatura como sistema de retenção',
    setor: 'E-commerce',
    pais: 'EUA',
    epoca: '2005–2020',
    modelos: ['ecommerce', 'marketplace'],
    etapaFunil: 'retencao',
    canais: ['Produto', 'Assinatura'],
    tags: ['retenção', 'personalização', 'assinatura', 'ltv'],
    resumo:
      'Recomendação personalizada aumenta o ticket; a assinatura transforma compra ocasional em hábito padrão.',
    contexto:
      'Em e-commerce, o custo de aquisição é alto e a fidelidade é baixa: o cliente compara preço a cada compra.',
    problema:
      'Como aumentar frequência e ticket de uma base já conquistada, reduzindo a sensibilidade a preço?',
    hipotese:
      'Recomendações relevantes elevam o valor por visita; um programa de assinatura com benefício de frete torna a plataforma a escolha padrão, tirando a comparação de preço da equação.',
    acoes: [
      'Sistema de recomendação em toda a jornada: página de produto, carrinho, e-mail, home personalizada.',
      'Programa de assinatura com frete rápido incluído, criando custo afundado que favorece a recompra.',
      'Expansão contínua dos benefícios da assinatura (streaming, música, leitura) para elevar a percepção de valor.',
      'Compra em um clique, reduzindo o atrito da recompra ao mínimo.',
    ],
    resultado:
      'A empresa divulga em seus relatórios públicos mais de 200 milhões de assinantes Prime no mundo (marco anunciado em 2021) e reporta que assinantes compram com frequência substancialmente maior que não assinantes.',
    numeros: [
      { valor: '200 mi+', rotulo: 'Assinantes Prime (marco divulgado em 2021)' },
    ],
    principio:
      'Assinatura é a forma mais eficiente de comprar frequência: o cliente que pagou pelo benefício passa a procurar formas de usá-lo.',
    aplicar: [
      'Existe um benefício recorrente que você poderia cobrar à parte? (frete, garantia estendida, acesso antecipado, clube)',
      'O objetivo do programa não é a receita da mensalidade: é a mudança de comportamento de compra.',
      'Recomendação simples já ajuda: "quem comprou isso também levou" exige pouca tecnologia e move o ticket.',
      'Meça frequência de compra de assinantes x não assinantes — é o número que justifica o programa.',
    ],
    fonte:
      'Cartas anuais aos acionistas e comunicados públicos da Amazon.',
  },

  {
    id: 'dollar-shave-club-video',
    empresa: 'Dollar Shave Club',
    titulo: 'Um vídeo de lançamento que substituiu anos de mídia',
    setor: 'E-commerce por assinatura',
    pais: 'EUA',
    epoca: '2012',
    modelos: ['ecommerce'],
    etapaFunil: 'aquisicao',
    canais: ['Vídeo', 'Redes sociais', 'Imprensa'],
    tags: ['viral', 'conteúdo', 'lançamento', 'posicionamento'],
    resumo:
      'Humor afiado e posicionamento claro contra o líder de mercado geraram alcance impossível de comprar.',
    contexto:
      'O mercado de lâminas de barbear era dominado por poucas marcas, com produtos caros e trancados em vitrines de farmácia.',
    problema:
      'Como lançar uma marca de consumo com verba pequena contra concorrentes de bilhões em mídia?',
    hipotese:
      'Um vídeo que nomeia a frustração real do consumidor com humor sincero gera compartilhamento orgânico em escala que verba pequena jamais compraria.',
    acoes: [
      'Vídeo de lançamento com produção enxuta, roteiro afiado e o próprio fundador como protagonista.',
      'Posicionamento explícito contra o excesso do líder ("você não precisa de lâmina vibratória com lanterna").',
      'Site pronto para converter o pico de tráfego, com oferta de entrada simples.',
      'Modelo de assinatura, que transformou o pico de aquisição em receita recorrente.',
    ],
    resultado:
      'O vídeo acumulou milhões de visualizações nos dias seguintes ao lançamento e a empresa relatou publicamente ter esgotado o estoque com dezenas de milhares de pedidos nas primeiras 48 horas. Foi adquirida pela Unilever em 2016 por valor reportado em cerca de US$ 1 bilhão.',
    numeros: [
      { valor: '~US$ 1 bi', rotulo: 'Valor da aquisição pela Unilever em 2016 (reportado)' },
    ],
    principio:
      'Conteúdo viral não é sorte, mas também não é estratégia confiável. O que se pode replicar é o posicionamento afiado — e a infraestrutura pronta para aproveitar o pico.',
    aplicar: [
      'Nomeie com clareza a frustração real do seu cliente com a categoria. É a matéria-prima do conteúdo compartilhável.',
      'Posicione-se contra algo concreto. Marca que agrada todo mundo não é lembrada por ninguém.',
      'Antes de buscar alcance, garanta que o site aguenta e converte — pico desperdiçado não volta.',
      'Não construa o plano em cima de "viralizar". Construa em cima de recorrência; o viral é bônus.',
    ],
    fonte:
      'Números de visualizações e pedidos relatados publicamente pela empresa; valor da aquisição reportado pela imprensa de negócios em 2016.',
  },

  {
    id: 'glossier-comunidade',
    empresa: 'Glossier',
    titulo: 'Construir a audiência antes de construir o produto',
    setor: 'Cosméticos',
    pais: 'EUA',
    epoca: '2010–2019',
    modelos: ['ecommerce'],
    etapaFunil: 'aquisicao',
    canais: ['Conteúdo', 'Comunidade', 'Redes sociais'],
    tags: ['comunidade', 'conteúdo', 'marca', 'cocriação'],
    resumo:
      'Um blog de beleza virou audiência engajada, que virou fonte de pesquisa e depois clientela da própria marca.',
    contexto:
      'A fundadora mantinha um blog de beleza com comunidade ativa antes de existir qualquer produto para vender.',
    problema:
      'Como lançar uma marca de cosméticos em um mercado saturado e dominado por gigantes?',
    hipotese:
      'Se a comunidade participar da definição do produto, ela chega ao lançamento já convencida — e o custo de aquisição do primeiro cliente cai drasticamente.',
    acoes: [
      'Anos construindo audiência com conteúdo editorial genuíno antes de vender qualquer coisa.',
      'Uso dos comentários e enquetes da comunidade para definir quais produtos desenvolver.',
      'Lançamento de poucos produtos, direcionados ao que a audiência havia pedido.',
      'Conteúdo gerado por clientes como principal material de comunicação, em vez de campanhas tradicionais.',
    ],
    resultado:
      'A empresa alcançou avaliação superior a US$ 1 bilhão em rodada de 2019, com crescimento apoiado em comunidade e boca a boca em vez de mídia tradicional de massa.',
    numeros: [
      { valor: 'US$ 1,2 bi', rotulo: 'Valuation na rodada de 2019 (reportado)' },
    ],
    principio:
      'Audiência antes de produto inverte o risco de lançamento: você não descobre se alguém quer depois de fabricar — você fabrica o que já pediram.',
    aplicar: [
      'Antes de lançar, construa uma lista, um grupo ou uma comunidade em torno do tema — não do produto.',
      'Pergunte à comunidade o que fazer e mostre que você ouviu. Participação gera pertencimento.',
      'Use conteúdo de clientes reais como comunicação principal: converte mais e custa menos que produção publicitária.',
      'Funciona também em B2B: um grupo com 300 profissionais do seu nicho vale mais que 30 mil seguidores genéricos.',
    ],
    fonte:
      'Valuation reportado pela imprensa de negócios na rodada de 2019; história de origem relatada publicamente pela fundadora, Emily Weiss.',
  },

  {
    id: 'tesla-referral',
    empresa: 'Tesla',
    titulo: 'Indicação em produto de ticket altíssimo',
    setor: 'Automotivo',
    pais: 'EUA',
    epoca: '2015–2019',
    modelos: ['ecommerce'],
    etapaFunil: 'indicacao',
    canais: ['Indicação'],
    tags: ['referral', 'ticket alto', 'exclusividade', 'comunidade'],
    resumo:
      'Prêmios de status e acesso, e não desconto, moveram indicação em um produto de dezenas de milhares de dólares.',
    contexto:
      'A empresa historicamente não investiu em publicidade tradicional, apostando em produto, imprensa e defensores da marca.',
    problema:
      'Como gerar indicação em uma compra rara, cara e de ciclo longo, em que o cliente não compra de novo tão cedo?',
    hipotese:
      'Em produto de alto valor e forte identidade, o incentivo eficaz não é desconto — é status, acesso exclusivo e pertencimento.',
    acoes: [
      'Programa de indicação com prêmios como carregamento gratuito, convites para eventos e itens exclusivos.',
      'Prêmios escalonados por número de indicações, criando competição saudável entre defensores da marca.',
      'Comunidade de proprietários altamente engajada e vocal, amplificando cada novidade.',
      'O programa foi ajustado e descontinuado em fases distintas, conforme o custo e a maturidade do mercado mudavam.',
    ],
    resultado:
      'A empresa relatou publicamente que o programa gerou volume relevante de pedidos em determinados períodos, e o encerrou quando o custo por indicação deixou de compensar — inclusive esse encerramento é parte da lição.',
    numeros: [],
    principio:
      'Em ticket alto, desconto desvaloriza a marca; status e acesso funcionam melhor. E todo programa de indicação tem prazo de validade econômico.',
    aplicar: [
      'Para ticket alto, ofereça acesso, exclusividade, reconhecimento ou serviço — não abatimento no preço.',
      'Escalone os prêmios: quem indica muito quer reconhecimento, não só recompensa.',
      'Monitore o custo por indicação como monitoraria um canal de mídia. Se ultrapassar o CAC de outros canais, reveja.',
      'Programa de indicação não é permanente. Defina critérios de revisão desde o começo.',
    ],
    fonte:
      'Comunicados públicos da Tesla sobre o programa de indicação e sua descontinuação em diferentes períodos.',
  },

  {
    id: 'wise-transparencia',
    empresa: 'Wise (ex-TransferWise)',
    titulo: 'Transparência de preço como posicionamento e como canal',
    setor: 'Fintech',
    pais: 'Reino Unido',
    epoca: '2011–2021',
    modelos: ['fintech'],
    etapaFunil: 'aquisicao',
    canais: ['Comparação', 'SEO', 'Imprensa'],
    tags: ['posicionamento', 'transparência', 'fintech', 'comparador'],
    resumo:
      'Expor a taxa escondida dos bancos virou ao mesmo tempo a proposta de valor, o conteúdo e o motor de busca da empresa.',
    contexto:
      'Bancos cobravam remessas internacionais com spread embutido no câmbio — um custo real que o cliente não conseguia enxergar.',
    problema:
      'Como convencer alguém a confiar dinheiro a uma empresa desconhecida em vez do próprio banco?',
    hipotese:
      'Se mostrarmos o custo escondido do banco em números claros e compararmos abertamente, a indignação do cliente faz o trabalho de convencimento.',
    acoes: [
      'Comparador público de custo real da transferência, incluindo o spread dos bancos.',
      'Comunicação e ações de marketing centradas em denunciar a taxa oculta.',
      'Páginas otimizadas para cada corredor de moeda ("enviar libras para reais"), capturando busca de altíssima intenção.',
      'Preço transparente exibido antes da transação, sem letras miúdas.',
    ],
    resultado:
      'A empresa abriu capital na Bolsa de Londres em 2021 com avaliação de aproximadamente £8 bilhões, tendo construído a base majoritariamente por canais não pagos e boca a boca.',
    numeros: [
      { valor: '~£8 bi', rotulo: 'Avaliação na abertura de capital em 2021' },
    ],
    principio:
      'Quando a categoria esconde algo do cliente, revelar isso é simultaneamente posicionamento, conteúdo e canal de aquisição.',
    aplicar: [
      'O que a sua categoria esconde do cliente? Taxa, prazo real, letra miúda, limitação técnica?',
      'Crie a ferramenta de comparação — inclusive contra você mesmo. A credibilidade compensa a perda pontual.',
      'Transforme cada variação da necessidade em uma página específica de alta intenção.',
      'Transparência só funciona se você realmente for melhor. Se não for, ela acelera a descoberta disso.',
    ],
    fonte:
      'Documentos públicos de abertura de capital da Wise (2021) e comunicações institucionais da empresa.',
  },

  {
    id: 'linkedin-pymk',
    empresa: 'LinkedIn',
    titulo: '"Pessoas que você talvez conheça": crescimento pelo grafo',
    setor: 'Rede social profissional',
    pais: 'EUA',
    epoca: '2006–2012',
    modelos: ['app'],
    etapaFunil: 'ativacao',
    canais: ['Produto', 'E-mail'],
    tags: ['efeito de rede', 'ativação', 'algoritmo', 'e-mail'],
    resumo:
      'Sugerir conexões prováveis acelerou a densidade da rede e, com ela, o valor percebido do produto.',
    contexto:
      'Uma rede profissional só tem valor quando o usuário encontra pessoas que realmente conhece. Com poucas conexões, o produto parece vazio.',
    problema:
      'Como levar o usuário novo rapidamente a uma quantidade de conexões que torne a rede útil?',
    hipotese:
      'Se o sistema sugerir automaticamente pessoas com alta probabilidade de conexão real (colegas, mesma empresa, contatos em comum), o esforço do usuário cai e a rede adensa muito mais rápido.',
    acoes: [
      'Algoritmo de sugestão baseado em conexões em comum, empresa, escola e contatos importados.',
      'Sugestões distribuídas em vários pontos: onboarding, página inicial e e-mails.',
      'Importação de agenda de contatos para acelerar o mapeamento inicial do grafo.',
      'Notificações e e-mails de reengajamento apoiados nessas sugestões.',
    ],
    resultado:
      'A funcionalidade é reconhecida publicamente por ex-executivos da empresa como uma das principais alavancas de crescimento e engajamento do período, tendo se tornado padrão de mercado em redes sociais.',
    numeros: [],
    principio:
      'Em produtos de rede, o trabalho de ativação é reduzir o custo de construir a rede inicial do usuário. Sugestão automática é o mecanismo mais eficiente para isso.',
    aplicar: [
      'Se o valor do seu produto cresce com conexões (pessoas, dados, integrações), sugira as primeiras automaticamente.',
      'Use os sinais que você já tem: domínio de e-mail, empresa, localização, catálogo importado.',
      'Meça quantas conexões são necessárias para a retenção estabilizar — esse é o seu alvo de ativação.',
      'Cuidado com privacidade: importação de contatos exige consentimento claro e uso responsável.',
    ],
    fonte:
      'Relatos públicos de ex-líderes de growth do LinkedIn em entrevistas e publicações do setor.',
  },

  {
    id: 'clubhouse-escassez',
    empresa: 'Clubhouse',
    titulo: 'Quando a escassez cresce rápido e não sustenta',
    setor: 'Rede social de áudio',
    pais: 'EUA',
    epoca: '2020–2022',
    modelos: ['app'],
    etapaFunil: 'retencao',
    canais: ['Indicação', 'Imprensa'],
    tags: ['escassez', 'retenção', 'lição', 'hype'],
    resumo:
      'Um caso deliberadamente incluído para mostrar o outro lado: aquisição explosiva sem retenção não é crescimento.',
    contexto:
      'Aplicativo de salas de áudio ao vivo que ganhou enorme atenção durante a pandemia, com entrada apenas por convite.',
    problema:
      'O caso não é sobre como cresceram — é sobre o que aconteceu depois do pico.',
    hipotese:
      'A hipótese implícita da empresa era que a escassez e a atenção da imprensa gerariam base suficiente para que o hábito se consolidasse antes do interesse esfriar.',
    acoes: [
      'Entrada exclusivamente por convite, criando percepção de exclusividade.',
      'Presença de personalidades conhecidas nas salas, atraindo cobertura intensa da imprensa.',
      'Escassez reforçada por lista de espera e disponibilidade inicial em apenas uma plataforma.',
    ],
    resultado:
      'O aplicativo alcançou picos de milhões de downloads mensais no início de 2021 e sofreu queda acentuada nos meses seguintes, amplamente reportada pela imprensa. A empresa passou por reestruturações e mudanças de estratégia. Concorrentes lançaram funcionalidades equivalentes rapidamente.',
    numeros: [],
    principio:
      'Escassez e novidade movem a aquisição, nunca a retenção. Se a curva de retenção não achata, o pico de instalações é apenas um empréstimo de atenção que será cobrado de volta.',
    aplicar: [
      'Antes de investir em um pico de aquisição, verifique se a retenção da coorte anterior estabiliza.',
      'Trate a curva de retenção como pré-requisito de qualquer campanha grande de lançamento.',
      'Escassez artificial funciona uma vez. Se o produto não retém, ela só acelera a descoberta do problema.',
      'Pergunte-se: se um concorrente grande copiar isso amanhã, o que me protege? Se a resposta for "nada", o pico é frágil.',
    ],
    fonte:
      'Dados de downloads de empresas de análise de mercado e cobertura da imprensa de tecnologia entre 2021 e 2022.',
  },

  {
    id: 'ahrefs-ferramentas-gratuitas',
    empresa: 'Ahrefs / Semrush',
    titulo: 'Ferramentas gratuitas que capturam a busca do concorrente',
    setor: 'SaaS de marketing',
    pais: 'Singapura / EUA',
    epoca: '2015–2024',
    modelos: ['saas'],
    etapaFunil: 'aquisicao',
    canais: ['SEO', 'Ferramenta gratuita', 'Conteúdo'],
    tags: ['seo', 'lead magnet', 'conteúdo', 'b2b'],
    resumo:
      'Versões gratuitas e limitadas das próprias ferramentas capturam quem busca solução e demonstram o produto na hora.',
    contexto:
      'Ferramentas de SEO disputam um público que passa o dia pesquisando exatamente esse tipo de solução — logo, altamente alcançável por busca orgânica.',
    problema:
      'Como capturar demanda em um mercado onde o próprio público domina os canais de busca e ignora publicidade?',
    hipotese:
      'Se oferecermos gratuitamente uma versão limitada de cada funcionalidade, capturamos a busca de cauda longa ("verificador de backlinks grátis") e demonstramos o valor antes de qualquer conversa comercial.',
    acoes: [
      'Dezenas de mini-ferramentas gratuitas, cada uma otimizada para seu próprio termo de busca.',
      'Limite deliberado de resultados na versão gratuita, com o caminho de upgrade visível.',
      'Produção massiva de conteúdo educativo e estudos de dados originais, que geram links naturalmente.',
      'Cursos e certificações gratuitos, ampliando o topo do funil e criando familiaridade com a interface.',
    ],
    resultado:
      'Ambas as empresas divulgam publicamente ARR na casa das centenas de milhões de dólares, com aquisição fortemente ancorada em busca orgânica e conteúdo próprio.',
    numeros: [],
    principio:
      'Fragmentar o produto em ferramentas gratuitas específicas transforma cada funcionalidade em uma porta de entrada com sua própria demanda de busca.',
    aplicar: [
      'Liste as funcionalidades do seu produto e verifique quais têm demanda de busca própria.',
      'Libere uma versão gratuita e limitada de cada uma, em página própria e otimizada.',
      'O limite precisa ser honesto e útil: frustrar o usuário sem entregar nada queima a marca.',
      'Estudos com dados originais são o conteúdo que mais gera links — e você provavelmente já tem os dados.',
    ],
    fonte:
      'Faixas de ARR divulgadas publicamente pelas próprias empresas em comunicados e relatórios do setor.',
  },

  {
    id: 'gympass-b2b2c',
    empresa: 'Gympass (Wellhub)',
    titulo: 'Vender para a empresa para chegar ao consumidor',
    setor: 'Bem-estar corporativo',
    pais: 'Brasil',
    epoca: '2016–2023',
    modelos: ['marketplace', 'servico'],
    etapaFunil: 'aquisicao',
    canais: ['Vendas B2B', 'Parceria'],
    tags: ['b2b2c', 'marketplace', 'brasil', 'canal'],
    resumo:
      'Trocar a venda um a um pela venda ao RH multiplicou o alcance por milhares de funcionários de uma vez.',
    contexto:
      'Vender academia diretamente ao consumidor exige alto investimento em mídia e enfrenta baixa retenção — o mercado de fitness é conhecido por churn elevado.',
    problema:
      'Como adquirir usuários em escala em um mercado de altíssimo custo de aquisição e retenção difícil?',
    hipotese:
      'Se a empresa empregadora pagar o benefício, o custo de aquisição por usuário final despenca — e o RH tem interesse próprio (retenção de talentos e saúde) em promover o uso.',
    acoes: [
      'Reposicionamento da oferta como benefício corporativo, vendido ao RH.',
      'Rede ampla de academias e parceiros credenciados, garantindo cobertura geográfica.',
      'Ferramentas de engajamento entregues ao RH para estimular a adesão interna dos funcionários.',
      'Expansão da oferta para bem-estar em sentido amplo, aumentando a base de usuários potenciais dentro de cada cliente.',
    ],
    resultado:
      'A empresa divulgou publicamente ter alcançado status de unicórnio em rodada de 2021 e presença em múltiplos países, com milhares de empresas clientes.',
    numeros: [],
    principio:
      'Quando o CAC direto ao consumidor é proibitivo, procure quem já tem acesso a esse consumidor e um motivo próprio para promovê-lo.',
    aplicar: [
      'Pergunte: quem já tem um relacionamento de confiança com o meu cliente final e ganharia algo oferecendo meu produto?',
      'Empregador, escola, associação, condomínio, cooperativa, plano de saúde, sindicato — todos são canais B2B2C possíveis.',
      'O CAC cai, mas o ciclo de venda alonga e a concentração de receita aumenta: avalie os dois lados.',
      'Entregue ao parceiro ferramentas de engajamento: se o usuário final não usar, o contrato não renova.',
    ],
    fonte:
      'Rodadas de investimento e marcos divulgados publicamente pela empresa e reportados pela imprensa de negócios.',
  },

  {
    id: 'shopify-ecossistema',
    empresa: 'Shopify',
    titulo: 'Ecossistema de parceiros como força de vendas e de produto',
    setor: 'SaaS de e-commerce',
    pais: 'Canadá',
    epoca: '2010–2022',
    modelos: ['saas'],
    etapaFunil: 'aquisicao',
    canais: ['Parceria', 'App store', 'Comunidade'],
    tags: ['ecossistema', 'parcerias', 'plataforma', 'b2b'],
    resumo:
      'Agências e desenvolvedores passaram a vender, implementar e estender a plataforma — sem custo fixo para a empresa.',
    contexto:
      'Lojistas precisam de muito mais do que uma plataforma: precisam de tema, integração fiscal, logística e alguém que implemente.',
    problema:
      'Como atender necessidades infinitamente variadas de lojistas sem construir tudo internamente nem contratar um exército comercial?',
    hipotese:
      'Se abrirmos a plataforma para desenvolvedores e agências ganharem dinheiro em cima dela, eles constroem o que falta e ainda trazem clientes — alinhados por interesse econômico próprio.',
    acoes: [
      'Loja de aplicativos com repartição de receita para desenvolvedores.',
      'Programa de parceiros com comissão recorrente para agências que trazem lojistas.',
      'Documentação, ferramentas e comunidade robustas para reduzir a barreira de desenvolvimento.',
      'Eventos e certificações que criam identidade profissional em torno da plataforma.',
    ],
    resultado:
      'A empresa divulga publicamente que centenas de milhares de parceiros participam de seu ecossistema e que estes são responsáveis por parcela relevante da aquisição de novos comerciantes.',
    numeros: [],
    principio:
      'Ecossistema é o canal com maior efeito composto: cada parceiro tem interesse econômico próprio em vender, ensinar e defender a sua plataforma.',
    aplicar: [
      'Existe alguém que ganha dinheiro implementando ou complementando o seu produto? Formalize e remunere.',
      'Comissão recorrente supera comissão única para gerar comprometimento de longo prazo.',
      'Invista em documentação e ferramentas: a barreira técnica é o que limita o tamanho do ecossistema.',
      'Certificação cria identidade profissional — e quem se identifica defende.',
    ],
    fonte:
      'Relatórios anuais e comunicados públicos da Shopify sobre seu ecossistema de parceiros.',
  },

  {
    id: 'pinterest-seo',
    empresa: 'Pinterest',
    titulo: 'Conteúdo do usuário indexado como motor de aquisição',
    setor: 'Rede social visual',
    pais: 'EUA',
    epoca: '2012–2018',
    modelos: ['app'],
    etapaFunil: 'aquisicao',
    canais: ['SEO', 'Produto'],
    tags: ['seo', 'ugc', 'loop de conteúdo', 'aquisição'],
    resumo:
      'Cada item salvo pelos usuários virou uma página indexável, criando um acervo que cresce sozinho.',
    contexto:
      'Usuários salvavam imagens organizadas por tema — receitas, decoração, moda —, exatamente o tipo de conteúdo que as pessoas procuram em buscadores.',
    problema:
      'Como transformar o conteúdo criado pelos usuários em aquisição contínua e de custo próximo de zero?',
    hipotese:
      'Se cada item e cada coleção virarem páginas públicas indexáveis, o crescimento do acervo aumenta a superfície de busca — e a aquisição passa a crescer com o uso, não com a verba.',
    acoes: [
      'Páginas públicas e otimizadas para cada item e coleção, organizadas por tema.',
      'Estrutura de conteúdo que aproveita a linguagem natural das buscas por inspiração visual.',
      'Fluxo de cadastro pensado para quem chega do buscador, com valor visível antes do login.',
      'Botão de salvar distribuído em sites de terceiros, ampliando entrada de conteúdo e de tráfego.',
    ],
    resultado:
      'A empresa relatou publicamente, em seus documentos de abertura de capital e resultados, que parcela substancial de seu tráfego vinha de canais não pagos, com destaque para busca orgânica.',
    numeros: [],
    principio:
      'Quando o conteúdo do usuário é indexável, o crescimento vira composto: mais usuários geram mais páginas, que geram mais usuários.',
    aplicar: [
      'O conteúdo criado pelos seus usuários pode ser público? Perfis, avaliações, coleções, projetos, receitas, portfólios.',
      'Sempre com controle de privacidade explícito e opção de manter privado.',
      'Otimize a página gerada — título, descrição e conteúdo relacionado —, não apenas exiba o dado bruto.',
      'Meça a proporção do tráfego que vem de páginas geradas por usuários: é o termômetro do loop.',
    ],
    fonte:
      'Documentos públicos de abertura de capital (2019) e relatórios de resultados da empresa.',
  },
]

export const CASOS_POR_ID = Object.fromEntries(CASOS.map((c) => [c.id, c]))

export function getCaso(id) {
  return CASOS_POR_ID[id] || null
}

/** Casos que ilustram uma etapa do funil — usado pelo diagnóstico. */
export function casosDaEtapa(etapaFunil) {
  return CASOS.filter((c) => c.etapaFunil === etapaFunil)
}
