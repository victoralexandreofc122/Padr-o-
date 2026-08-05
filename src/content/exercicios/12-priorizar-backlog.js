export default {
  id: 'priorizar-backlog',
  etapa: 'experimentacao',
  etapaNome: 'Experimentação',
  ordem: 2,
  titulo: 'Priorize seu backlog com método explícito',
  tempo: 40,
  dificuldade: 'Intermediário',
  contexto:
    'Sem método explícito, a priorização fica com quem tem mais senioridade ou insistência. Este exercício tira o viés da sala e produz uma fila que o time consegue defender.',
  enunciado:
    'Liste 8 a 10 ideias do seu backlog, escolha um método (ICE, RICE ou PXL), aplique a todas sem exceção e compare a ordem resultante com a sua intuição inicial.',
  campos: [
    {
      id: 'ideias',
      rotulo: 'As 8 a 10 ideias, com a evidência que sustenta cada uma',
      dica: 'Ideia sem evidência não deveria estar no backlog — mande para a lista de pesquisa.',
      linhas: 6,
    },
    {
      id: 'metodo',
      rotulo: 'Método escolhido e por quê',
      dica: 'ICE para backlog pequeno; RICE para itens de tamanhos diferentes; PXL para CRO e times grandes.',
      linhas: 2,
    },
    {
      id: 'scores',
      rotulo: 'Score de cada ideia, com a justificativa de cada nota',
      dica: 'Uma frase por nota. "Confiança 8 porque 4 entrevistas apontaram esse atrito" é auditável; "confiança 8" não é.',
      linhas: 8,
    },
    {
      id: 'esforco',
      rotulo: 'Quem estimou o esforço?',
      dica: 'Precisa ser quem vai implementar. Quem propõe sempre acha que "é rapidinho".',
      linhas: 2,
    },
    {
      id: 'ordem',
      rotulo: 'A ordem final x a ordem que você imaginava antes de calcular',
      dica: 'Divergências são o ponto do exercício: é onde o método corrigiu o viés.',
      linhas: 4,
    },
  ],
  modeloResposta: [
    {
      t: 'p',
      texto:
        '**Método:** RICE, porque as ideias têm tamanhos muito diferentes — de mudar um texto a construir uma importação de dados.',
    },
    {
      t: 'p',
      texto:
        '**Exemplo de cálculo:** "Simplificar o cadastro": alcance 6.000/mês (todos que chegam à página), impacto 1 (médio), confiança 80% (dado de funil + teste de usabilidade), esforço 1 semana → RICE = 4.800.',
    },
    {
      t: 'p',
      texto:
        '"Redesenhar a tela de configurações": alcance 300/mês, impacto 2, confiança 70%, esforço 4 semanas → RICE = 105.',
    },
    {
      t: 'p',
      texto:
        '**Divergência com a intuição:** eu colocaria o redesenho em primeiro por parecer mais ambicioso. O cálculo mostrou diferença de 45 vezes a favor do cadastro. A engenharia também elevou o esforço da importação de dados de 2 para 6 semanas, o que a derrubou do topo para o fim da fila.',
    },
  ],
  checklistQualidade: [
    'Apliquei o mesmo método a todas as ideias, sem exceção',
    'Cada nota tem uma frase de justificativa auditável',
    'Quem implementa estimou o esforço',
    'Removi do backlog as ideias sem nenhuma evidência',
    'Comparei a ordem final com a minha intuição e entendi as divergências',
  ],
  aulasRelacionadas: ['priorizacao-ice-rice-pxl', 'escrever-hipoteses'],
}
