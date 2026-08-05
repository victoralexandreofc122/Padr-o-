export default {
  id: 'servico-b2b',
  ordem: 6,
  titulo: 'Growth para serviço B2B e agências',
  categoria: 'Por modelo de negócio',
  resumo:
    'Capacidade limitada por pessoas, confiança como gargalo e crescimento que vem de dentro da carteira.',
  duracao: 12,
  modelos: ['servico'],
  tags: ['serviço', 'b2b', 'agência', 'consultoria'],
  blocos: [
    {
      t: 'p',
      texto:
        'Serviço B2B tem uma restrição que software não tem: **a entrega depende de pessoas**. Crescer significa contratar, e contratar mal derruba a qualidade — que é justamente o que sustenta a indicação, o principal canal do modelo. Por isso growth aqui é tanto sobre capacidade quanto sobre demanda.',
    },
    { t: 'h2', texto: 'O gargalo é confiança, não exposição' },
    {
      t: 'p',
      texto:
        'Ninguém contrata uma consultoria por causa de um anúncio. A decisão envolve risco reputacional de quem contrata, e por isso passa por confiança. Isso reordena completamente os canais:',
    },
    {
      t: 'tabela',
      colunas: ['Canal', 'Eficácia', 'Por quê'],
      linhas: [
        ['Indicação de cliente', 'Altíssima', 'Confiança transferida por quem já correu o risco'],
        ['Conteúdo de autoridade', 'Alta', 'Demonstra competência antes da conversa'],
        ['Rede de relacionamento', 'Alta', 'Mesma lógica da indicação, em rede mais ampla'],
        ['Eventos e palestras', 'Média-alta', 'Autoridade e contato direto no mesmo movimento'],
        ['Outbound bem-feito', 'Média', 'Funciona com ticket alto e ICP delimitado'],
        ['Mídia paga', 'Baixa', 'Gera lead frio para decisão que exige confiança'],
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'O canal mais negligenciado',
      texto:
        'Pedir indicação de forma sistemática. A maioria das agências espera a indicação acontecer sozinha. Um pedido estruturado, no momento em que o cliente acabou de receber um resultado, é o experimento de maior retorno neste modelo — e custa uma conversa.',
    },
    { t: 'h2', texto: 'Crescer dentro da carteira' },
    {
      t: 'p',
      texto:
        'Vender mais para quem já é cliente não tem CAC, não tem ciclo de venda e não tem construção de confiança. Em serviço, onde o ciclo comercial é longo, isso pesa ainda mais do que em SaaS.',
    },
    {
      t: 'ol',
      itens: [
        '**Escopo adicional:** um projeto novo dentro do mesmo cliente, em outra frente.',
        '**Outra área da empresa:** o mesmo serviço para outro departamento ou unidade.',
        '**Retainer:** transformar projeto pontual em contrato recorrente é a mudança que mais estabiliza o negócio.',
        '**Aumento de escopo por resultado:** quando você comprova retorno, ampliar fica fácil de justificar.',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'O risco da concentração',
      texto:
        'Crescer dentro da carteira aumenta a dependência. Se um cliente passa de 25% da receita, o negócio está refém dele — e isso muda a dinâmica de negociação, de preço e até de escopo. Acompanhe a participação do maior cliente como métrica de risco.',
    },
    { t: 'h2', texto: 'Produtizar o serviço' },
    {
      t: 'p',
      texto:
        'Serviço totalmente sob medida não escala: cada venda é uma negociação, cada entrega é um projeto novo e a margem é imprevisível. Produtizar significa transformar parte da entrega em escopo fechado, com preço e prazo conhecidos.',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Ganhos da produtização',
        itens: [
          'Venda mais rápida: o cliente entende o que vai receber',
          'Margem previsível, porque o esforço é conhecido',
          'Time júnior consegue executar com processo definido',
          'Permite vender uma oferta de entrada de menor risco',
        ],
      },
      ruim: {
        titulo: 'O que se perde',
        itens: [
          'Menos flexibilidade para casos atípicos',
          'Preço fica comparável — e portanto negociável',
          'Exige disciplina para recusar o que está fora do escopo',
        ],
      },
    },
    { t: 'h2', texto: 'A oferta de entrada' },
    {
      t: 'p',
      texto:
        'Ciclo de venda longo costuma travar em risco percebido. Uma oferta de entrada pequena — diagnóstico, auditoria, projeto piloto — reduz esse risco e transforma a decisão grande em uma pequena.',
    },
    {
      t: 'p',
      texto:
        'Além de converter melhor, ela qualifica: cliente que não paga pelo diagnóstico raramente pagaria pelo projeto completo. E dá a você informação real antes de propor escopo.',
    },
    { t: 'h2', texto: 'Métricas do modelo' },
    {
      t: 'checklist',
      itens: [
        'Receita recorrente x pontual — quanto é previsível para os próximos meses',
        'Participação do maior cliente na receita (risco de concentração)',
        'Taxa de ocupação do time — abaixo de 60% queima margem, acima de 90% queima gente',
        'Margem por projeto, comparada com a margem estimada na proposta',
        'Percentual de clientes vindos de indicação',
        'Conversão de proposta em contrato e tempo médio do ciclo',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'A métrica-guia deste modelo',
      texto:
        '**Clientes atingindo a meta contratada no trimestre.** Ela alinha o time ao resultado do cliente em vez do esforço entregue — e é o resultado do cliente que gera renovação, expansão e indicação.',
    },
  ],
  aplicarHoje: [
    'Peça indicação a três clientes que receberam um bom resultado nas últimas semanas.',
    'Calcule a participação do seu maior cliente na receita total e defina um limite aceitável.',
    'Escolha uma parte do seu serviço para produtizar com escopo, prazo e preço fechados.',
  ],
  relacionados: {
    aulas: ['outbound-e-vendas', 'monetizacao-e-pricing', 'parcerias-comunidade-marketplaces'],
    casos: ['rd-station-educacao', 'gympass-b2b2c', 'hubspot-ferramenta-gratuita'],
  },
}
