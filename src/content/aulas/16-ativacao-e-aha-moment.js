export default {
  id: 'ativacao-e-aha-moment',
  etapa: 'retencao',
  titulo: 'Ativação: encontrando o aha moment',
  resumo:
    'A etapa mais barata de consertar em qualquer negócio — e a que a maioria das empresas nunca mediu.',
  duracao: 15,
  tags: ['ativação', 'onboarding', 'aha moment', 'produto'],
  objetivos: [
    'Encontrar o comportamento que separa quem fica de quem abandona',
    'Validar se esse comportamento é causa ou apenas correlação',
    'Reconstruir o onboarding em torno do momento de valor',
    'Priorizar os experimentos de ativação com melhor histórico',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Ativação é a ponte entre "se cadastrou" e "vai ficar". É a etapa onde a maior parte das empresas perde mais gente, e também a mais barata de consertar — porque as pessoas já estão dentro, já demonstraram interesse e não custam nada a mais para serem alcançadas.',
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'Por que essa etapa rende tanto',
      texto:
        'Dobrar a taxa de ativação dobra o número de clientes efetivos **sem gastar um real a mais em mídia**. Nenhuma otimização de anúncio entrega esse tipo de ganho, e a maioria dos times gasta o orçamento inteiro na direção oposta.',
    },
    { t: 'h2', texto: 'O que é o aha moment' },
    {
      t: 'p',
      texto:
        'É o instante em que o usuário entende, na prática, por que o seu produto vale a pena. Não é uma sensação vaga: é um comportamento observável, medível e que prevê retenção.',
    },
    {
      t: 'tabela',
      colunas: ['Tipo de produto', 'Aha moment provável', 'Por que funciona'],
      linhas: [
        [
          'Software colaborativo',
          'Convidou 1 colega e trabalharam juntos no mesmo item',
          'O valor do produto exige a outra pessoa',
        ],
        [
          'Gestão financeira',
          'Conectou a conta bancária e viu o primeiro relatório',
          'A pessoa vê o próprio dado organizado pela primeira vez',
        ],
        [
          'E-commerce',
          'Recebeu o primeiro pedido no prazo e sem problema',
          'A promessa foi cumprida — a confiança nasce aí',
        ],
        [
          'Curso online',
          'Assistiu ao primeiro módulo até o fim e fez o exercício',
          'Progresso percebido cria compromisso',
        ],
        [
          'Marketplace',
          'Completou a primeira transação com sucesso',
          'O medo da primeira vez foi vencido',
        ],
        [
          'Serviço recorrente',
          'Primeiro resultado entregue e reconhecido pelo cliente',
          'A entrega prova o valor prometido na venda',
        ],
      ],
    },
    { t: 'h2', texto: 'Como encontrar o seu, com dados' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Separe os dois grupos',
          texto:
            'Grupo A: clientes retidos há 6 meses ou mais. Grupo B: quem saiu no primeiro mês. Você precisa de pelo menos 50 pessoas em cada para o padrão ser confiável.',
        },
        {
          titulo: 'Liste todos os comportamentos possíveis da primeira semana',
          texto:
            'Convidou alguém, importou dados, criou N itens, integrou outra ferramenta, usou em N dias distintos, completou o perfil, abriu no celular. Quanto mais completa a lista, melhor.',
        },
        {
          titulo: 'Compare a frequência entre os grupos',
          texto:
            'Para cada comportamento, calcule o percentual do grupo A que o realizou e o percentual do grupo B. Procure o maior contraste: presente em quase todo A, raro em B.',
        },
        {
          titulo: 'Ache o limiar',
          texto:
            'Se o comportamento tem quantidade, teste valores. Qual número de itens, convites ou dias maximiza a diferença de retenção entre quem passou e quem não passou? É esse o alvo.',
        },
        {
          titulo: 'Valide a causalidade',
          texto:
            'Este passo é o mais pulado e o mais importante. Leve deliberadamente um grupo de usuários novos até o comportamento (por onboarding, e-mail, contato humano) e compare a retenção com um grupo controle. Se subir, é causa. Se não subir, era só correlação — e você teria otimizado a coisa errada por meses.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'A armadilha da correlação',
      texto:
        'Descobrir que "quem preenche a foto do perfil retém 3x mais" não significa que forçar a foto vá aumentar a retenção. Pode ser apenas que gente já engajada preenche a foto. A única forma de saber é levar pessoas até lá e medir.',
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'Se nenhum comportamento separar os grupos',
      texto:
        'Isso é um achado, não um fracasso da análise: seu produto ainda não tem um momento de valor claro. O problema é de produto e de encaixe, não de onboarding. Volte para a [aula de PMF](/aula/product-market-fit) e para a pesquisa com clientes.',
    },
    { t: 'h2', texto: 'Reconstruindo o onboarding' },
    {
      t: 'p',
      texto:
        'Com o aha moment definido, o onboarding ganha um objetivo único: **levar a pessoa até lá o mais rápido possível**. Tudo que não serve a esse objetivo é atrito.',
    },
    {
      t: 'ol',
      itens: [
        '**Remova o que não aproxima.** Cada campo, tela e passo opcional custa conversão. Se não aproxima do momento de valor, sai — ou vai para depois.',
        '**Adie o que puder ser adiado.** Dados de perfil, preferências e configurações podem ser pedidos depois da primeira experiência boa. Primeiro o valor, depois o cadastro completo.',
        '**Elimine a tela vazia.** Dados de exemplo, modelos prontos e importação automática resolvem a paralisia inicial melhor do que qualquer tutorial.',
        '**Um único próximo passo por tela.** Duas opções de peso igual dobram a chance de a pessoa não escolher nenhuma.',
        '**Mostre progresso.** Um checklist de 3 a 5 itens aumenta a conclusão pelo efeito psicológico da tarefa incompleta.',
        '**Reengaje quem parou.** E-mail ou notificação em até 24h para quem começou e não terminou, retomando exatamente do ponto onde parou.',
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'Antes e depois',
      itens: [
        '**Antes:** cadastro com 9 campos → confirmação de e-mail obrigatória → questionário de 6 perguntas → tour de 8 telas → tela vazia com botão "criar novo".',
        '**Depois:** cadastro com e-mail e senha → já entra no produto com 3 projetos de exemplo → um único destaque: "crie o seu primeiro" → questionário aparece no terceiro acesso, opcional.',
        'A mudança não adiciona funcionalidade nenhuma. Ela apenas remove o que separava a pessoa do valor.',
      ],
    },
    { t: 'h2', texto: 'Experimentos de ativação com melhor histórico' },
    {
      t: 'tabela',
      colunas: ['Experimento', 'Esforço', 'Indicado quando'],
      linhas: [
        ['Reduzir campos do cadastro', 'Baixo', 'Formulário com mais de 5 campos'],
        ['Carregar dados ou projeto de exemplo', 'Médio', 'Produto abre em tela vazia'],
        ['Checklist de primeiros passos', 'Médio', 'Produto com várias funcionalidades'],
        ['Adiar o pedido de cartão', 'Baixo', 'Queda alta na tela de pagamento do teste'],
        ['Convite a colegas dentro do onboarding', 'Médio', 'Produto colaborativo'],
        ['E-mail de retomada em 24h', 'Baixo', 'Abandono alto no meio do fluxo'],
        ['Importar dados da ferramenta antiga', 'Alto', 'Produto que substitui outro'],
        ['Onboarding assistido por humano', 'Alto', 'Ticket alto e implantação complexa'],
        ['Personalizar o fluxo por objetivo declarado', 'Alto', 'Públicos com usos muito diferentes'],
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Comece pelo mais barato',
      texto:
        'Os três primeiros da lista custam pouco, saem em dias e costumam produzir os ganhos mais visíveis. Só vá para os de alto esforço depois de esgotar os baratos — a ordem inversa consome trimestres.',
    },
    { t: 'h2', texto: 'O que medir' },
    {
      t: 'checklist',
      itens: [
        'Taxa de ativação: % dos cadastros que atingem o aha moment',
        'Tempo até o primeiro valor — use a mediana, que a média é distorcida por casos extremos',
        'Conversão etapa a etapa do fluxo de onboarding, para achar a tela que derruba',
        'Retenção em D7 e D30 de quem ativou x de quem não ativou (a diferença justifica todo o trabalho)',
        'Taxa de ativação por canal de aquisição — revela canais trazendo público errado',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Não facilite a definição para o número ficar bonito',
      texto:
        'Definir ativação como "confirmou o e-mail" deixa a métrica em 85% e não informa nada. A definição precisa doer um pouco: se ela não prevê retenção, não é ativação — é vaidade com outro nome.',
    },
  ],
  resumoFinal: [
    'Ativação é a etapa de melhor relação entre esforço e retorno: as pessoas já estão dentro.',
    'Encontre o aha moment comparando quem ficou 6+ meses com quem saiu no primeiro mês.',
    'Valide a causalidade levando pessoas até o comportamento — correlação sozinha engana.',
    'Reconstrua o onboarding para levar ao valor rápido: remova, adie, elimine a tela vazia, um passo por vez.',
    'Se nenhum comportamento separar os grupos, o problema é de produto, não de onboarding.',
  ],
  aplicarHoje: [
    'Exporte a lista de clientes retidos há 6+ meses e a de quem saiu no primeiro mês, e compare os comportamentos da primeira semana.',
    'Faça o cadastro do seu próprio produto pelo celular e conte quantos passos separam você do valor.',
    'Crie o e-mail de retomada em 24h para quem começa o onboarding e não termina.',
  ],
  relacionados: {
    casos: ['facebook-7-amigos', 'slack-2000-mensagens', 'notion-templates', 'linkedin-pymk'],
    temas: ['onboarding', 'plg'],
  },
}
