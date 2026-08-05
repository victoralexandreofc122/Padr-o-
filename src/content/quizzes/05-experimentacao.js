/* Teste da Etapa 5 — Experimentação */

export default {
  id: 'etapa-experimentacao',
  etapa: 'experimentacao',
  titulo: 'Teste — Experimentação',
  descricao:
    'Hipóteses, priorização, desenho de testes, estatística prática e leitura de resultados.',
  notaCorte: 70,
  questoes: [
    {
      pergunta:
        'Qual pergunta identifica se você tem uma hipótese ou apenas uma crença?',
      alternativas: [
        {
          texto:
            'Existe algum resultado possível que me faria concluir que eu estava errado?',
          correta: true,
          explicacao:
            'É o teste da falsificabilidade. Se nenhum resultado mudaria sua opinião, você não tem hipótese — tem crença, e crença não se testa, se defende.',
        },
        {
          texto: 'A ideia foi aprovada pela liderança?',
          correta: false,
          explicacao:
            'Aprovação é decisão política, não critério de qualidade da hipótese.',
        },
        {
          texto: 'A mudança é tecnicamente viável no prazo desejado?',
          correta: false,
          explicacao:
            'Viabilidade importa para priorizar, mas não define se a afirmação é testável.',
        },
        {
          texto: 'Algum concorrente já testou algo parecido?',
          correta: false,
          explicacao:
            'Referência externa não torna a sua afirmação falsificável no seu contexto.',
        },
      ],
    },
    {
      pergunta:
        'Um teste aumentou a conversão de visitante em lead em 90%. Qual contra-métrica era obrigatória?',
      alternativas: [
        {
          texto: 'A taxa de qualificação desses leads.',
          correta: true,
          explicacao:
            'Correto. Reduzir drasticamente um formulário dobra o volume de leads e frequentemente derruba a qualificação pela metade — dando ao comercial o dobro de trabalho para o mesmo número de vendas.',
        },
        {
          texto: 'O tempo médio de permanência na página.',
          correta: false,
          explicacao:
            'Métrica de comportamento sem relação com o risco real desse experimento.',
        },
        {
          texto: 'A taxa de rejeição da página.',
          correta: false,
          explicacao:
            'Indicador indireto que não captura a perda de qualidade do lead gerado.',
        },
        {
          texto: 'O número de visitantes únicos no período.',
          correta: false,
          explicacao:
            'Volume de tráfego é entrada do teste, não consequência dele.',
        },
      ],
    },
    {
      pergunta:
        'Duas ideias: A tem alcance de 300 pessoas/mês, impacto 2, confiança 70%, esforço 4 semanas. B tem alcance de 6.000, impacto 1, confiança 80%, esforço 1 semana. Qual vence no RICE?',
      alternativas: [
        {
          texto: 'B, com folga: 4.800 contra 105.',
          correta: true,
          explicacao:
            'Correto. A = (300 × 2 × 0,7) ÷ 4 = 105. B = (6.000 × 1 × 0,8) ÷ 1 = 4.800. O alcance é o que o RICE acrescenta ao ICE — e é ele que mata ideias que parecem ambiciosas mas atingem pouca gente.',
        },
        {
          texto: 'A, porque tem impacto individual maior.',
          correta: false,
          explicacao:
            'Impacto individual maior não compensa alcance 20 vezes menor e esforço 4 vezes maior.',
        },
        {
          texto: 'Empatam, porque a confiança é parecida.',
          correta: false,
          explicacao:
            'A confiança é apenas um dos quatro fatores. A diferença final é de 45 vezes.',
        },
        {
          texto: 'Não é possível comparar: os impactos estão em escalas diferentes.',
          correta: false,
          explicacao:
            'Estão na mesma escala do RICE (0,25 a 3), justamente para permitir a comparação.',
        },
      ],
    },
    {
      pergunta: 'No método RICE, quem deve estimar o esforço?',
      alternativas: [
        {
          texto: 'Quem vai implementar.',
          correta: true,
          explicacao:
            'Correto. O esforço é o denominador: subestimá-lo infla o score desproporcionalmente. Quem propõe sempre acha que "é rapidinho".',
        },
        {
          texto: 'Quem propôs a ideia, por conhecer melhor o escopo.',
          correta: false,
          explicacao:
            'É exatamente a fonte da distorção mais comum do método.',
        },
        {
          texto: 'O líder de growth, para manter consistência entre as estimativas.',
          correta: false,
          explicacao:
            'Consistência importa, mas a estimativa precisa vir de quem conhece o custo técnico real.',
        },
        {
          texto: 'A média das estimativas de todo o time.',
          correta: false,
          explicacao:
            'Diluir a estimativa entre quem não vai implementar não melhora a precisão.',
        },
      ],
    },
    {
      pergunta:
        'Qual erro invalida mais testes A/B na prática?',
      alternativas: [
        {
          texto:
            'Espiar o resultado diariamente e encerrar o teste no momento em que ele está ganhando.',
          correta: true,
          explicacao:
            'Correto. A significância aparece e desaparece várias vezes ao longo de um teste. Parar no pico transforma ruído em "vitória" e infla drasticamente a taxa de falso positivo.',
        },
        {
          texto: 'Rodar o teste por mais tempo do que o planejado.',
          correta: false,
          explicacao:
            'Rodar mais tempo pode introduzir efeitos externos, mas é muito menos danoso que a parada antecipada.',
        },
        {
          texto: 'Usar 50/50 de divisão de tráfego em vez de 90/10.',
          correta: false,
          explicacao:
            '50/50 é a divisão que atinge a amostra necessária mais rápido — é a escolha padrão correta.',
        },
        {
          texto: 'Testar duas variações em vez de uma.',
          correta: false,
          explicacao:
            'Testar A/B é o formato básico. Mais variações exigem mais amostra, mas não invalidam nada por si.',
        },
      ],
    },
    {
      pergunta:
        'Sua conversão é 2,5% e você quer detectar um ganho relativo de 10%. Qual é a realidade se você tem 3.000 visitantes por mês?',
      alternativas: [
        {
          texto:
            'O teste é inviável: a amostra necessária é de dezenas de milhares por variação. É preciso testar mudanças maiores ou usar métricas mais frequentes.',
          correta: true,
          explicacao:
            'Correto. Detectar +10% sobre 2,5% exige cerca de 43.000 por variação. Isso não é falha sua: é limitação matemática, e deve mudar a estratégia de teste.',
        },
        {
          texto: 'Basta rodar o teste por três meses para acumular amostra.',
          correta: false,
          explicacao:
            'Três meses dariam 9.000 visitantes no total — ainda muito abaixo do necessário, e o mercado teria mudado no meio.',
        },
        {
          texto: 'É viável se você reduzir a confiança para 90%.',
          correta: false,
          explicacao:
            'Reduzir a confiança diminui a amostra, mas não na ordem de grandeza necessária — e aumenta o risco de falso positivo.',
        },
        {
          texto: 'É viável usando divisão de tráfego 80/20 a favor da variação.',
          correta: false,
          explicacao:
            'Divisão desigual aumenta a amostra total necessária, não reduz.',
        },
      ],
    },
    {
      pergunta: 'O que um valor-p de 0,03 significa?',
      alternativas: [
        {
          texto:
            'Se não houvesse diferença real, haveria 3% de chance de observar um resultado tão extremo quanto este.',
          correta: true,
          explicacao:
            'Correto. É a definição precisa. A diferença para a interpretação popular parece sutil e muda completamente a conclusão que se pode tirar.',
        },
        {
          texto: 'Há 97% de chance de a variação B ser melhor que a A.',
          correta: false,
          explicacao:
            'Esta é a interpretação errada mais comum. O valor-p não é a probabilidade de a hipótese ser verdadeira.',
        },
        {
          texto: 'A variação B é 3% melhor que a A.',
          correta: false,
          explicacao: 'O valor-p não mede tamanho de efeito, apenas evidência contra o acaso.',
        },
        {
          texto: 'O teste tem 3% de poder estatístico.',
          correta: false,
          explicacao:
            'Poder é outro conceito: a chance de detectar um efeito que realmente existe.',
        },
      ],
    },
    {
      pergunta:
        'Dois testes venceram com 95% de confiança. O A tem intervalo de +8% a +16%; o B, de +0,5% a +23%. O que isso muda?',
      alternativas: [
        {
          texto:
            'O A é conclusão sólida e pode escalar; o B pode ter efeito praticamente nulo e merece mais tempo antes de investir na mudança.',
          correta: true,
          explicacao:
            'Correto. Reduzir o teste a "venceu / não venceu" joga fora a informação mais útil. O intervalo mostra a faixa provável do efeito real.',
        },
        {
          texto: 'Nada: ambos são significativos e devem ser implementados igualmente.',
          correta: false,
          explicacao:
            'A significância é a mesma, mas a solidez da conclusão é muito diferente.',
        },
        {
          texto: 'O B é melhor, porque tem potencial de chegar a +23%.',
          correta: false,
          explicacao:
            'O limite superior do intervalo não é uma promessa — é o extremo otimista de uma estimativa imprecisa.',
        },
        {
          texto: 'O A deve ser descartado por ter menor amplitude de ganho.',
          correta: false,
          explicacao:
            'Amplitude menor significa maior precisão, que é exatamente o que se quer.',
        },
      ],
    },
    {
      pergunta:
        'Seu teste deu inconclusivo e a amostra ficou bem abaixo da planejada. Qual conclusão é correta?',
      alternativas: [
        {
          texto:
            'O teste não teve poder para enxergar: pode existir um efeito real que ele não conseguiu detectar. Rode mais tempo ou aumente o tamanho da mudança.',
          correta: true,
          explicacao:
            'Correto. Ausência de evidência não é evidência de ausência. Concluir "as versões são iguais" nesse cenário é o erro mais caro na leitura de resultados.',
        },
        {
          texto: 'As duas versões são equivalentes e a mudança pode ser descartada.',
          correta: false,
          explicacao:
            'Essa é a conclusão errada mais comum em growth. Com amostra insuficiente, o teste era cego demais.',
        },
        {
          texto: 'Basta segmentar os dados até encontrar um recorte em que a variação venceu.',
          correta: false,
          explicacao:
            'Fatiar até achar vitória é ruído, não resultado. Segmentos precisam ser definidos antes de rodar.',
        },
        {
          texto: 'A hipótese estava errada e deve ser removida do backlog.',
          correta: false,
          explicacao:
            'Não é possível concluir isso: o teste não testou a hipótese com poder suficiente.',
        },
      ],
    },
    {
      pergunta: 'Para que serve um teste A/A (duas versões idênticas)?',
      alternativas: [
        {
          texto:
            'Validar a ferramenta, a divisão de público e o rastreamento — se ele apontar um "vencedor", há problema na instrumentação.',
          correta: true,
          explicacao:
            'Correto. É o melhor investimento de credibilidade que um programa de experimentação pode fazer, e costuma revelar problemas que contaminavam todos os testes anteriores em silêncio.',
        },
        {
          texto: 'Medir a variação natural da métrica ao longo do tempo.',
          correta: false,
          explicacao:
            'Isso se faz comparando períodos, não dividindo o público em dois grupos idênticos.',
        },
        {
          texto: 'Aquecer o algoritmo da ferramenta antes do teste real.',
          correta: false,
          explicacao:
            'Ferramentas de teste A/B não têm algoritmo que precise de aquecimento nesse sentido.',
        },
        {
          texto: 'Estabelecer a linha de base de conversão para os próximos testes.',
          correta: false,
          explicacao:
            'A linha de base vem do histórico normal do site, sem necessidade de dividir o público.',
        },
      ],
    },
  ],
}
