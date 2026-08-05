export default {
  id: 'escalar-e-matar',
  etapa: 'maquina',
  titulo: 'Escalar o que funciona, matar o que não funciona',
  resumo:
    'A decisão mais difícil de growth não é o que começar — é o que parar. E como escalar sem destruir o que estava dando certo.',
  duracao: 14,
  tags: ['processo', 'decisão', 'escala', 'gestão'],
  objetivos: [
    'Definir critérios objetivos para escalar, iterar ou matar',
    'Escalar sem quebrar a economia da operação',
    'Reconhecer o custo afundado e decidir apesar dele',
    'Encerrar iniciativas de forma que gere aprendizado, não trauma',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Times de growth costumam ser bons em começar coisas. Quase nenhum é bom em parar. O resultado é previsível: uma operação cheia de canais medíocres, campanhas mantidas por inércia e projetos que ninguém tem coragem de encerrar — todos consumindo a atenção que deveria ir para o que funciona.',
    },
    {
      t: 'citacao',
      texto:
        'O custo de manter algo medíocre não é o dinheiro gasto nele. É tudo o que você não fez porque estava ocupado mantendo aquilo.',
      autor: 'Princípio de custo de oportunidade aplicado a growth',
    },
    { t: 'h2', texto: 'A decisão em três caminhos' },
    {
      t: 'p',
      texto:
        'Todo experimento, canal ou iniciativa termina em um de três lugares. O erro é ter apenas dois — "continuar" e "continuar tentando".',
    },
    {
      t: 'tabela',
      colunas: ['Decisão', 'Quando', 'O que fazer'],
      linhas: [
        [
          '**Escalar**',
          'Bateu o critério com folga e a economia se sustenta',
          'Aumentar investimento gradualmente e monitorar o CAC marginal',
        ],
        [
          '**Iterar**',
          'Ficou perto do critério e há hipótese nova plausível',
          'Uma rodada mais, com mudança específica — não repetição',
        ],
        [
          '**Matar**',
          'Ficou longe, ou não há hipótese nova a testar',
          'Encerrar, documentar o motivo e realocar o esforço',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'A regra da iteração única',
      texto:
        'Iterar é legítimo **uma vez**. A partir da segunda ou terceira rodada sem avanço, "iterar" virou eufemismo para não admitir que a hipótese estava errada. Combine esse limite antes, para não precisar discuti-lo no calor da decisão.',
    },
    { t: 'h2', texto: 'Escalando sem quebrar' },
    {
      t: 'p',
      texto:
        'Escalar não é apenas aumentar o orçamento. É aumentar o volume mantendo a economia de pé — e a economia costuma piorar com a escala, por razões estruturais.',
    },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Aumente de 20% a 30% por semana',
          texto:
            'Saltos grandes reiniciam o aprendizado dos algoritmos, atropelam a capacidade operacional e distorcem completamente a leitura do resultado.',
        },
        {
          titulo: 'Acompanhe o CAC marginal, não o médio',
          texto:
            'O que importa é quanto custou o **último lote** de clientes. O CAC médio histórico esconde a deterioração até ela ficar grande demais para consertar.',
        },
        {
          titulo: 'Espere e aceite que o CAC suba',
          texto:
            'O público mais barato e mais propenso se esgota primeiro. Defina de antemão o CAC máximo em que ainda vale continuar — e respeite.',
        },
        {
          titulo: 'Verifique se a qualidade se manteve',
          texto:
            'Compare ativação, retenção e ticket dos clientes vindos da fase de escala com os da fase inicial. É comum a economia parecer boa e a qualidade ter caído.',
        },
        {
          titulo: 'Cheque a capacidade operacional',
          texto:
            'Suporte, entrega, implantação e onboarding aguentam o novo volume? Escalar aquisição além da capacidade de atender destrói a retenção e a reputação — e o estrago demora meses para reverter.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O padrão que se repete em toda escala malfeita',
      texto:
        'Canal funciona bem em escala pequena → orçamento é multiplicado por cinco de uma vez → CAC dobra, ativação cai e o suporte não dá conta → o canal é declarado "saturado" e desligado. Na maioria das vezes ele não saturou: foi escalado rápido demais para a operação acompanhar.',
    },
    { t: 'h2', texto: 'Matar: por que é tão difícil' },
    {
      t: 'p',
      texto:
        'Encerrar uma iniciativa esbarra em três forças psicológicas conhecidas, e reconhecê-las já reduz metade do problema:',
    },
    {
      t: 'ul',
      itens: [
        '**Custo afundado.** "Já investimos seis meses nisso." O que já foi gasto não volta com nenhuma decisão — a única pergunta legítima é sobre o retorno **daqui para frente**.',
        '**Custo político.** Alguém defendeu aquilo publicamente e encerrar parece admitir erro. Por isso a decisão precisa ser do processo, com critério definido antes, e não de uma pessoa.',
        '**Esperança de virada.** "Está quase dando certo." Às vezes é verdade; na maioria das vezes é a mesma frase dita há três meses. O critério escrito antes é o que distingue os dois casos.',
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A pergunta que resolve o custo afundado',
      texto:
        'Se eu estivesse começando hoje, com o que sei agora e sem nada investido, **eu começaria isso?** Se a resposta é não, o dinheiro e o tempo já gastos não são motivo para continuar — são o motivo pelo qual dói parar.',
    },
    { t: 'h2', texto: 'Critérios objetivos para encerrar' },
    {
      t: 'checklist',
      itens: [
        'Gastou o orçamento de descoberta inteiro e não chegou perto do critério definido',
        'O CAC ficou acima do teto por três semanas seguidas, mesmo após ajustes',
        'Os clientes vindos dali ativam ou retêm bem abaixo da média geral',
        'Já houve uma iteração completa sem avanço relevante',
        'Não há hipótese nova plausível — só repetição do que já falhou',
        'Só funciona com desconto agressivo que corrói a margem',
        'Consome desproporcionalmente o tempo do time em relação ao que entrega',
      ],
    },
    {
      t: 'p',
      texto:
        'Três itens marcados já indicam encerramento. E vale marcar com honestidade: a lista existe justamente para tirar a decisão do campo emocional.',
    },
    { t: 'h2', texto: 'Como encerrar bem' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Anuncie com o motivo, não com desculpa',
          texto:
            '"Encerramos porque o CAC ficou 2,5 vezes acima do teto por seis semanas" é aprendizado. "Não deu certo" é constrangimento e não ensina nada.',
        },
        {
          titulo: 'Registre no cemitério de ideias',
          texto:
            'O que foi tentado, por quanto tempo, com que resultado e por qual motivo foi encerrado. Isso evita que a mesma ideia volte daqui a dois anos com outra pessoa.',
        },
        {
          titulo: 'Separe a pessoa da decisão',
          texto:
            'Quem propôs não fracassou: a hipótese foi testada, que é exatamente o trabalho. Se propor ideias arriscadas prejudicar carreiras, ninguém proporá — e as ideias grandes desaparecem.',
        },
        {
          titulo: 'Realoque explicitamente',
          texto:
            'Encerrar libera tempo e verba. Diga para onde vão. Encerramento sem realocação vira apenas corte, e o time percebe.',
        },
      ],
    },
    { t: 'h2', texto: 'O portfólio: nem tudo pode ser aposta segura' },
    {
      t: 'p',
      texto:
        'Um time que só roda experimentos prováveis nunca encontra um ganho grande. Um que só faz apostas ousadas passa trimestres sem resultado. A divisão que sustenta ritmo e ambição ao mesmo tempo:',
    },
    {
      t: 'tabela',
      colunas: ['Tipo', 'Proporção sugerida', 'Característica'],
      linhas: [
        [
          'Otimização',
          '~70%',
          'Melhorias incrementais no que já funciona. Ganho pequeno, alta probabilidade',
        ],
        [
          'Exploração',
          '~20%',
          'Canais e abordagens novas dentro do modelo atual. Risco médio',
        ],
        [
          'Aposta',
          '~10%',
          'Ideias que mudariam o patamar do negócio. Alta chance de falhar, retorno desproporcional',
        ],
      ],
      nota:
        'Proporções indicativas — o ponto é reservar espaço deliberado para o que é arriscado, senão ele nunca acontece.',
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Reserve o espaço da aposta',
      texto:
        'Se as apostas não tiverem uma fatia protegida no planejamento, a urgência do trimestre sempre as consome. Elas não competem em igualdade com otimizações: perdem toda vez na priorização por score, porque a confiança é baixa por definição.',
    },
    {
      t: 'h2',
      texto: 'Chegou ao fim da trilha',
    },
    {
      t: 'p',
      texto:
        'Você percorreu as seis etapas: fundamentos, pesquisa, aquisição, retenção, experimentação e a máquina que sustenta tudo. O que separa quem leu de quem cresce não é o conteúdo — é rodar o ciclo na semana que vem, e na seguinte.',
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'Os três próximos passos',
      itens: [
        'Faça o [Diagnóstico de Growth](/diagnostico) para descobrir o gargalo real da sua empresa e sair com um plano de 30/60/90 dias.',
        'Transforme as ações do plano em hipóteses priorizadas no [Criador de Hipóteses](/hipoteses).',
        'Monte o [painel de KPIs](/kpis) do seu modelo de negócio e marque a primeira reunião semanal de growth no calendário.',
      ],
    },
  ],
  resumoFinal: [
    'Toda iniciativa termina em escalar, iterar ou matar — e iterar é legítimo uma vez só.',
    'Escale de 20% a 30% por semana acompanhando o CAC marginal e a capacidade operacional.',
    'A pergunta que resolve o custo afundado: eu começaria isso hoje, sem nada investido?',
    'Encerre com o motivo declarado, registre no cemitério de ideias e realoque explicitamente.',
    'Reserve uma fatia protegida para apostas: elas sempre perdem na priorização por score.',
  ],
  aplicarHoje: [
    'Liste tudo que está rodando hoje e marque quantos critérios de encerramento cada item cumpre.',
    'Escolha um item que já deveria ter sido encerrado e encerre-o esta semana, com o motivo escrito.',
    'Reserve, no próximo trimestre, o espaço de uma aposta — e proteja-o da urgência.',
  ],
  relacionados: {
    casos: ['tesla-referral', 'clubhouse-escassez', 'booking-experimentacao'],
    temas: ['growth-loops'],
  },
}
