export default {
  id: 'copywriting',
  ordem: 11,
  titulo: 'Copywriting para conversão',
  categoria: 'Conversão e produto',
  resumo:
    'Como escrever texto que vende sem manipular — usando as palavras do próprio cliente.',
  duracao: 12,
  modelos: ['ecommerce', 'saas', 'servico', 'infoproduto'],
  tags: ['copywriting', 'texto', 'conversão', 'comunicação'],
  blocos: [
    {
      t: 'p',
      texto:
        'Copywriting em growth não é escrever bonito: é escrever **claro**. A maior parte do ganho vem de eliminar confusão, não de adicionar persuasão. Texto que precisa ser lido duas vezes já perdeu.',
    },
    { t: 'h2', texto: 'A matéria-prima está nas entrevistas' },
    {
      t: 'p',
      texto:
        'A melhor headline que você vai escrever provavelmente já foi dita por um cliente. Em pesquisa qualitativa, anote as **frases literais** — não a sua interpretação delas. É isso que converte, porque é a linguagem que o público já usa internamente.',
    },
    {
      t: 'exemplo',
      rotulo: 'A diferença entre linguagem interna e linguagem do cliente',
      itens: [
        '**Como a empresa escreve:** "Plataforma integrada de gestão de relacionamento omnichannel."',
        '**Como o cliente descreve:** "Eu perdia venda porque não lembrava de responder no WhatsApp."',
        'A segunda frase converte mais e não foi escrita por um profissional de marketing — foi transcrita de uma entrevista.',
      ],
    },
    { t: 'h2', texto: 'Os quatro elementos de um texto que converte' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Clareza sobre tudo',
          texto:
            'O que é, para quem, o que a pessoa ganha. Se um estranho não entende em 5 segundos, nenhum outro elemento importa. Corte jargão, adjetivo vazio e metáfora que exige explicação.',
        },
        {
          titulo: 'Especificidade em vez de superlativo',
          texto:
            '"Reduz o tempo de fechamento de 2 dias para 2 horas" vence "muito mais eficiente". Número específico é verificável, e verificável é crível.',
        },
        {
          titulo: 'Benefício ancorado em funcionalidade',
          texto:
            'Só benefício soa vago; só funcionalidade soa técnico. A combinação funciona: "veja o caixa de todas as lojas em uma tela (integração automática com o PDV)".',
        },
        {
          titulo: 'Objeção respondida onde ela nasce',
          texto:
            'A dúvida sobre preço, prazo ou dificuldade de troca deve ser respondida no momento em que aparece na leitura, não numa seção de perguntas no fim.',
        },
      ],
    },
    { t: 'h2', texto: 'Escrevendo cada peça' },
    {
      t: 'tabela',
      colunas: ['Peça', 'O que ela precisa fazer', 'Teste de qualidade'],
      linhas: [
        [
          'Headline',
          'Dizer o que é e para quem em até 10 palavras',
          'Um estranho entende sem contexto?',
        ],
        [
          'Botão',
          'Descrever o que acontece ao clicar',
          'Faz sentido lido isoladamente?',
        ],
        [
          'Assunto de e-mail',
          'Gerar abertura sem enganar',
          'O conteúdo entrega o que o assunto prometeu?',
        ],
        [
          'Anúncio',
          'Nomear o problema e o público',
          'Quem não é o público ignora sem esforço?',
        ],
        [
          'Descrição de produto',
          'Responder as dúvidas antes da compra',
          'Alguém compraria sem precisar perguntar nada?',
        ],
        [
          'Mensagem de erro',
          'Dizer o que houve e o que fazer',
          'A pessoa consegue resolver sozinha?',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Cuidado com urgência falsa',
      texto:
        'Contador que reinicia, "restam 2 vagas" que nunca acaba e "última chance" toda semana funcionam uma vez e destroem a confiança depois. Além disso, escassez artificial em relação de consumo pode configurar publicidade enganosa. Urgência real converte; urgência inventada cobra a conta.',
    },
    { t: 'h2', texto: 'A régua de revisão' },
    {
      t: 'checklist',
      itens: [
        'Removi todo adjetivo que não pode ser comprovado (inovador, revolucionário, completo)',
        'Troquei superlativo por número específico sempre que possível',
        'Cortei a primeira frase — quase sempre é aquecimento desnecessário',
        'Cada parágrafo tem uma ideia só',
        'Um estranho entende a headline sem nenhum contexto',
        'O texto do botão faz sentido lido isoladamente',
        'As objeções reais do time de vendas aparecem respondidas',
        'Li em voz alta e não travei em nenhum ponto',
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'O teste da primeira frase',
      texto:
        'Leia o seu texto e apague a primeira frase. Na maioria das vezes o texto fica melhor — porque a primeira frase costuma ser você se aquecendo para escrever, não informação para quem lê.',
    },
    { t: 'h2', texto: 'O que testar em texto' },
    {
      t: 'ul',
      itens: [
        '**Ângulo da mensagem** (dor, resultado, comparação, curiosidade) — é o teste de maior impacto.',
        '**Especificidade** — mesma promessa com e sem número concreto.',
        '**Extensão** — texto curto x longo. Depende do preço e do risco percebido, e a intuição erra com frequência.',
        '**Prova social** — tipo de depoimento e de número exibido.',
        '**Texto do botão** — barato de testar e às vezes surpreende.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Ordem de prioridade',
      texto:
        'Teste ângulo antes de palavra. Trocar "compre agora" por "quero começar" é ajuste fino; trocar uma mensagem de resultado por uma de dor é mudança de estratégia — e é aí que estão os ganhos grandes.',
    },
  ],
  aplicarHoje: [
    'Releia suas últimas 5 entrevistas com clientes e anote as frases literais mais reveladoras.',
    'Aplique a régua de revisão à sua página principal e conte quantos adjetivos não comprováveis existem.',
    'Reescreva sua headline usando as palavras exatas que um cliente usou para descrever o problema.',
  ],
  relacionados: {
    aulas: ['pesquisa-qualitativa', 'icp-persona-jtbd'],
    casos: ['dollar-shave-club-video', 'wise-transparencia'],
  },
}
