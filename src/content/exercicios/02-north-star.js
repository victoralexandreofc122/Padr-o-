export default {
    id: 'escolher-north-star',
    etapa: 'fundamentos',
    etapaNome: 'Fundamentos',
    titulo: 'Escolha sua North Star Metric e monte a árvore',
    tempo: 40,
    dificuldade: 'Iniciante',
    contexto:
      'Uma métrica-guia mal escolhida alinha a empresa na direção errada. Este exercício força a aplicação dos quatro critérios antes da escolha.',
    enunciado:
      'Liste três candidatas a North Star Metric, avalie cada uma contra os quatro critérios, escolha uma e decomponha em dois níveis até chegar em algo testável em duas semanas.',
    campos: [
      {
        id: 'candidatas',
        rotulo: 'Três candidatas a NSM',
        dica: 'Escreva as três antes de julgar qualquer uma.',
        linhas: 3,
      },
      {
        id: 'avaliacao',
        rotulo: 'Avaliação pelos 4 critérios',
        dica: 'Para cada candidata: representa valor ao cliente? antecede a receita? os times conseguem mover? é compreensível sem explicação?',
        linhas: 5,
      },
      {
        id: 'escolhida',
        rotulo: 'NSM escolhida e por quê',
        linhas: 2,
      },
      {
        id: 'arvore',
        rotulo: 'Árvore de métricas — dois níveis abaixo da NSM',
        dica: 'Nível 1: os fatores que multiplicam para formar a NSM. Nível 2: o que compõe cada fator.',
        linhas: 6,
      },
      {
        id: 'alavanca',
        rotulo: 'Uma alavanca do nível 2 que dá para testar em 2 semanas',
        linhas: 2,
      },
      {
        id: 'contra',
        rotulo: 'Contra-métrica que não pode piorar',
        dica: 'Pergunte: qual é o atalho destrutivo mais provável para inflar essa NSM?',
        linhas: 2,
      },
    ],
    modeloResposta: [
      {
        t: 'p',
        texto:
          '**Candidatas (e-commerce de nicho):** (1) pedidos por mês; (2) clientes que recompraram em 90 dias; (3) receita mensal.',
      },
      {
        t: 'p',
        texto:
          '**Avaliação:** receita reprova no critério "antecede a receita" — é o próprio resultado. Pedidos por mês passa em três critérios mas é facilmente inflada com cupom. Clientes que recompraram em 90 dias passa nos quatro: só sobe se o produto e a entrega foram bons, antecede a receita futura e todo time consegue influenciar.',
      },
      {
        t: 'p',
        texto:
          '**Árvore:** NSM = base de clientes ativos × taxa de recompra em 90 dias. Nível 2 da taxa de recompra: satisfação com a primeira entrega × relevância da comunicação pós-compra × facilidade de recomprar (login salvo, recompra em um clique).',
      },
      {
        t: 'p',
        texto:
          '**Alavanca testável:** e-mail de recompra no dia 45 com os itens comprados anteriormente pré-carregados no carrinho. **Contra-métrica:** margem de contribuição por pedido — para não comprar recompra com desconto.',
      },
    ],
    checklistQualidade: [
      'Descartei explicitamente pelo menos uma candidata, com justificativa',
      'Minha NSM pode cair quando o negócio piora',
      'Cheguei a uma alavanca concreta o suficiente para virar experimento',
      'Defini uma contra-métrica ligada ao atalho destrutivo mais provável',
    ],
    aulasRelacionadas: ['north-star-metric'],
  }
