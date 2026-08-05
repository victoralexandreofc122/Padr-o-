export default {
  id: 'referral-e-loops-virais',
  etapa: 'retencao',
  titulo: 'Indicação e loops virais',
  resumo:
    'Como transformar clientes em canal — e por que a maioria dos programas de indicação não funciona.',
  duracao: 15,
  tags: ['indicação', 'referral', 'viral', 'fator k', 'loops'],
  objetivos: [
    'Saber se o seu negócio está pronto para um programa de indicação',
    'Escolher o prêmio certo conforme o ticket e o tipo de produto',
    'Calcular e interpretar o fator K corretamente',
    'Distinguir programa de indicação de viralidade embutida no produto',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Indicação é o canal com o melhor custo e a melhor qualidade de cliente — clientes indicados costumam reter mais e comprar mais, porque chegam com confiança já construída. Também é o canal que mais fracassa quando implantado na hora errada.',
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O pré-requisito inegociável',
      texto:
        'Programa de indicação só funciona se existirem clientes satisfeitos o bastante para colocar o próprio nome em jogo. Se a sua retenção está fraca, o programa não vai salvar nada — vai apenas acelerar a exposição do problema. **Retenção primeiro, indicação depois.**',
    },
    { t: 'h2', texto: 'Dois mecanismos diferentes' },
    {
      t: 'p',
      texto:
        'É comum confundir as duas coisas, e elas exigem trabalhos completamente diferentes.',
    },
    {
      t: 'tabela',
      colunas: ['', 'Programa de indicação', 'Viralidade embutida'],
      linhas: [
        [
          'Como funciona',
          'O cliente é incentivado a convidar alguém',
          'Usar o produto já expõe o produto a não clientes',
        ],
        [
          'Exige do cliente',
          'Uma ação extra, motivada por prêmio',
          'Nada além do uso normal',
        ],
        [
          'Exemplo',
          'Ganhe crédito indicando um amigo',
          'Enviar um link de agendamento a alguém de fora',
        ],
        [
          'Escala',
          'Limitada pela disposição de indicar',
          'Cresce automaticamente com o uso',
        ],
        [
          'Como construir',
          'Campanha, incentivo, rastreamento',
          'Decisão de produto: o valor exige outra pessoa',
        ],
      ],
    },
    {
      t: 'p',
      texto:
        'A viralidade embutida é sempre mais poderosa, porque não depende de motivação extra. Se o seu produto pode ter uma, ela vale mais do que qualquer programa de incentivo. A pergunta que abre esse caminho: **existe algum momento em que meu usuário precisa de outra pessoa para concluir o trabalho?**',
    },
    { t: 'h2', texto: 'Escolhendo o prêmio' },
    {
      t: 'p',
      texto:
        'O prêmio errado atrai caçador de desconto e destrói margem. A regra geral: **o melhor prêmio é o próprio produto**, quando ele tem custo marginal baixo e valor percebido alto.',
    },
    {
      t: 'tabela',
      colunas: ['Tipo de negócio', 'Prêmio que funciona', 'Prêmio que estraga'],
      linhas: [
        [
          'SaaS / assinatura',
          'Mês grátis, limite ampliado, recurso premium',
          'Dinheiro — atrai quem não usa o produto',
        ],
        [
          'E-commerce',
          'Crédito na loja para os dois lados',
          'Desconto que zera a margem do primeiro pedido',
        ],
        [
          'Ticket alto',
          'Acesso exclusivo, evento, reconhecimento, serviço',
          'Abatimento no preço — desvaloriza a marca',
        ],
        [
          'Serviço local',
          'Serviço adicional gratuito, prioridade na agenda',
          'Desconto que atrai cliente sensível a preço',
        ],
        [
          'Infoproduto',
          'Conteúdo bônus, acesso a comunidade fechada',
          'Comissão em dinheiro sem curadoria',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'Premie os dois lados',
      texto:
        'Premiar só quem indica gera convites. Premiar os dois gera **aceitação** — que é o que você realmente quer. E dá ao cliente um motivo elegante para convidar: ele está oferecendo algo ao amigo, não pedindo um favor.',
    },
    { t: 'h2', texto: 'Onde colocar o convite' },
    {
      t: 'p',
      texto:
        'A colocação do convite importa mais do que o valor do prêmio. O momento certo é logo depois de uma experiência boa — quando o sentimento positivo está fresco.',
    },
    {
      t: 'ol',
      itens: [
        '**Após o momento de valor.** Concluiu a primeira compra, recebeu o produto, terminou o primeiro projeto, obteve o primeiro resultado.',
        '**Após uma avaliação positiva.** Quem deu nota alta na pesquisa de satisfação é o público mais provável de indicar. Peça ali mesmo.',
        '**Dentro do fluxo de uso.** No produto, não em campanha à parte. Um banner no rodapé do site não gera indicação.',
        '**Quando o limite aperta.** "Convide um colega e ganhe mais espaço" resolve o problema da pessoa no exato momento em que ele aparece.',
      ],
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Convite que converte',
        itens: [
          'Mensagem pronta, editável, em um clique',
          'Link único e rastreável por pessoa',
          'Página de destino que menciona quem indicou',
          'Prêmio claro e imediato para os dois lados',
          'Acompanhamento visível: quantos convites, quantos aceitos',
        ],
      },
      ruim: {
        titulo: 'Convite que morre',
        itens: [
          'Formulário pedindo e-mail de cinco amigos',
          'Prêmio que só aparece depois da compra do indicado',
          'Página de destino genérica, igual à home',
          'Regras longas e cheias de exceções',
          'Nenhum retorno sobre o que aconteceu com o convite',
        ],
      },
    },
    { t: 'h2', texto: 'Fator K: a matemática da viralidade' },
    {
      t: 'formula',
      nome: 'Coeficiente viral',
      corpo: 'K = convites por usuário × taxa de conversão do convite',
      nota: 'Exemplo: 3 convites × 20% de conversão = K de 0,6.',
    },
    {
      t: 'p',
      texto:
        'A leitura do K é direta: cada usuário traz, em média, K novos usuários por ciclo. Mas há duas armadilhas frequentes na interpretação.',
    },
    {
      t: 'ul',
      itens: [
        '**K ≥ 1 é raríssimo e temporário.** Significa crescimento autossustentado e infinito, o que nenhum mercado comporta por muito tempo. Não construa plano em cima disso.',
        '**K entre 0,3 e 0,7 já é excelente.** Reduz o CAC efetivo de forma significativa: com K de 0,5, cada dois clientes pagos trazem um de graça.',
        '**Meça por ciclo e por coorte.** K acumulado desde o início do produto sempre parece bom. O número útil é o dos últimos 90 dias.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'A variável esquecida: o tempo de ciclo',
      texto:
        'Um K de 0,5 com ciclo de 3 dias cresce muitíssimo mais rápido que o mesmo K com ciclo de 60 dias. Encurtar o tempo entre entrar e convidar costuma ser mais fácil do que aumentar o K — e a maioria dos times nunca tentou.',
    },
    { t: 'h2', texto: 'Quando o programa não decola' },
    {
      t: 'p',
      texto:
        'Diagnostique pela etapa onde o funil de indicação trava — cada uma tem causa e solução diferentes:',
    },
    {
      t: 'tabela',
      colunas: ['Sintoma', 'Causa provável', 'O que fazer'],
      linhas: [
        [
          'Pouca gente vê o programa',
          'Convite escondido, fora do fluxo',
          'Mover para depois do momento de valor',
        ],
        [
          'Vê e não convida',
          'Prêmio irrelevante ou esforço alto',
          'Trocar o prêmio, reduzir para um clique',
        ],
        [
          'Convida e ninguém aceita',
          'Mensagem genérica ou página de destino ruim',
          'Mensagem pessoal e página que cita quem indicou',
        ],
        [
          'Aceita e não vira cliente',
          'Prêmio atraiu público errado',
          'Prêmio ligado ao produto, não dinheiro',
        ],
        [
          'Vira cliente e cancela rápido',
          'Indicação por incentivo, sem interesse real',
          'Reduzir o valor do prêmio, aumentar a qualificação',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Todo programa tem prazo de validade',
      texto:
        'Programas de indicação saturam: o público disposto a indicar acaba, e o custo por indicação sobe. Monitore-o como monitoraria um canal de mídia. Quando ultrapassar o CAC dos outros canais, revise ou encerre — várias empresas conhecidas encerraram os seus exatamente por isso.',
    },
  ],
  resumoFinal: [
    'Indicação exige retenção saudável primeiro; sem clientes satisfeitos, não há quem indique.',
    'Viralidade embutida no produto é sempre mais forte que programa de incentivo, porque não exige ação extra.',
    'O melhor prêmio é o próprio produto; dinheiro atrai quem não se importa com ele.',
    'Premie os dois lados e coloque o convite logo depois de um momento de valor.',
    'K entre 0,3 e 0,7 já é ótimo; encurtar o ciclo costuma render mais do que aumentar o K.',
  ],
  aplicarHoje: [
    'Verifique se a sua retenção justifica um programa de indicação antes de construir um.',
    'Liste o que você poderia dar de prêmio com custo marginal baixo e alto valor percebido.',
    'Identifique o momento exato, dentro do seu produto, em que o cliente acabou de ter uma experiência boa — é ali que o convite deve aparecer.',
  ],
  relacionados: {
    casos: ['dropbox-referral', 'hotmail-assinatura', 'tesla-referral', 'nubank-convites', 'calendly-viralidade-embutida'],
    temas: ['growth-loops', 'comunidade'],
  },
}
