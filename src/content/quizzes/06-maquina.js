/* Teste da Etapa 6 — Máquina de Growth */

export default {
  id: 'etapa-maquina',
  etapa: 'maquina',
  titulo: 'Teste — Máquina de Growth',
  descricao:
    'Time e mandato, ritmo semanal, backlog e documentação, growth model e a decisão de escalar ou matar.',
  notaCorte: 70,
  questoes: [
    {
      pergunta:
        'Se você só puder ter uma função dedicada ao time de growth, qual escolher?',
      alternativas: [
        {
          texto: 'Quem consegue implementar os experimentos.',
          correta: true,
          explicacao:
            'Correto. Um time cheio de estrategistas que dependem da fila da engenharia roda dois experimentos por trimestre — e velocidade de aprendizado é a única vantagem real de growth.',
        },
        {
          texto: 'Um líder sênior para negociar prioridades com as outras áreas.',
          correta: false,
          explicacao:
            'Liderança importa, mas sem capacidade de execução o time só produz apresentações.',
        },
        {
          texto: 'Um analista de dados para garantir medição confiável.',
          correta: false,
          explicacao:
            'Dados são essenciais, mas medir bem sem conseguir mudar nada não gera crescimento.',
        },
        {
          texto: 'Um especialista em mídia paga, pelo retorno mais rápido.',
          correta: false,
          explicacao:
            'Isso transforma growth em performance de mídia — exatamente a limitação que o modelo existe para superar.',
        },
      ],
    },
    {
      pergunta: 'O que é o "campo de jogo" (mandato) de um time de growth?',
      alternativas: [
        {
          texto:
            'O acordo escrito sobre onde o time pode testar sem pedir permissão, o que exige alinhamento e o que está fora do escopo.',
          correta: true,
          explicacao:
            'Correto. Cabe em meia página e é provavelmente o artefato de maior impacto na velocidade do time — transforma "posso testar isso?" em "está dentro do campo".',
        },
        {
          texto: 'O conjunto de métricas pelas quais o time é avaliado.',
          correta: false,
          explicacao:
            'Métricas são importantes, mas o mandato trata de autonomia, não de avaliação.',
        },
        {
          texto: 'O orçamento anual disponível para experimentos.',
          correta: false,
          explicacao:
            'Orçamento é um recurso; mandato é permissão para agir sem negociação caso a caso.',
        },
        {
          texto: 'A lista de canais que o time pode utilizar.',
          correta: false,
          explicacao:
            'É apenas uma parte. O mandato cobre também produto, preço, onboarding e comunicação.',
        },
      ],
    },
    {
      pergunta:
        'Por que a métrica "taxa de testes vencedores" é perigosa como meta do time?',
      alternativas: [
        {
          texto:
            'Porque leva o time a testar apenas o óbvio e a evitar as perguntas grandes — justamente onde estão os ganhos relevantes.',
          correta: true,
          explicacao:
            'Correto. Cobre experimentos concluídos com aprendizado documentado. Taxa de vitória incentiva exatamente o comportamento errado.',
        },
        {
          texto: 'Porque é difícil de calcular com precisão.',
          correta: false,
          explicacao:
            'É fácil de calcular. O problema é o comportamento que ela induz, não a mensuração.',
        },
        {
          texto: 'Porque varia muito conforme a ferramenta de teste utilizada.',
          correta: false,
          explicacao: 'A ferramenta não é a fonte do problema.',
        },
        {
          texto: 'Porque a maioria dos times não tem volume para calculá-la.',
          correta: false,
          explicacao:
            'Mesmo com volume, ela continuaria sendo uma meta prejudicial.',
        },
      ],
    },
    {
      pergunta:
        'Um time roda 4 experimentos por mês, todos os meses. Outro roda 15 em um trimestre e para nos dois seguintes. Qual cresce mais e por quê?',
      alternativas: [
        {
          texto:
            'O primeiro: aprendizado é composto e a interrupção zera o acúmulo, além de fazer o time perder o hábito.',
          correta: true,
          explicacao:
            'Correto. Ritmo constante vence volume concentrado. O segundo time também roda 15 no ano; o primeiro roda 48.',
        },
        {
          texto: 'O segundo: concentrar esforço produz aprendizados mais profundos.',
          correta: false,
          explicacao:
            'Concentração não compensa a interrupção — o total anual do primeiro time é mais de três vezes maior.',
        },
        {
          texto: 'São equivalentes, já que ambos rodam 15 experimentos por trimestre em média.',
          correta: false,
          explicacao:
            'Não são: 4 por mês são 12 por trimestre e 48 por ano, contra 15 por ano do segundo.',
        },
        {
          texto: 'Depende exclusivamente da taxa de acerto de cada time.',
          correta: false,
          explicacao:
            'Com a mesma taxa de acerto, quem completa mais ciclos obtém mais ganhos. O volume anual é o fator decisivo.',
        },
      ],
    },
    {
      pergunta: 'Qual é o objetivo da reunião semanal de growth?',
      alternativas: [
        {
          texto:
            'Tomar decisões: o que fazer com cada teste concluído e o que entra no lote da semana, com responsável e data.',
          correta: true,
          explicacao:
            'Correto. Se ninguém decide nada, a reunião deveria ter sido um documento. Painel atualizado antes, decisão tomada durante.',
        },
        {
          texto: 'Relatar o andamento das atividades de cada área.',
          correta: false,
          explicacao:
            'Reunião de status é o destino mais comum e o principal sinal de que o ritmo está morrendo.',
        },
        {
          texto: 'Gerar novas ideias em formato de brainstorm coletivo.',
          correta: false,
          explicacao:
            'Ideias vêm de análise de funil, pesquisa e resultados anteriores — não de brainstorm sem evidência.',
        },
        {
          texto: 'Apresentar os resultados de growth para a liderança.',
          correta: false,
          explicacao:
            'Prestação de contas é outro fórum. Misturar os dois transforma a reunião em vitrine.',
        },
      ],
    },
    {
      pergunta:
        'Qual destes é um registro de aprendizado útil?',
      alternativas: [
        {
          texto:
            '"Reduzir campos do formulário não move conversão nesta etapa — o abandono real acontece antes, na página de preço."',
          correta: true,
          explicacao:
            'Correto. Fala sobre o cliente e o mecanismo, é transferível para outras situações e derruba hipóteses parecidas do backlog.',
        },
        {
          texto: '"Teste do formulário: não funcionou."',
          correta: false,
          explicacao:
            'Serve de comprovante de que algo aconteceu, mas não ensina nada nem evita a repetição.',
        },
        {
          texto: '"Variação B venceu com 97% de confiança."',
          correta: false,
          explicacao:
            'Registra o resultado estatístico, mas não explica o mecanismo — e vencedor inexplicável não se repete.',
        },
        {
          texto: '"Inconclusivo, arquivado."',
          correta: false,
          explicacao:
            'Não informa se faltou amostra, se a hipótese era fraca ou o que se aprendeu no caminho.',
        },
      ],
    },
    {
      pergunta:
        'Em um growth model, você aumenta cada entrada em 10%, uma por vez. Por que reduzir o churn costuma ter efeito maior no longo prazo?',
      alternativas: [
        {
          texto:
            'Porque muda a taxa de acumulação da base, e não apenas o volume de entrada — o efeito se multiplica a cada mês.',
          correta: true,
          explicacao:
            'Correto. Melhorar tráfego é um ganho que se repete; reduzir churn altera o patamar em que a base se estabiliza, e a diferença aumenta com o tempo.',
        },
        {
          texto: 'Porque reduzir churn é sempre mais barato que aumentar tráfego.',
          correta: false,
          explicacao:
            'Nem sempre é mais barato. A vantagem está no efeito composto, não no custo.',
        },
        {
          texto: 'Porque o churn é a única entrada que afeta a receita diretamente.',
          correta: false,
          explicacao:
            'Todas as entradas afetam a receita. A diferença é o mecanismo de acumulação.',
        },
        {
          texto: 'Porque clientes retidos têm ticket médio maior.',
          correta: false,
          explicacao:
            'Pode acontecer, mas não é o mecanismo que o modelo revela nessa análise.',
        },
      ],
    },
    {
      pergunta:
        'Como um growth model deve ser usado em relação a metas?',
      alternativas: [
        {
          texto:
            'Para transformar a meta em conta verificável: descobrir o que precisaria ser verdade e checar se alguma premissa é implausível.',
          correta: true,
          explicacao:
            'Correto. Tira a conversa do campo da opinião: "a meta exige conversão de 5,5% e nunca passamos de 2,4%" é argumento verificável; "acho a meta agressiva" não é.',
        },
        {
          texto: 'Para prever com precisão a receita dos próximos 12 meses.',
          correta: false,
          explicacao:
            'Nenhum modelo prevê o futuro. Ele serve para priorizar e testar viabilidade.',
        },
        {
          texto: 'Para justificar a meta já definida pela liderança.',
          correta: false,
          explicacao:
            'Usar o modelo para confirmar uma decisão tomada é viés de confirmação com planilha.',
        },
        {
          texto: 'Para calcular o orçamento de marketing do ano.',
          correta: false,
          explicacao:
            'Ele ajuda nessa conta, mas o uso central é entender a sensibilidade das alavancas.',
        },
      ],
    },
    {
      pergunta:
        'Qual pergunta resolve o viés de custo afundado ao decidir encerrar uma iniciativa?',
      alternativas: [
        {
          texto:
            '"Se eu estivesse começando hoje, com o que sei agora e sem nada investido, eu começaria isso?"',
          correta: true,
          explicacao:
            'Correto. O que já foi gasto não volta com nenhuma decisão. A única pergunta legítima é sobre o retorno daqui para frente.',
        },
        {
          texto: '"Quanto já investimos e quanto falta para recuperar?"',
          correta: false,
          explicacao:
            'Esta pergunta reforça o viés em vez de neutralizá-lo — é exatamente o raciocínio do custo afundado.',
        },
        {
          texto: '"Quem defendeu essa iniciativa concorda em encerrá-la?"',
          correta: false,
          explicacao:
            'Transformar a decisão em questão pessoal é o que cria o custo político de encerrar.',
        },
        {
          texto: '"Algum concorrente está fazendo algo parecido com sucesso?"',
          correta: false,
          explicacao:
            'Referência externa não informa se funciona no seu contexto, com seus custos e seu público.',
        },
      ],
    },
    {
      pergunta:
        'Por que reservar uma fatia protegida do esforço para apostas de alto risco?',
      alternativas: [
        {
          texto:
            'Porque elas sempre perdem na priorização por score — a confiança é baixa por definição — e a urgência do trimestre consome o espaço delas.',
          correta: true,
          explicacao:
            'Correto. Sem espaço protegido, o time só roda otimizações e nunca encontra um ganho que mude o patamar do negócio.',
        },
        {
          texto: 'Porque apostas têm maior probabilidade de sucesso que otimizações.',
          correta: false,
          explicacao:
            'É o contrário: têm alta chance de falhar. O que justifica é o retorno desproporcional quando funcionam.',
        },
        {
          texto: 'Porque investidores esperam ver inovação no portfólio.',
          correta: false,
          explicacao:
            'A razão é o retorno esperado do portfólio, não a percepção externa.',
        },
        {
          texto: 'Porque otimizações incrementais esgotam-se em poucos meses.',
          correta: false,
          explicacao:
            'Otimizações continuam rendendo por muito tempo. O ponto é que sozinhas não mudam o patamar.',
        },
      ],
    },
  ],
}
