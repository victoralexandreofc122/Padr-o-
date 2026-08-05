export default {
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
  }
