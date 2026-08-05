export default {
  id: 'marketplace',
  ordem: 3,
  titulo: 'Growth para Marketplace',
  categoria: 'Por modelo de negócio',
  resumo:
    'O problema do ovo e da galinha, a escolha do lado difícil e por que densidade vence tamanho.',
  duracao: 13,
  modelos: ['marketplace'],
  tags: ['marketplace', 'dois lados', 'efeito de rede', 'liquidez'],
  blocos: [
    {
      t: 'p',
      texto:
        'Marketplace é o modelo mais difícil de começar e o mais defensável depois de pronto. A dificuldade tem nome: sem oferta não há demanda, e sem demanda a oferta vai embora. Resolver esse ciclo é praticamente todo o trabalho de growth nos primeiros anos.',
    },
    { t: 'h2', texto: 'Escolha o lado difícil e resolva na mão' },
    {
      t: 'p',
      texto:
        'Em quase todo marketplace, um dos lados é claramente mais difícil de conquistar. A estratégia que funciona é concentrar tudo nele e resolver o outro depois — inclusive com métodos que não escalam.',
    },
    {
      t: 'tabela',
      colunas: ['Marketplace', 'Lado difícil', 'Por quê'],
      linhas: [
        ['Hospedagem', 'Anfitriões', 'Exige confiança para abrir a casa a estranhos'],
        ['Delivery', 'Restaurantes', 'Precisam mudar operação e aceitar comissão'],
        ['Serviços', 'Profissionais qualificados', 'Já têm clientes e pouca necessidade'],
        ['Produtos usados', 'Vendedores', 'Dá trabalho anunciar e negociar'],
        ['Freelance', 'Contratantes', 'Precisam confiar em desconhecido para entregar'],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'Faça o que não escala',
      texto:
        'Cadastre os primeiros fornecedores pessoalmente. Tire as fotos. Escreva as descrições. Ligue para cada um. É lento, caro e é o caminho mais rápido — porque você descobre o que realmente trava a adesão, informação que nenhuma pesquisa entregaria.',
    },
    { t: 'h2', texto: 'Densidade vence tamanho' },
    {
      t: 'p',
      texto:
        'O erro estratégico mais comum é abrir em muitas cidades ou categorias ao mesmo tempo. Marketplaces funcionam por rede **local**: o comprador quer opções perto, não opções em outro estado.',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Densidade',
        itens: [
          'Um bairro com 40 fornecedores e espera de 20 minutos',
          'Uma categoria com sortimento completo',
          'Experiência boa o bastante para gerar recompra',
          'Referência local: "aqui todo mundo usa"',
        ],
      },
      ruim: {
        titulo: 'Dispersão',
        itens: [
          'Dez cidades com 4 fornecedores cada',
          'Vinte categorias com dois itens em cada',
          'Busca que quase sempre volta vazia',
          'Ninguém volta, e o fornecedor sai por falta de pedido',
        ],
      },
    },
    { t: 'h2', texto: 'Liquidez: a métrica que realmente importa' },
    {
      t: 'p',
      texto:
        'GMV é métrica de vaidade em marketplace — pode crescer com subsídio enquanto a empresa queima caixa. A métrica de saúde é a **liquidez**: qual percentual da oferta efetivamente transaciona, e em quanto tempo.',
    },
    {
      t: 'ul',
      itens: [
        '**Liquidez da oferta:** % dos anúncios ou fornecedores que fecham negócio no período. Baixa significa fornecedor frustrado, que sai.',
        '**Liquidez da demanda:** % das buscas que terminam em transação. Baixa significa comprador frustrado, que não volta.',
        '**Tempo até a primeira transação:** quanto demora para um novo participante ter sucesso. Quanto maior, maior a evasão.',
        '**Recompra do comprador e recorrência do fornecedor:** provam que a experiência funcionou dos dois lados.',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Cuidado com a desintermediação',
      texto:
        'Depois de se conhecerem pela plataforma, comprador e fornecedor tendem a negociar por fora para evitar a comissão — especialmente em serviços recorrentes de ticket alto. A defesa não é punir: é agregar valor no fluxo (pagamento seguro, garantia, resolução de conflito, histórico) que torne sair mais caro do que ficar.',
    },
    { t: 'h2', texto: 'Take rate: o equilíbrio delicado' },
    {
      t: 'p',
      texto:
        'O take rate sustentável é proporcional ao que a plataforma resolve. Se você só apresenta as partes, a comissão precisa ser baixa. Se você cuida de pagamento, logística, garantia e disputa, ela pode ser bem maior.',
    },
    {
      t: 'p',
      texto:
        'Aumentar o take rate sem aumentar o valor entregue empurra os melhores fornecedores para fora — e são justamente eles que sustentam a experiência do comprador.',
    },
    { t: 'h2', texto: 'Subsídio: quando faz sentido' },
    {
      t: 'checklist',
      itens: [
        'O subsídio tem data de término definida antes de começar',
        'Existe uma métrica de saída clara (recompra sem incentivo, densidade mínima atingida)',
        'A conta de quanto custa atingir densidade em uma praça está feita',
        'Você sabe quanto essa praça gera depois de madura — e a conta fecha',
        'O comportamento pós-subsídio está sendo medido, não presumido',
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'Subsídio permanente compra volume, não hábito',
      texto:
        'Se a recompra sem cupom não sobe ao longo do tempo, o subsídio não está construindo nada: está apenas alugando transações. Meça a recompra do público que já passou pela fase de incentivo antes de expandir para a próxima praça.',
    },
  ],
  aplicarHoje: [
    'Defina qual é o seu lado difícil e concentre 80% do esforço nele por um trimestre.',
    'Escolha uma única praça ou categoria e busque densidade nela antes de abrir a próxima.',
    'Meça a liquidez dos dois lados: % da oferta que transaciona e % das buscas que viram transação.',
  ],
  relacionados: {
    aulas: ['funil-aarrr-e-flywheel', 'canais-e-bullseye'],
    casos: ['airbnb-craigslist', 'airbnb-fotografia', 'ifood-dois-lados', 'shopify-ecossistema'],
  },
}
