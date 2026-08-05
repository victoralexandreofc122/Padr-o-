export default {
  id: 'auditoria-encerrar',
  etapa: 'maquina',
  etapaNome: 'Máquina de Growth',
  ordem: 3,
  titulo: 'Auditoria: o que deveria ser encerrado?',
  tempo: 35,
  dificuldade: 'Iniciante',
  contexto:
    'A decisão mais difícil de growth não é o que começar — é o que parar. Este exercício aplica critérios objetivos e costuma liberar tempo e verba que estavam presos em iniciativas medíocres.',
  enunciado:
    'Liste tudo que está rodando hoje (canais, campanhas, projetos, ferramentas) e aplique os critérios de encerramento a cada item. Termine escolhendo um para encerrar esta semana.',
  campos: [
    {
      id: 'inventario',
      rotulo: 'Tudo que está rodando hoje, com o custo mensal de cada item',
      dica: 'Inclua o custo em tempo do time, não apenas em dinheiro.',
      linhas: 6,
    },
    {
      id: 'criterios',
      rotulo: 'Para cada item, quantos critérios de encerramento ele cumpre?',
      dica: 'Gastou o orçamento sem chegar perto · CAC acima do teto por 3 semanas · clientes ativam/retêm abaixo da média · já houve iteração sem avanço · não há hipótese nova · só funciona com desconto agressivo · consome tempo desproporcional.',
      linhas: 6,
    },
    {
      id: 'sunk-cost',
      rotulo: 'Aplique a pergunta: "eu começaria isso hoje, sem nada investido?"',
      dica: 'Responda item por item. Onde a resposta for não, o investimento passado não é motivo para continuar.',
      linhas: 4,
    },
    {
      id: 'encerrar',
      rotulo: 'O que você vai encerrar esta semana, e qual é o motivo declarado?',
      dica: '"Encerramos porque o CAC ficou 2,5x acima do teto por seis semanas" é aprendizado. "Não deu certo" não é.',
      linhas: 3,
    },
    {
      id: 'realocacao',
      rotulo: 'Para onde vão o tempo e a verba liberados?',
      dica: 'Encerramento sem realocação vira apenas corte, e o time percebe.',
      linhas: 3,
    },
    {
      id: 'aposta',
      rotulo: 'Qual aposta de alto risco você vai proteger no próximo trimestre?',
      dica: 'Sem espaço reservado, a urgência do trimestre sempre consome as apostas.',
      linhas: 3,
    },
  ],
  modeloResposta: [
    {
      t: 'p',
      texto:
        '**Inventário:** 4 canais pagos, 1 programa de afiliados, 2 ferramentas de automação, 1 projeto de conteúdo em vídeo (2 pessoas, meio período).',
    },
    {
      t: 'p',
      texto:
        '**Critérios:** o canal de display cumpre 5 dos 7 — CAC 2,5x acima do teto por seis semanas, clientes ativam 40% abaixo da média, já houve uma iteração sem avanço, não há hipótese nova e só converte com cupom agressivo.',
    },
    {
      t: 'p',
      texto:
        '**Pergunta do custo afundado:** eu começaria o projeto de vídeo hoje, sabendo o que sei? Não — ele consome duas pessoas e produziu, em cinco meses, menos alcance que uma única página de conteúdo escrito.',
    },
    {
      t: 'p',
      texto:
        '**Encerramos:** o canal de display, com o motivo registrado no one-pager de canal. **Realocação:** a verba vai para o teste de parcerias com contadores; o tempo das duas pessoas vai para a régua de ciclo de vida, que estava parada há meses. **Aposta protegida:** construir a ferramenta gratuita de diagnóstico — alta chance de falhar, retorno desproporcional se funcionar.',
    },
  ],
  checklistQualidade: [
    'Listei o custo em tempo, não apenas em dinheiro',
    'Apliquei critérios objetivos em vez de julgar pela sensação',
    'Respondi honestamente a pergunta do custo afundado',
    'Defini um encerramento concreto com data e motivo declarado',
    'Realoquei explicitamente o tempo e a verba liberados',
    'Reservei espaço protegido para uma aposta de alto risco',
  ],
  aulasRelacionadas: ['escalar-e-matar', 'backlog-e-documentacao'],
}
