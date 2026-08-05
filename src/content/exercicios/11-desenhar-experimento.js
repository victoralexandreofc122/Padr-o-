export default {
  id: 'desenhar-experimento',
  etapa: 'experimentacao',
  etapaNome: 'Experimentação',
  ordem: 1,
  titulo: 'Desenhe um experimento completo antes de rodar',
  tempo: 40,
  dificuldade: 'Intermediário',
  contexto:
    'Um experimento mal desenhado produz conclusão errada com aparência de rigor — pior do que não ter testado. Este exercício é o brief que evita isso.',
  enunciado:
    'Pegue a hipótese de maior score do seu backlog e desenhe o experimento inteiro: métrica, contra-métricas, amostra, duração e decisão pré-combinada.',
  campos: [
    {
      id: 'hipotese',
      rotulo: 'A hipótese completa (evidência, mudança, público, efeito, critério)',
      linhas: 4,
    },
    {
      id: 'metrica',
      rotulo: 'Métrica principal — uma só',
      dica: 'Com duas ou três, alguma sempre sobe e o teste sempre "vence".',
      linhas: 2,
    },
    {
      id: 'contra',
      rotulo: 'Contra-métricas que não podem piorar',
      dica: 'Pergunte: qual é o jeito de ganhar nessa métrica e perder no negócio?',
      linhas: 2,
    },
    {
      id: 'amostra',
      rotulo: 'Amostra necessária por variação e duração mínima',
      dica: 'Use a calculadora na página de Hipóteses. Mínimo de 2 ciclos semanais completos.',
      linhas: 3,
    },
    {
      id: 'viabilidade',
      rotulo: 'Com o seu volume, o teste é viável? Se não, qual é o plano B?',
      dica: 'Plano B: mudança maior, métrica mais frequente, ou pesquisa qualitativa.',
      linhas: 3,
    },
    {
      id: 'decisao',
      rotulo: 'Decisão pré-combinada para cada resultado possível',
      dica: 'Vence → escala. Perde → mata. Inconclusivo com amostra → encerra. Inconclusivo sem amostra → roda mais.',
      linhas: 3,
    },
    {
      id: 'riscos',
      rotulo: 'Checagem: feriado, campanha ou lançamento no período? Divisão fixa por usuário?',
      linhas: 2,
    },
  ],
  modeloResposta: [
    {
      t: 'p',
      texto:
        '**Hipótese:** "Porque 65% dos cadastros nunca criam o primeiro projeto e 4 de 6 pessoas no teste de usabilidade travaram na tela vazia, acreditamos que carregar 3 projetos de exemplo para novos cadastros vai aumentar a taxa de ativação. Saberemos que funcionou se ela sair de 35% para 45% em 4 semanas."',
    },
    {
      t: 'p',
      texto:
        '**Métrica principal:** taxa de ativação (criou o primeiro projeto próprio em 7 dias). **Contra-métricas:** retenção em D30 dos ativados e taxa de conversão em pagante — para garantir que não estamos apenas inflando um número intermediário.',
    },
    {
      t: 'p',
      texto:
        '**Amostra:** com baseline de 35% e efeito relativo de ~29%, a calculadora indica cerca de 380 por variação. Com 600 cadastros/mês, são ~26 dias. **Duração:** 4 semanas (respeitando os 2 ciclos semanais).',
    },
    {
      t: 'p',
      texto:
        '**Decisão pré-combinada:** vence → implementa para todos e itera testando 5 exemplos. Perde → mata e investiga se a tela vazia era mesmo o problema. Inconclusivo → verifica a amostra real antes de concluir qualquer coisa. **Checagem:** há um feriado prolongado na semana 3; vamos estender o teste em 4 dias.',
    },
  ],
  checklistQualidade: [
    'A hipótese tem evidência quantitativa e qualitativa',
    'Existe apenas uma métrica principal',
    'As contra-métricas cobrem o modo mais provável de "ganhar errado"',
    'Calculei a amostra e confirmei que o teste é viável no meu volume',
    'A decisão para cada resultado foi combinada antes de rodar',
    'Conferi o calendário e a forma de divisão do público',
  ],
  aulasRelacionadas: ['desenho-de-experimentos', 'estatistica-pratica', 'escrever-hipoteses'],
}
