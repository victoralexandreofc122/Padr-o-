export default {
  id: 'aha-moment',
  etapa: 'retencao',
  etapaNome: 'Ativação e Retenção',
  ordem: 1,
  titulo: 'Encontre o aha moment do seu produto',
  tempo: 60,
  dificuldade: 'Avançado',
  contexto:
    'Sem um momento de valor definido, o onboarding não tem alvo e a ativação não tem métrica. Este exercício é o que transforma "melhorar a experiência" em um número que o time persegue.',
  enunciado:
    'Compare clientes retidos há 6+ meses com os que saíram no primeiro mês, encontre o comportamento que separa os dois grupos, defina o limiar e desenhe como validará a causalidade.',
  campos: [
    {
      id: 'grupos',
      rotulo: 'Tamanho dos dois grupos e como você os definiu',
      dica: 'Idealmente 50+ pessoas em cada. Se não tiver, use o que tem e anote a limitação.',
      linhas: 2,
    },
    {
      id: 'comportamentos',
      rotulo: 'Comportamentos da primeira semana que você comparou',
      dica: 'Convidou alguém, importou dados, criou N itens, integrou algo, usou em N dias distintos.',
      linhas: 4,
    },
    {
      id: 'contraste',
      rotulo: 'Para cada comportamento: % do grupo retido x % do grupo que saiu',
      dica: 'Procure o maior contraste: presente em quase todo o primeiro grupo e raro no segundo.',
      linhas: 5,
    },
    {
      id: 'limiar',
      rotulo: 'O comportamento escolhido e o limiar (quantidade e prazo)',
      dica: 'Teste valores: 1, 3, 5, 7. Qual maximiza a diferença de retenção entre quem passou e quem não passou?',
      linhas: 3,
    },
    {
      id: 'validacao',
      rotulo: 'Como você vai validar a causalidade?',
      dica: 'Leve deliberadamente um grupo até o comportamento e compare com um controle. Se a retenção não subir, era só correlação.',
      linhas: 3,
    },
  ],
  modeloResposta: [
    {
      t: 'p',
      texto:
        '**Grupos:** 84 clientes ativos há 6+ meses e 61 que saíram no primeiro mês.',
    },
    {
      t: 'p',
      texto:
        '**Maior contraste:** "convidou pelo menos 1 colega na primeira semana" — presente em 79% do grupo retido e em 11% do grupo que saiu. Nenhum outro comportamento chegou perto desse contraste.',
    },
    {
      t: 'p',
      texto:
        '**Limiar testado:** com 1 colega, a retenção em D30 é de 54%; com 2, sobe para 71%; com 3, chega a 74% (ganho marginal pequeno). O alvo definido foi **2 colegas convidados em 7 dias**.',
    },
    {
      t: 'p',
      texto:
        '**Validação:** metade dos novos cadastros receberá o convite a colegas como passo destacado do onboarding; a outra metade segue o fluxo atual. Se a retenção em D30 do grupo tratado subir de forma consistente, é causa. Se não subir, era correlação — e teríamos otimizado a coisa errada por meses.',
    },
  ],
  checklistQualidade: [
    'Comparei dois grupos reais, não apenas olhei os clientes bons',
    'Testei vários comportamentos, não só o que eu já suspeitava',
    'Testei diferentes limiares em vez de escolher um número arbitrário',
    'Planejei a validação de causalidade com grupo de controle',
    'Se nenhum comportamento separou os grupos, registrei isso como achado sobre o produto',
  ],
  aulasRelacionadas: ['ativacao-e-aha-moment', 'retencao-e-coortes'],
}
