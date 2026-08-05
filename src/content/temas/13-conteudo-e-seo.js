export default {
  id: 'conteudo-e-seo',
  ordem: 13,
  titulo: 'Conteúdo e SEO na prática',
  categoria: 'Canais e aquisição',
  resumo:
    'Como montar uma operação de conteúdo que gera cliente, com o processo, o calendário e as métricas certas.',
  duracao: 13,
  modelos: ['saas', 'servico', 'ecommerce', 'infoproduto'],
  tags: ['seo', 'conteúdo', 'orgânico', 'processo'],
  blocos: [
    {
      t: 'p',
      texto:
        'A aula da trilha cobre a estratégia de SEO. Este tema é sobre a **operação**: como escolher pautas, com que frequência publicar, quem escreve, como distribuir e como saber se está funcionando antes de um ano passar.',
    },
    { t: 'h2', texto: 'O erro de sequência mais caro' },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'Publicar antes de ter o que vender ali',
      texto:
        'Muita empresa produz dezenas de artigos de topo de funil e só depois pergunta como converter aquilo. O caminho inverso é melhor: comece pelas pautas de intenção comercial — que convertem hoje e financiam o conteúdo de topo, que só compensa depois.',
    },
    { t: 'h2', texto: 'Escolhendo pautas com método' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Liste as perguntas reais',
          texto:
            'Pegue com vendas e suporte as dúvidas que mais se repetem. Cada dúvida recorrente é uma pauta com demanda garantida e conversão alta — porque quem pergunta está decidindo.',
        },
        {
          titulo: 'Verifique a intenção, não o volume',
          texto:
            'Classifique cada pauta em transacional, comercial ou informacional. Comece pelas duas primeiras, mesmo com volume pequeno.',
        },
        {
          titulo: 'Avalie se você pode vencer',
          texto:
            'Olhe quem está nos primeiros resultados. Se são grandes portais com anos de autoridade, escolha uma variação mais específica em vez de disputar de frente.',
        },
        {
          titulo: 'Defina o ativo da página',
          texto:
            'O que essa página oferece além do texto? Modelo, calculadora, planilha, checklist. É o que gera conversão e, de quebra, links.',
        },
      ],
    },
    { t: 'h2', texto: 'Frequência: constância vence volume' },
    {
      t: 'p',
      texto:
        'Publicar 4 conteúdos por mês durante 12 meses supera 20 conteúdos em dois meses seguidos de silêncio. O motivo é o mesmo do ritmo de experimentação: o efeito é composto e a interrupção zera o acúmulo de autoridade.',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Operação sustentável',
        itens: [
          'Frequência que você consegue manter por 12 meses',
          'Atualizar conteúdo existente também conta como produção',
          'Um formato principal, feito bem',
          'Calendário definido com um trimestre de antecedência',
        ],
      },
      ruim: {
        titulo: 'Operação que morre em três meses',
        itens: [
          'Meta de publicação incompatível com a equipe real',
          'Cinco formatos ao mesmo tempo, todos medianos',
          'Depender de uma pessoa que também faz outras dez coisas',
          'Publicar sem processo de revisão nem de distribuição',
        ],
      },
    },
    { t: 'h2', texto: 'Atualizar rende mais que publicar' },
    {
      t: 'p',
      texto:
        'Depois de um ano de operação, a decisão de maior retorno costuma ser revisar o que já existe. Uma página que já ranqueia tem autoridade acumulada — melhorá-la é mais barato e mais rápido que construir outra do zero.',
    },
    {
      t: 'checklist',
      itens: [
        'A cada semestre, revisar os 10 conteúdos que mais trazem tráfego',
        'Atualizar dados, exemplos e prints desatualizados',
        'Responder as perguntas seguintes que o leitor teria (as sugestões do buscador ajudam)',
        'Adicionar o ativo da página, se ainda não houver',
        'Corrigir a conversão: a página tem um próximo passo claro?',
      ],
    },
    { t: 'h2', texto: 'Distribuição: publicar não é distribuir' },
    {
      t: 'p',
      texto:
        'Conteúdo publicado e não distribuído depende exclusivamente de busca — que leva meses. Distribuir acelera o retorno e gera os primeiros sinais de que a pauta funciona.',
    },
    {
      t: 'ul',
      itens: [
        '**Lista própria:** o canal mais eficiente e o mais esquecido. Envie sempre.',
        '**Comunidades onde o público já está**, quando a contribuição for genuína — divulgação disfarçada queima a marca.',
        '**Reaproveitamento:** um artigo vira publicação em rede social, roteiro de vídeo e trecho de newsletter.',
        '**Time de vendas:** conteúdo é material de apoio comercial. Avise quando publicar algo que responde objeção comum.',
      ],
    },
    { t: 'h2', texto: 'Medindo antes do ano completar' },
    {
      t: 'p',
      texto:
        'SEO demora, mas você não precisa esperar 12 meses para saber se está no caminho. Indicadores antecedentes que aparecem antes do tráfego:',
    },
    {
      t: 'tabela',
      colunas: ['Prazo', 'O que já deveria aparecer'],
      linhas: [
        ['1 mês', 'Páginas indexadas e aparecendo para o termo exato'],
        ['2–3 meses', 'Impressões crescendo; posições melhorando mesmo fora do topo'],
        ['3–6 meses', 'Primeiro tráfego relevante nas pautas de cauda longa'],
        ['6–12 meses', 'Conversões atribuídas ao orgânico e crescimento composto'],
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'A métrica que justifica o investimento',
      texto:
        'Não é tráfego nem posição: é **clientes vindos do orgânico** e a **participação do não pago no total de aquisições**. A segunda é a métrica estratégica do canal — ela mede o quanto o seu crescimento deixou de ser alugado.',
    },
  ],
  aplicarHoje: [
    'Peça a vendas e suporte as 10 dúvidas mais frequentes e transforme cada uma em pauta.',
    'Escolha uma frequência de publicação que você consegue manter por 12 meses — e reduza se necessário.',
    'Revise o conteúdo que mais traz tráfego hoje e verifique se ele tem um próximo passo claro.',
  ],
  relacionados: {
    aulas: ['seo-e-conteudo', 'canais-e-bullseye'],
    casos: ['zapier-seo-programatico', 'canva-templates-seo', 'ahrefs-ferramentas-gratuitas', 'hubspot-ferramenta-gratuita', 'rd-station-educacao'],
  },
}
