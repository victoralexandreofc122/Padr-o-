export default {
  id: 'email-ciclo-de-vida',
  ordem: 14,
  titulo: 'E-mail e ciclo de vida (CRM)',
  categoria: 'Canais e aquisição',
  resumo:
    'O canal mais barato e mais subutilizado: réguas automáticas que ativam, retêm e recuperam receita.',
  duracao: 12,
  modelos: ['saas', 'ecommerce', 'infoproduto', 'servico'],
  tags: ['e-mail', 'crm', 'automação', 'ciclo de vida'],
  blocos: [
    {
      t: 'p',
      texto:
        'E-mail é o único canal que você **possui**. Não depende de algoritmo, não sobe de preço em leilão e não desaparece com mudança de política de plataforma. E, na maioria das empresas, ele é usado apenas para promoção — desperdiçando o que faz dele o canal de melhor retorno: a automação por comportamento.',
    },
    { t: 'h2', texto: 'Campanha x régua de ciclo de vida' },
    {
      t: 'tabela',
      colunas: ['', 'Campanha', 'Régua automática'],
      linhas: [
        ['Disparo', 'Data escolhida por você', 'Comportamento do cliente'],
        ['Relevância', 'Média — mesma mensagem para muitos', 'Alta — chega no momento certo'],
        ['Esforço', 'Recorrente, toda semana', 'Uma vez, roda para sempre'],
        ['Retorno', 'Picos pontuais', 'Composto, cresce com a base'],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A inversão de prioridade',
      texto:
        'A maioria gasta 90% do tempo em campanhas e 10% em réguas. O retorno é maior no inverso: réguas bem-feitas trabalham sozinhas todos os dias, para cada pessoa, no momento em que a mensagem faz sentido.',
    },
    { t: 'h2', texto: 'As réguas que todo negócio deveria ter' },
    {
      t: 'ol',
      itens: [
        '**Boas-vindas e ativação.** De 3 a 5 mensagens levando ao primeiro valor. É a régua de maior impacto e a primeira a construir.',
        '**Retomada de onboarding.** Para quem começou e parou, retomando exatamente do ponto onde parou.',
        '**Carrinho ou proposta abandonada.** Três toques em até 72 horas, sem desconto no primeiro.',
        '**Recuperação de pagamento.** Aviso antes do vencimento do cartão e sequência após falha na cobrança. É receita que já era sua.',
        '**Reengajamento.** Para quem ficou N dias sem usar, com conteúdo útil em vez de apelo emocional.',
        '**Recompra no ciclo natural.** Lembrete no intervalo típico de consumo do produto.',
        '**Pós-venda e avaliação.** Confirmação, acompanhamento e pedido de avaliação depois de um resultado.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Comece por duas',
      texto:
        'Se você só puder construir duas réguas, escolha **ativação** e **recuperação de pagamento**. A primeira multiplica o retorno de toda a aquisição; a segunda recupera receita que você já conquistou e está perdendo por falha operacional.',
    },
    { t: 'h2', texto: 'O que faz um e-mail funcionar' },
    {
      t: 'checklist',
      itens: [
        'Um objetivo por mensagem, com uma ação principal',
        'Assunto que descreve o conteúdo sem enganar — abertura obtida com engano vira descadastro',
        'Remetente com nome de pessoa, não apenas da empresa',
        'Texto curto: a maioria lê no celular, em segundos',
        'A ação principal visível sem rolar',
        'Personalização por comportamento, não apenas pelo primeiro nome',
        'Descadastro fácil e honesto — dificultar gera denúncia de spam',
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'Entregabilidade é o gargalo invisível',
      texto:
        'De nada adianta o melhor texto se o e-mail vai para spam. Envie apenas para quem consentiu, remova quem não abre há meses, autentique o domínio e evite picos súbitos de volume. Uma base limpa e menor entrega mais do que uma grande e suja.',
    },
    { t: 'h2', texto: 'Segmentação que muda a mensagem' },
    {
      t: 'p',
      texto:
        'Segmentar por dado demográfico raramente muda o que você diria. Segmentar por **comportamento** muda tudo:',
    },
    {
      t: 'ul',
      itens: [
        '**Nunca ativou** → mensagem sobre o primeiro passo, não sobre recursos avançados.',
        '**Ativou e parou** → o que mudou? Vale perguntar diretamente.',
        '**Usa muito uma funcionalidade** → mostre a adjacente, ou o plano que a amplia.',
        '**Chegou perto do limite do plano** → o momento exato para falar de upgrade.',
        '**Comprou uma vez há X dias** → lembrete de recompra no ciclo do produto.',
        '**Deu nota alta na pesquisa** → o melhor público para pedir indicação ou avaliação.',
      ],
    },
    { t: 'h2', texto: 'WhatsApp e outros canais diretos' },
    {
      t: 'p',
      texto:
        'No Brasil, mensagens instantâneas têm taxa de abertura muito superior à do e-mail — e justamente por isso exigem mais critério. A régua de intrusão é diferente: o que é aceitável na caixa de e-mail pode ser invasivo no aplicativo pessoal.',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Uso adequado',
        itens: [
          'Transacional: confirmação, envio, lembrete de agendamento',
          'Resposta a algo que a pessoa iniciou',
          'Frequência baixa e conteúdo objetivo',
          'Opt-in explícito e saída fácil',
        ],
      },
      ruim: {
        titulo: 'Uso que queima a base',
        itens: [
          'Promoção diária não solicitada',
          'Mensagem em horário inadequado',
          'Lista obtida sem consentimento',
          'Sem forma clara de pedir para parar',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Consentimento não é formalidade',
      texto:
        'A LGPD exige base legal para tratar dados pessoais e para comunicação direta. Além do risco jurídico, o custo prático de ignorar isso é imediato: denúncia de spam prejudica a entrega de **todos** os seus envios, inclusive os transacionais que os clientes esperam receber.',
    },
  ],
  aplicarHoje: [
    'Verifique quais das sete réguas essenciais você já tem — normalmente faltam quatro ou cinco.',
    'Construa primeiro a régua de recuperação de pagamento: é receita já conquistada que está escapando.',
    'Remova da base quem não abre nada há mais de 6 meses e observe a entregabilidade melhorar.',
  ],
  relacionados: {
    aulas: ['ativacao-e-aha-moment', 'retencao-e-coortes', 'engajamento-e-loops-de-habito'],
    casos: ['amazon-recomendacao', 'duolingo-streaks'],
  },
}
