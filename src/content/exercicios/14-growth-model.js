export default {
  id: 'growth-model-planilha',
  etapa: 'maquina',
  etapaNome: 'Máquina de Growth',
  ordem: 2,
  titulo: 'Monte seu growth model e descubra a alavanca real',
  tempo: 60,
  dificuldade: 'Avançado',
  contexto:
    'A intuição do time sobre qual alavanca importa mais está errada com frequência. A análise de sensibilidade responde isso em minutos e reordena o backlog inteiro.',
  enunciado:
    'Monte um modelo de 12 meses com as suas entradas reais, rode a análise de sensibilidade (+10% em cada entrada, uma por vez) e teste a viabilidade da sua meta.',
  campos: [
    {
      id: 'entradas',
      rotulo: 'Suas entradas reais do último mês fechado',
      dica: 'Tráfego, conversão, ativação, conversão em pagante, churn mensal, ticket médio, margem bruta.',
      linhas: 4,
    },
    {
      id: 'projecao',
      rotulo: 'Resultado da projeção de 12 meses mantendo tudo constante',
      dica: 'Clientes no fim = início + novos − perdidos. Repita mês a mês.',
      linhas: 3,
    },
    {
      id: 'sensibilidade',
      rotulo: 'Sensibilidade: efeito de +10% em cada entrada, uma por vez',
      dica: 'Ordene do maior para o menor efeito na receita de 12 meses.',
      linhas: 6,
    },
    {
      id: 'alavanca',
      rotulo: 'Qual alavanca venceu? Isso bateu com a sua intuição?',
      dica: 'Em negócios recorrentes, churn costuma dominar porque muda a taxa de acumulação. Confirme com os SEUS números.',
      linhas: 3,
    },
    {
      id: 'meta',
      rotulo: 'Sua meta do ano: o que precisaria ser verdade para atingi-la?',
      dica: 'Fixe a meta como saída e ajuste as entradas até chegar lá.',
      linhas: 4,
    },
    {
      id: 'plausibilidade',
      rotulo: 'Alguma dessas premissas é implausível? Qual e por quê?',
      dica: 'Compare com o seu histórico: você já atingiu esse patamar em algum mês?',
      linhas: 3,
    },
    {
      id: 'backlog',
      rotulo: 'Como isso reordena o seu backlog de experimentos?',
      linhas: 3,
    },
  ],
  modeloResposta: [
    {
      t: 'p',
      texto:
        '**Entradas:** 20.000 visitantes/mês, 3% de conversão em cadastro, 35% de ativação, 30% viram pagantes, churn de 5%/mês, ticket de R$ 200, margem de 72%.',
    },
    {
      t: 'p',
      texto:
        '**Sensibilidade (efeito na receita de 12 meses):** churn −10% → **+11%** e continua crescendo depois · ativação +10% → +10% · conversão +10% → +10% · tráfego +10% → +10%. Reduzir o churn em 20% chega a **+24%**, com a diferença aumentando a cada mês.',
    },
    {
      t: 'p',
      texto:
        '**Meta:** triplicar a receita em 12 meses. O modelo mostra que isso exigiria conversão de 5,5% (nosso recorde histórico é 3,4%) **e** churn de 3% ao mesmo tempo. A primeira premissa é implausível; a meta precisa ser ajustada ou o prazo estendido.',
    },
    {
      t: 'p',
      texto:
        '**Reordenação do backlog:** a régua de recuperação de pagamento e o alerta de contas em risco sobem para o topo, à frente dos testes de criativo — que moviam apenas o tráfego, a alavanca de menor efeito composto.',
    },
  ],
  checklistQualidade: [
    'Usei números reais do último mês fechado, não estimativas otimistas',
    'Testei uma entrada por vez, mantendo as demais constantes',
    'Comparei o resultado com a minha intuição prévia',
    'Testei a viabilidade da meta e identifiquei a premissa mais frágil',
    'O backlog foi reordenado com base no modelo, não na preferência',
  ],
  aulasRelacionadas: ['growth-model', 'escalar-e-matar'],
}
