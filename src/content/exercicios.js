/* ==========================================================================
   Growth OS — Exercícios práticos
   As respostas ficam salvas no navegador e podem ser impressas em PDF.
   ========================================================================== */

export const EXERCICIOS = [
  {
    id: 'mapear-funil',
    etapa: 'fundamentos',
    etapaNome: 'Fundamentos',
    titulo: 'Mapeie o funil do seu negócio com números reais',
    tempo: 45,
    dificuldade: 'Iniciante',
    contexto:
      'Este é o exercício de maior retorno de toda a trilha. Sem o funil quantificado, qualquer decisão de growth é palpite — e a maioria das empresas nunca fez essa conta.',
    enunciado:
      'Preencha as cinco etapas do funil do seu negócio com o evento medível de cada uma e o número real do último mês fechado. Ao final, identifique a etapa com a maior perda absoluta de pessoas.',
    campos: [
      {
        id: 'aquisicao',
        rotulo: 'Aquisição — evento e número do último mês',
        dica: 'Ex.: "visitantes únicos no site: 18.400"',
        linhas: 2,
      },
      {
        id: 'ativacao',
        rotulo: 'Ativação — evento e número',
        dica: 'Qual comportamento indica que a pessoa experimentou o valor? Ex.: "criou o primeiro projeto: 210"',
        linhas: 2,
      },
      {
        id: 'retencao',
        rotulo: 'Retenção — evento e número',
        dica: 'Ex.: "ainda ativos 30 dias depois: 96"',
        linhas: 2,
      },
      {
        id: 'receita',
        rotulo: 'Receita — evento e número',
        dica: 'Ex.: "clientes pagantes novos: 63 · ticket médio: R$ 240"',
        linhas: 2,
      },
      {
        id: 'indicacao',
        rotulo: 'Indicação — evento e número',
        dica: 'Ex.: "clientes que indicaram alguém: 4". Se você não mede, escreva "não medimos" — isso já é um achado.',
        linhas: 2,
      },
      {
        id: 'gargalo',
        rotulo: 'Qual passagem perde mais gente em números absolutos?',
        dica: 'Calcule a perda de cada passagem (etapa anterior − etapa atual) e aponte a maior.',
        linhas: 3,
      },
      {
        id: 'lacunas',
        rotulo: 'Quais números você não conseguiu levantar?',
        dica: 'Cada lacuna aqui é um item do seu plano de instrumentação.',
        linhas: 3,
      },
    ],
    modeloResposta: [
      {
        t: 'p',
        texto:
          '**Exemplo preenchido — SaaS B2B:** Aquisição: 20.000 visitantes. Ativação: 600 cadastros → 210 criaram o primeiro projeto. Retenção: 147 ativos em D30. Receita: 63 pagantes, ticket R$ 290. Indicação: 5 clientes indicaram.',
      },
      {
        t: 'p',
        texto:
          '**Gargalo:** a passagem visitante → cadastro perde 19.400 pessoas em números absolutos, mas é uma perda esperada em topo de funil. A passagem que mais chama atenção é cadastro → ativação: 390 pessoas de 600 (65%) somem sem nunca criar um projeto. Dobrar a ativação de 35% para 70% levaria os pagantes de 63 para ~126 sem um real a mais em mídia.',
      },
      {
        t: 'p',
        texto:
          '**Lacunas encontradas:** não sabemos quantos clientes indicaram (não há rastreamento de origem por indicação) e não conseguimos separar retenção por canal de aquisição. Ambos entram no plano de instrumentação.',
      },
    ],
    checklistQualidade: [
      'Todos os números vêm de uma fonte real, não de estimativa de cabeça',
      'O evento de ativação é específico do meu produto, não uma definição genérica',
      'Calculei perda absoluta, não apenas percentual',
      'Anotei explicitamente o que não consigo medir hoje',
    ],
    aulasRelacionadas: ['funil-aarrr-e-flywheel', 'analise-de-funil'],
  },

  {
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
  },

  {
    id: 'reescrever-hipoteses',
    etapa: 'fundamentos',
    etapaNome: 'Fundamentos',
    titulo: 'Transforme opiniões em hipóteses testáveis',
    tempo: 30,
    dificuldade: 'Iniciante',
    contexto:
      'Toda empresa tem uma lista de "achismos" circulando em reuniões. Este exercício converte esse estoque em backlog de experimentos.',
    enunciado:
      'Liste cinco opiniões que circulam hoje na sua empresa sobre o que faria o negócio crescer. Reescreva cada uma como hipótese completa: evidência + mudança + efeito esperado + critério de sucesso com prazo.',
    campos: [
      {
        id: 'opinioes',
        rotulo: 'As cinco opiniões, como são ditas hoje',
        dica: 'Escreva do jeito que aparecem na reunião, sem melhorar.',
        linhas: 5,
      },
      {
        id: 'hipoteses',
        rotulo: 'As cinco reescritas como hipóteses completas',
        dica: 'Modelo: "Porque observamos [evidência], acreditamos que [mudança] para [público] vai [efeito] em [métrica]. Saberemos que funcionou se [métrica] for de [X] para [Y] em [prazo]."',
        linhas: 10,
      },
      {
        id: 'sem-evidencia',
        rotulo: 'Quais delas você não conseguiu embasar em nenhuma evidência?',
        dica: 'Essas não devem ser testadas ainda — elas viram pauta de pesquisa.',
        linhas: 3,
      },
    ],
    modeloResposta: [
      {
        t: 'p',
        texto:
          '**Opinião:** "Nosso preço está caro demais, por isso não vendemos."',
      },
      {
        t: 'p',
        texto:
          '**Hipótese:** "Porque 41% dos leads perdidos citaram preço como motivo principal na pesquisa de perda (evidência), acreditamos que criar um plano de entrada com 60% do escopo por 45% do preço (mudança) para pequenas empresas (público) vai aumentar a conversão de proposta em contrato (efeito). Saberemos que funcionou se a conversão sair de 14% para 20% em 8 semanas (critério)."',
      },
      {
        t: 'p',
        texto:
          '**Sem evidência:** "precisamos estar no TikTok" — não há nenhum dado indicando que o público está lá. Vira item de pesquisa, não de teste.',
      },
    ],
    checklistQualidade: [
      'Cada hipótese tem uma evidência concreta, não uma impressão',
      'Cada critério de sucesso tem número de partida, número de chegada e prazo',
      'Existe um resultado possível que provaria que estou errado',
      'Separei o que é hipótese do que ainda é pergunta de pesquisa',
    ],
    aulasRelacionadas: ['mentalidade-experimentacao', 'escrever-hipoteses'],
  },
]

export const EXERCICIOS_POR_ID = Object.fromEntries(EXERCICIOS.map((e) => [e.id, e]))

export function exerciciosDaEtapa(etapaId) {
  return EXERCICIOS.filter((e) => e.etapa === etapaId)
}
