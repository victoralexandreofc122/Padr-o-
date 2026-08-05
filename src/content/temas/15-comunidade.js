export default {
  id: 'comunidade',
  ordem: 15,
  titulo: 'Comunidade como canal',
  categoria: 'Canais e aquisição',
  resumo:
    'O canal mais lento de construir e o mais difícil de copiar — com o que esperar em cada fase.',
  duracao: 12,
  modelos: ['saas', 'infoproduto', 'ecommerce', 'servico'],
  tags: ['comunidade', 'retenção', 'indicação', 'marca'],
  blocos: [
    {
      t: 'p',
      texto:
        'Comunidade virou palavra da moda e, na prática, quase sempre significa um grupo de mensagens com o nome da empresa onde só a empresa fala. Comunidade de verdade é outra coisa: um espaço onde pessoas com o mesmo problema conversam **entre si**, e onde a empresa é útil sem ser protagonista.',
    },
    { t: 'h2', texto: 'O pré-requisito' },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Comunidade precisa de identidade compartilhada',
      texto:
        'O que une os membros não pode ser "todos compraram de nós". Precisa ser um problema, uma profissão, um objetivo ou uma identidade. Se a única coisa em comum é você, não há motivo para conversarem entre si — e sem isso não existe comunidade, existe uma lista.',
    },
    { t: 'h2', texto: 'O que esperar em cada fase' },
    {
      t: 'tabela',
      colunas: ['Fase', 'O que acontece', 'Retorno visível'],
      linhas: [
        [
          'Meses 1–3',
          'Você puxa quase todas as conversas; participação baixa',
          'Insight de produto e pesquisa qualitativa gratuita',
        ],
        [
          'Meses 4–9',
          'Alguns membros começam a responder uns aos outros',
          'Retenção dos participantes e conteúdo gerado',
        ],
        [
          'Meses 10–18',
          'Conversas acontecem sem você; surgem lideranças naturais',
          'Indicação e redução de carga de suporte',
        ],
        [
          'Depois de 18 meses',
          'A comunidade tem vida própria e atrai gente de fora',
          'Aquisição — e uma vantagem difícil de copiar',
        ],
      ],
      nota:
        'Prazos indicativos. O ponto é o formato da curva: o retorno em aquisição vem por último.',
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O motivo mais comum de fracasso',
      texto:
        'Esperar aquisição em 90 dias. Comunidade retorna primeiro em **retenção e aprendizado**; aquisição vem depois de mais de um ano. Quem monta esperando CAC baixo no trimestre desiste exatamente na fase em que ela começaria a funcionar.',
    },
    { t: 'h2', texto: 'Começando pequeno' },
    {
      t: 'p',
      texto:
        'Não é preciso plataforma, cargo dedicado nem projeto de seis meses. As três formas mais baratas de começar e descobrir se faz sentido:',
    },
    {
      t: 'ol',
      itens: [
        '**Encontro online mensal de 45 minutos** com 15 clientes, sobre um tema deles — não sobre o seu produto. Custo zero e retorno imediato em insight.',
        '**Grupo com os 30 clientes mais engajados**, com uma pergunta boa por semana feita por você.',
        '**Newsletter que responde dúvidas enviadas pelos leitores**, citando quem perguntou. Cria pertencimento sem exigir plataforma.',
      ],
    },
    {
      t: 'p',
      texto:
        'Se qualquer um dos três gerar conversa espontânea depois de dois meses, existe base para algo maior. Se não gerar, você economizou o investimento — e essa é a informação que você queria.',
    },
    { t: 'h2', texto: 'O que sustenta a participação' },
    {
      t: 'checklist',
      itens: [
        '**Ritual:** encontro recorrente com data fixa, formato reconhecível',
        '**Alguém responsável**, com tempo alocado de verdade — comunidade sem dono morre em silêncio',
        '**Regras claras** sobre autopromoção, respeito e escopo',
        '**Reconhecimento:** destacar quem contribui é o combustível mais barato que existe',
        '**Resposta rápida no começo:** nada mata mais rápido que pergunta sem resposta',
        '**A empresa útil, não vendedora:** venda dentro da comunidade destrói a confiança que a sustenta',
      ],
    },
    { t: 'h2', texto: 'Onde a comunidade paga a conta' },
    {
      t: 'ul',
      itens: [
        '**Retenção:** quem participa de comunidade cancela menos — há um custo social de sair, além do funcional.',
        '**Suporte:** membros respondem uns aos outros, reduzindo volume de chamados.',
        '**Pesquisa:** é o grupo mais acessível e mais sincero para testar ideias e entender objeções.',
        '**Conteúdo:** as dúvidas da comunidade são a melhor fonte de pauta que existe.',
        '**Indicação:** membros engajados indicam mais, e indicam melhor — porque sabem para quem o produto serve.',
        '**Contratação:** comunidades maduras viram fonte de talento que já conhece o produto.',
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A métrica que importa',
      texto:
        'Não é número de membros — vaidade pura. É a **proporção de mensagens que não são suas** e o número de membros que participam ativamente por mês. Uma comunidade de 200 pessoas em que 40 conversam vale muito mais que uma de 5.000 em silêncio.',
    },
    { t: 'h2', texto: 'Programa de embaixadores' },
    {
      t: 'p',
      texto:
        'Uma evolução natural: identificar os 20 membros mais engajados e dar a eles acesso antecipado, palco e reconhecimento. Custa muito pouco e produz defensores que falam por você em lugares onde você não está.',
    },
    {
      t: 'p',
      texto:
        'O que funciona como recompensa nesse grupo raramente é dinheiro: é status, acesso e influência sobre o produto. Quem participa por dinheiro não é embaixador — é afiliado, e isso é outro programa.',
    },
  ],
  aplicarHoje: [
    'Responda: o que uniria seus clientes além de terem comprado de você? Se não houver resposta, comunidade não é o caminho agora.',
    'Marque um encontro online de 45 minutos com 15 clientes sobre um tema deles.',
    'Liste seus 20 clientes mais engajados — é a semente de qualquer programa de embaixadores.',
  ],
  relacionados: {
    aulas: ['parcerias-comunidade-marketplaces', 'referral-e-loops-virais'],
    casos: ['notion-templates', 'glossier-comunidade', 'rd-station-educacao'],
  },
}
