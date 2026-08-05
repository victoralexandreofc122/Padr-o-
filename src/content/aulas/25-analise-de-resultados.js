export default {
  id: 'analise-de-resultados',
  etapa: 'experimentacao',
  titulo: 'Analisando resultados e decidindo',
  resumo:
    'O que fazer com cada tipo de resultado — inclusive com o teste que "deu nada", que é a maioria deles.',
  duracao: 14,
  tags: ['experimentação', 'análise', 'decisão', 'aprendizado'],
  objetivos: [
    'Ler um resultado sem cair em viés de confirmação',
    'Decidir entre escalar, iterar e matar com critério',
    'Extrair aprendizado de testes inconclusivos e perdedores',
    'Documentar de forma que a empresa não repita os mesmos erros',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'O teste terminou. Este é o momento em que a maioria dos programas de experimentação falha — não na execução, mas na leitura. Um resultado mal interpretado vira decisão errada com aparência de método.',
    },
    { t: 'h2', texto: 'A ordem correta de leitura' },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Confira a validade antes do resultado',
          texto:
            'A amostra planejada foi atingida? A duração mínima foi cumprida? Os grupos ficaram balanceados? Houve feriado, campanha ou queda de sistema no período? Se algo aqui falhou, **não leia o resultado** — ele não significa nada.',
        },
        {
          titulo: 'Olhe a métrica principal',
          texto:
            'A que você definiu antes. Só ela. Resista à tentação de olhar o painel inteiro antes — a ordem importa para não contaminar sua interpretação.',
        },
        {
          titulo: 'Olhe as contra-métricas',
          texto:
            'Alguma piorou? Um ganho de conversão com queda de qualidade ou de margem não é vitória, é transferência de problema.',
        },
        {
          titulo: 'Leia o intervalo de confiança',
          texto:
            'Não pare no "venceu". Qual é a faixa provável do efeito? Um ganho estimado de +12% com intervalo de +0,5% a +23% exige muito mais cautela do que um de +8% a +16%.',
        },
        {
          titulo: 'Só então segmente',
          texto:
            'E apenas nos segmentos que você definiu antes de rodar. Fatiar livremente até achar um recorte vencedor é o caminho mais rápido para acreditar em ruído.',
        },
      ],
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O sinal de que você está se enganando',
      texto:
        'Se você está procurando um jeito de o teste ter dado certo, ele deu errado. Viés de confirmação se manifesta assim: fatiar dados, mudar a janela de análise, trocar a métrica principal, encontrar explicações para descartar o resultado ruim. Todo mundo faz — o antídoto é ter escrito o critério antes.',
    },
    { t: 'h2', texto: 'Os quatro resultados possíveis' },
    {
      t: 'tabela',
      colunas: ['Resultado', 'O que significa', 'Decisão'],
      linhas: [
        [
          '**Venceu** com efeito relevante',
          'A hipótese se sustentou',
          'Implemente em definitivo e busque a próxima iteração na mesma direção',
        ],
        [
          '**Perdeu** claramente',
          'A hipótese estava errada — e isso é informação',
          'Mate. Entenda por quê antes de partir para outra',
        ],
        [
          '**Inconclusivo** com amostra suficiente',
          'O efeito, se existe, é menor do que valeria a pena',
          'Encerre. Não insista na mesma direção',
        ],
        [
          '**Inconclusivo** com amostra insuficiente',
          'O teste era cego demais para enxergar',
          'Rode mais tempo, ou aumente o tamanho da mudança',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Inconclusivo não é "as versões são iguais"',
      texto:
        'É a conclusão errada mais comum em growth. Ausência de evidência não é evidência de ausência. Se o teste não tinha poder estatístico, ele apenas não conseguiu enxergar — pode haver um efeito real de +15% ali dentro.',
    },
    { t: 'h2', texto: 'O teste perdedor é metade do valor do programa' },
    {
      t: 'p',
      texto:
        'Como a maioria dos testes não vence, um programa que só extrai valor dos vencedores está jogando fora a maior parte do que produz. Perguntas que transformam derrota em conhecimento:',
    },
    {
      t: 'ul',
      itens: [
        '**A hipótese estava errada, ou a execução?** Talvez a ideia fosse boa e a implementação ruim — o novo formulário era mais curto mas quebrava no celular.',
        '**O público era o certo?** Uma mudança pode funcionar para clientes novos e atrapalhar quem já tinha o hábito antigo.',
        '**A evidência que gerou a hipótese estava correta?** Se você achava que 62% abandonavam no formulário e o teste não mexeu em nada, talvez a medição estivesse errada.',
        '**O que aprendemos sobre o cliente?** Uma derrota costuma revelar que a motivação real da pessoa é outra — e essa é a informação mais valiosa que sai de um teste.',
        '**Isso muda outras hipóteses do backlog?** Uma derrota frequentemente derruba três ou quatro ideias parecidas que estavam na fila. Isso é economia de meses.',
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'Uma derrota que valeu mais que uma vitória',
      texto:
        'Um time testou reduzir o formulário de 9 para 3 campos esperando ganho grande em conversão. O resultado foi neutro. Ao investigar, descobriu que quem chegava àquela página já estava decidido — o abandono medido antes acontecia em outro ponto, mal instrumentado. O teste "perdeu", corrigiu um erro de medição e realocou quatro hipóteses do backlog que estavam apoiadas na mesma evidência falsa.',
    },
    { t: 'h2', texto: 'Do vencedor à implementação' },
    {
      t: 'p',
      texto:
        'Vencer o teste não encerra o trabalho. Três cuidados evitam que o ganho evapore:',
    },
    {
      t: 'ol',
      itens: [
        '**Confirme depois de implementar.** Acompanhe a métrica por mais 30 dias após a mudança definitiva. Efeito de novidade e diferenças de implementação fazem parte do ganho desaparecer.',
        '**Verifique o efeito em quem não estava no teste.** O teste rodou em um público específico; a implementação atinge todo mundo. Nem sempre o efeito se transfere.',
        '**Procure a próxima iteração.** Se reduzir de 9 para 3 campos funcionou, o que acontece com 2? Vencedores indicam uma direção, e a direção costuma ter mais ganho disponível do que o primeiro passo.',
      ],
    },
    { t: 'h2', texto: 'Documentação: o ativo que sobrevive' },
    {
      t: 'p',
      texto:
        'Times mudam, memória se perde, e sem registro a empresa refaz os mesmos testes a cada dois anos. A documentação é o que transforma experimentos isolados em conhecimento acumulado.',
    },
    {
      t: 'checklist',
      itens: [
        'Hipótese completa, como foi escrita antes de rodar',
        'Métrica principal e contra-métricas',
        'Amostra planejada e amostra real obtida',
        'Datas de início e fim, e qualquer evento externo relevante no período',
        'Resultado com intervalo de confiança, não só o percentual',
        'Decisão tomada: escalar, iterar ou matar',
        '**Aprendizado em uma frase** — o campo mais importante de todos',
        'Que outras hipóteses do backlog isso afeta',
      ],
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A frase que sobrevive ao tempo',
      texto:
        'Daqui a um ano ninguém vai reler o experimento inteiro. Vão ler uma frase. Escreva-a pensando nisso: *"Reduzir campos do formulário não move conversão nesta etapa — o abandono real acontece antes, na página de preço."* Isso é o que impede a empresa de repetir o erro.',
    },
    { t: 'h2', texto: 'Quando desconfiar do próprio resultado' },
    {
      t: 'ul',
      itens: [
        '**Ganho grande demais.** Um salto de +80% em uma mudança pequena quase sempre é erro de medição ou de divisão de público. Investigue antes de comemorar.',
        '**Resultado que contraria tudo que você sabe.** Pode ser uma descoberta genuína ou um problema técnico. Replique antes de basear uma decisão grande nele.',
        '**Vitória que aparece só em um segmento pequeno.** Trate como nova hipótese a ser testada, não como resultado.',
        '**Teste que ninguém consegue explicar.** Vencedor inexplicável não se repete e não gera aprendizado transferível. Vale investigar o mecanismo.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'Onde registrar',
      texto:
        'O [backlog de hipóteses](/hipoteses) do Growth OS tem os campos de resultado e aprendizado embutidos, e exporta tudo em CSV. O [brief de experimento](/material/template-brief-experimento) traz o modelo completo para imprimir.',
    },
  ],
  resumoFinal: [
    'Confira a validade do teste antes de olhar o resultado: amostra, duração, balanceamento e eventos externos.',
    'Procurar um jeito de o teste ter dado certo é o sinal de que ele deu errado.',
    'Inconclusivo com pouca amostra não significa "iguais" — significa que o teste era cego demais.',
    'A derrota costuma ensinar mais: revela evidência falsa e derruba várias hipóteses parecidas de uma vez.',
    'O aprendizado em uma frase é o que sobrevive à troca de time e impede a empresa de repetir erros.',
  ],
  aplicarHoje: [
    'Pegue o último teste que vocês rodaram e escreva o aprendizado dele em uma frase.',
    'Verifique se algum vencedor implementado no último trimestre manteve o ganho depois de 30 dias.',
    'Crie o repositório único de aprendizados e registre ali todos os testes dos últimos 6 meses que você lembrar.',
  ],
  relacionados: {
    casos: ['booking-experimentacao', 'clubhouse-escassez'],
    temas: ['cro-landing-pages'],
  },
}
