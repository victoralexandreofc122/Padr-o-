export default {
  id: 'estatistica-pratica',
  etapa: 'experimentacao',
  titulo: 'Estatística prática para growth',
  resumo:
    'O mínimo de estatística que evita decisões erradas — sem fórmula decorada e sem falso rigor.',
  duracao: 16,
  tags: ['experimentação', 'estatística', 'significância', 'amostra'],
  objetivos: [
    'Entender o que significância e poder realmente querem dizer',
    'Calcular tamanho de amostra e saber por que ele explode com efeitos pequenos',
    'Interpretar um valor-p sem cometer os erros clássicos',
    'Ler intervalos de confiança em vez de decidir por sim ou não',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Você não precisa ser estatístico para fazer growth. Precisa entender quatro conceitos bem o suficiente para não tomar decisão errada com número na mão: **significância, poder, tamanho de amostra e intervalo de confiança**. Esta aula cobre exatamente isso, sem cerimônia.',
    },
    { t: 'h2', texto: 'O problema que a estatística resolve' },
    {
      t: 'p',
      texto:
        'Jogue uma moeda 10 vezes e você pode obter 7 caras. Isso não prova que a moeda é viciada — é variação normal. O mesmo acontece com conversão: a versão B pode converter 3,1% contra 2,8% da A apenas por sorte.',
    },
    {
      t: 'p',
      texto:
        'A estatística responde a uma pergunta só: **essa diferença é grande o suficiente, com essa quantidade de dados, para eu acreditar que não foi sorte?**',
    },
    { t: 'h2', texto: 'Significância: a chance de alarme falso' },
    {
      t: 'p',
      texto:
        'Nível de confiança de 95% significa que você aceita **5% de chance de declarar um vencedor que não existe**. Esse é o famoso erro tipo I — o alarme falso.',
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O que o valor-p NÃO significa',
      texto:
        'Um valor-p de 0,03 **não** quer dizer "97% de chance de a variação B ser melhor". Ele diz: *se não houvesse diferença nenhuma, haveria 3% de chance de observar um resultado tão extremo quanto este*. A diferença parece sutil e muda completamente a conclusão que você pode tirar.',
    },
    {
      t: 'p',
      texto:
        'A consequência prática mais importante: com muitos testes rodando, alarmes falsos são garantidos. Rodando 20 testes com 95% de confiança, é esperado que **um deles** aponte vencedor por puro acaso. Por isso resultados surpreendentes merecem replicação antes de virar decisão grande.',
    },
    { t: 'h2', texto: 'Poder: a chance de não enxergar o que existe' },
    {
      t: 'p',
      texto:
        'O erro oposto é menos conhecido e igualmente caro: existir uma melhoria real e o teste não detectá-la. Poder de 80% significa aceitar **20% de chance de perder um efeito verdadeiro**.',
    },
    {
      t: 'tabela',
      colunas: ['', 'Existe efeito real', 'Não existe efeito real'],
      linhas: [
        [
          '**Teste aponta vencedor**',
          'Acerto (poder — busca-se 80%)',
          'Alarme falso (erro tipo I — 5%)',
        ],
        [
          '**Teste não aponta**',
          'Efeito perdido (erro tipo II — 20%)',
          'Acerto',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Por que isso importa na prática',
      texto:
        'Times com pouco volume rodam testes com poder baixíssimo — às vezes 20% ou 30%. Nesse cenário, a maioria dos "inconclusivos" não significa "as versões são iguais": significa "o teste era cego demais para enxergar". Concluir que não há diferença nesse caso é um erro caro.',
    },
    { t: 'h2', texto: 'Tamanho de amostra: o número que decide a viabilidade' },
    {
      t: 'p',
      texto:
        'O tamanho de amostra depende de três coisas: a conversão atual, o efeito mínimo que você quer detectar e os níveis de confiança e poder escolhidos. A relação mais importante de entender é esta:',
    },
    {
      t: 'formula',
      nome: 'A regra que assusta',
      corpo: 'Detectar metade do efeito exige cerca de 4× mais amostra',
      nota: 'A amostra necessária cresce com o inverso do quadrado do efeito.',
    },
    {
      t: 'exemplo',
      rotulo: 'Conversão atual de 2,5%, confiança 95%, poder 80%',
      itens: [
        'Detectar **+50%** (2,5% → 3,75%): cerca de **1.900** visitantes por variação.',
        'Detectar **+20%** (2,5% → 3,0%): cerca de **11.000** por variação.',
        'Detectar **+10%** (2,5% → 2,75%): cerca de **43.000** por variação.',
        'Detectar **+5%** (2,5% → 2,63%): cerca de **171.000** por variação.',
        'Valores aproximados — use a [calculadora](/hipoteses) para o seu caso exato.',
      ],
    },
    {
      t: 'p',
      texto:
        'Repare no que essa progressão significa: com 3.000 visitantes por mês, você **nunca** vai detectar um ganho de 10% com rigor. Isso não é falha sua — é limitação matemática. E ela deve mudar a sua estratégia de teste, não ser ignorada.',
    },
    {
      t: 'callout',
      variante: 'brand',
      titulo: 'A decisão que vem daqui',
      texto:
        'Se a amostra necessária não cabe no seu volume, você tem três saídas legítimas: testar mudanças **maiores** (efeito maior exige menos amostra), medir um evento **mais frequente** no funil, ou abandonar o A/B e usar pesquisa qualitativa. A quarta saída — rodar mesmo assim e acreditar no resultado — é a única errada.',
    },
    { t: 'h2', texto: 'Intervalo de confiança: melhor que sim ou não' },
    {
      t: 'p',
      texto:
        'Reduzir um teste a "venceu / não venceu" joga fora a informação mais útil. O intervalo de confiança mostra a **faixa provável** do efeito real — e é isso que orienta a decisão.',
    },
    {
      t: 'exemplo',
      rotulo: 'Dois testes "vencedores" muito diferentes',
      itens: [
        '**Teste A:** ganho estimado de +12%, intervalo de confiança de **+8% a +16%**. Efeito consistente e relevante — pode escalar com segurança.',
        '**Teste B:** ganho estimado de +12%, intervalo de confiança de **+0,5% a +23%**. Tecnicamente significativo, mas o efeito real pode ser praticamente nulo. Vale rodar mais tempo antes de investir na mudança.',
        'Os dois "venceram com 95% de confiança". Só o intervalo revela que um deles é uma conclusão frágil.',
      ],
    },
    { t: 'h2', texto: 'Significância estatística x relevância prática' },
    {
      t: 'p',
      texto:
        'São coisas independentes, e confundi-las gera trabalho inútil nas duas direções.',
    },
    {
      t: 'tabela',
      colunas: ['Situação', 'Leitura correta'],
      linhas: [
        [
          'Significativo e grande',
          'Escale. É o resultado que você procurava',
        ],
        [
          'Significativo e minúsculo',
          'Com amostra gigante, +0,2% é detectável e pode não valer o esforço de manter',
        ],
        [
          'Não significativo e grande',
          'Promissor: provavelmente falta amostra. Rode mais tempo',
        ],
        [
          'Não significativo e pequeno',
          'Encerre. A hipótese provavelmente estava errada',
        ],
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Defina relevância antes',
      texto:
        'Junto com a hipótese, escreva o efeito mínimo que **justificaria manter a mudança**. Se implementar em definitivo custa duas semanas de engenharia, um ganho de 0,3% provavelmente não paga. Esse número também é o que você usa para calcular a amostra.',
    },
    { t: 'h2', texto: 'Armadilhas que aparecem no dia a dia' },
    {
      t: 'ul',
      itens: [
        '**Parada antecipada.** Espiar e encerrar no pico infla drasticamente a taxa de alarme falso. É a armadilha número um.',
        '**Testes múltiplos.** Quanto mais variações e mais segmentos você analisa, maior a chance de algum parecer vencedor por acaso. Defina os segmentos antes de rodar.',
        '**Fatiar até achar vitória.** Se o teste perdeu no geral mas "venceu entre mulheres de 25 a 34 no Android", isso é ruído até prova em contrário. Trate como nova hipótese, não como resultado.',
        '**Ignorar a variação natural.** Compare duas semanas normais entre si antes de testar: você vai descobrir que a métrica oscila sozinha mais do que imaginava.',
        '**Teste A/A.** Rode um teste em que as duas versões são idênticas. Se der "vencedor", sua instrumentação ou sua divisão de público tem problema — e vale muito descobrir isso antes.',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'O teste A/A é subestimado',
      texto:
        'É o melhor investimento de credibilidade que um programa de experimentação pode fazer. Ele valida a ferramenta, a divisão de público e o rastreamento de uma vez só — e costuma revelar problemas que estavam contaminando todos os testes anteriores em silêncio.',
    },
  ],
  resumoFinal: [
    'Confiança de 95% aceita 5% de alarme falso; poder de 80% aceita 20% de efeitos reais não detectados.',
    'Valor-p não é "probabilidade de B ser melhor" — é a chance de ver esse resultado se não houvesse diferença.',
    'Detectar metade do efeito exige cerca de 4× mais amostra: efeitos pequenos são inviáveis com pouco volume.',
    'Leia o intervalo de confiança, não só o sim/não: dois testes "vencedores" podem ter solidez muito diferente.',
    'Rode um teste A/A: ele valida ferramenta, divisão de público e rastreamento de uma só vez.',
  ],
  aplicarHoje: [
    'Calcule a amostra necessária para o seu último teste e verifique se ele tinha volume para concluir algo.',
    'Escreva, junto da próxima hipótese, o efeito mínimo que justificaria manter a mudança.',
    'Programe um teste A/A com duas versões idênticas para validar a sua instrumentação.',
  ],
  relacionados: {
    casos: ['booking-experimentacao'],
    temas: ['cro-landing-pages'],
  },
}
