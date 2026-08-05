/* Exame final — cobre a trilha inteira */

export default {
  id: 'exame-final',
  etapa: null,
  titulo: 'Exame final de Growth Marketing',
  descricao:
    'Doze questões cobrindo as seis etapas. Nota de corte mais alta: é a prova de que o método foi assimilado, não decorado.',
  notaCorte: 75,
  questoes: [
    {
      pergunta:
        'Uma empresa quer dobrar a verba de mídia. Retenção mensal de 80%, 200 clientes novos por mês. Qual é a recomendação mais defensável?',
      alternativas: [
        {
          texto:
            'Trabalhar retenção primeiro: reduzir o churn de 20% para 10% produz o mesmo tamanho de base que dobrar a aquisição, sem custo adicional.',
          correta: true,
          explicacao:
            'A base se estabiliza em novos ÷ churn. Com 200 e 20%, são 1.000 clientes; com 200 e 10%, são 2.000 — mesmo resultado de dobrar a mídia, de graça. E o LTV maior ainda permite pagar mais por cliente depois.',
        },
        {
          texto: 'Dobrar a verba, já que o canal atual está funcionando.',
          correta: false,
          explicacao:
            'Enche mais rápido um balde furado. Custa o dobro para chegar ao mesmo lugar.',
        },
        {
          texto: 'Testar três canais novos em paralelo para diluir o risco.',
          correta: false,
          explicacao:
            'Novos canais não corrigem o vazamento e diluem o esforço em três frentes.',
        },
        {
          texto: 'Aumentar o preço para melhorar a margem e financiar a mídia.',
          correta: false,
          explicacao:
            'Aumentar preço com retenção fraca tende a acelerar o cancelamento.',
        },
      ],
    },
    {
      pergunta:
        'Você tem 400 respostas ao teste de PMF e 22% marcaram "muito decepcionado". Qual é o próximo passo?',
      alternativas: [
        {
          texto:
            'Descrever quem são esses 22%, construir o roadmap ouvindo só esse grupo e medir de novo em 6 a 8 semanas.',
          correta: true,
          explicacao:
            'É o processo documentado publicamente pelo Superhuman (22% → 58%). Estreitar o foco em quem já ama é o que move o indicador.',
        },
        {
          texto: 'Escalar aquisição, porque 22% já é um núcleo relevante.',
          correta: false,
          explicacao:
            'A referência de Sean Ellis é 40%. Escalar antes disso queima caixa e mercado.',
        },
        {
          texto: 'Atender os pedidos de quem respondeu "não ficaria decepcionado".',
          correta: false,
          explicacao:
            'Atender quem é indiferente dilui o produto para quem se importa — o oposto do necessário.',
        },
        {
          texto: 'Refazer a pesquisa com outra redação para confirmar o número.',
          correta: false,
          explicacao:
            'Reescrever até obter o resultado desejado é viés de confirmação puro.',
        },
      ],
    },
    {
      pergunta:
        'Qual destas NÃO pode ser uma North Star Metric?',
      alternativas: [
        {
          texto: 'Total acumulado de cadastros desde o lançamento.',
          correta: true,
          explicacao:
            'É métrica de vaidade: só sobe, mesmo com a empresa afundando. Métrica que não pode piorar quando o negócio piora não guia decisão nenhuma.',
        },
        {
          texto: 'Equipes com 3 ou mais membros ativos por semana.',
          correta: false,
          explicacao:
            'Boa NSM para SaaS colaborativo: representa valor real, antecede a receita e pode cair.',
        },
        {
          texto: 'Clientes atendidos que retornam em 6 meses.',
          correta: false,
          explicacao:
            'Boa NSM para negócio local: retorno é a prova concreta de satisfação.',
        },
        {
          texto: 'Transações concluídas entre as duas pontas.',
          correta: false,
          explicacao:
            'Boa NSM para marketplace: só sobe quando oferta e demanda estão saudáveis simultaneamente.',
        },
      ],
    },
    {
      pergunta:
        'Ticket de R$ 180, CMV R$ 70, frete R$ 22, taxa R$ 8, embalagem R$ 4. Qual é o ROAS de equilíbrio?',
      alternativas: [
        {
          texto: 'Cerca de 2,4x — a margem de contribuição é de R$ 76 (42%).',
          correta: true,
          explicacao:
            '180 − 70 − 22 − 8 − 4 = 76, ou 42,2% de margem. ROAS de equilíbrio = 1 ÷ 0,422 ≈ 2,4x. Abaixo disso, cada venda dá prejuízo.',
        },
        {
          texto: 'Cerca de 1,6x — considerando apenas o custo do produto.',
          correta: false,
          explicacao:
            'Ignorar frete, taxa e embalagem é exatamente o erro que faz campanhas "positivas" darem prejuízo.',
        },
        {
          texto: '1,0x — qualquer ROAS acima de 1 é lucrativo.',
          correta: false,
          explicacao:
            'ROAS 1 significa receita igual ao gasto em mídia, sem cobrir nenhum custo do produto.',
        },
        {
          texto: '4,2x — o inverso da margem em pontos percentuais.',
          correta: false,
          explicacao:
            'Confunde a conta: é 1 ÷ 0,422, e não a margem transformada diretamente em múltiplo.',
        },
      ],
    },
    {
      pergunta:
        'Qual comportamento indica o aha moment de forma confiável?',
      alternativas: [
        {
          texto:
            'Um comportamento presente em quase todos os clientes retidos há 6+ meses, raro entre quem saiu no primeiro mês, e cuja causalidade foi validada.',
          correta: true,
          explicacao:
            'Correto. Os dois primeiros critérios encontram o candidato; a validação de causalidade evita otimizar uma correlação por meses.',
        },
        {
          texto: 'A ação mais realizada dentro do produto no primeiro dia.',
          correta: false,
          explicacao:
            'A ação mais comum costuma ser feita por todos, inclusive por quem abandona — logo, não separa os grupos.',
        },
        {
          texto: 'A funcionalidade que os clientes mais elogiam em pesquisa.',
          correta: false,
          explicacao:
            'Elogio declarado não prevê retenção. O critério é comportamento observado.',
        },
        {
          texto: 'A etapa final do fluxo de onboarding.',
          correta: false,
          explicacao:
            'Concluir o onboarding não significa ter obtido valor — a pessoa pode terminar o tour sem nunca usar o produto.',
        },
      ],
    },
    {
      pergunta:
        'Duas empresas têm LTV/CAC de 3:1. A primeira recupera o CAC em 3 meses; a segunda, em 15. O que isso muda?',
      alternativas: [
        {
          texto:
            'A primeira reinveste o mesmo capital quatro vezes ao ano e cresce muito mais rápido; a segunda cresce no limite do seu caixa.',
          correta: true,
          explicacao:
            'Correto. LTV/CAC diz se o negócio é viável; payback diz com que velocidade ele pode crescer, porque determina quando o dinheiro volta ao caixa.',
        },
        {
          texto: 'Nada: a razão LTV/CAC idêntica significa eficiência idêntica.',
          correta: false,
          explicacao:
            'A razão ignora o tempo. Duas empresas com a mesma razão podem ter capacidades de crescimento radicalmente diferentes.',
        },
        {
          texto: 'A segunda é melhor, porque retém clientes por mais tempo.',
          correta: false,
          explicacao:
            'Payback longo não significa retenção maior — pode significar ticket baixo ou CAC alto.',
        },
        {
          texto: 'A primeira tem margem menor, por isso recupera mais rápido.',
          correta: false,
          explicacao: 'É o contrário: margem maior encurta o payback.',
        },
      ],
    },
    {
      pergunta:
        'Sua taxa de acerto em experimentos é de ~20%. Qual é a implicação prática mais importante?',
      alternativas: [
        {
          texto:
            'O custo de cada teste precisa ser baixo e o número de ciclos concluídos importa mais que a genialidade de cada ideia.',
          correta: true,
          explicacao:
            'Correto. Rodar 40 testes por ano dá ~8 ganhos; rodar 8 dá ~1,6. A vantagem competitiva é a velocidade de aprendizado.',
        },
        {
          texto: 'É preciso melhorar a qualidade das hipóteses até superar 50% de acerto.',
          correta: false,
          explicacao:
            'A taxa baixa é característica do método e existe também em times excelentes. Taxa muito alta indica que só se testa o óbvio.',
        },
        {
          texto: 'O programa de experimentação não está funcionando e deve ser revisto.',
          correta: false,
          explicacao:
            '20% está dentro da faixa relatada por times maduros. O problema seria não completar ciclos, não a taxa.',
        },
        {
          texto: 'Deve-se testar apenas as ideias com maior confiança prévia.',
          correta: false,
          explicacao:
            'Isso elimina as apostas grandes — justamente onde estão os ganhos que mudam o patamar.',
        },
      ],
    },
    {
      pergunta:
        'Qual afirmação sobre loops de crescimento está correta?',
      alternativas: [
        {
          texto:
            'Todo loop satura, e por isso é preciso começar a construir o próximo antes de o atual desacelerar.',
          correta: true,
          explicacao:
            'Correto. Loops virais esgotam a rede disponível, loops de conteúdo esgotam variações de busca. Empresas que crescem por muito tempo mantêm loops em estágios diferentes.',
        },
        {
          texto: 'Loops substituem o funil como ferramenta de diagnóstico.',
          correta: false,
          explicacao:
            'Não substituem: o funil diagnostica onde consertar agora; o loop define onde investir no ano.',
        },
        {
          texto: 'Um loop viral com K abaixo de 1 não tem valor prático.',
          correta: false,
          explicacao:
            'K entre 0,3 e 0,7 já reduz muito o CAC efetivo. K ≥ 1 é raríssimo e temporário.',
        },
        {
          texto: 'Loops de dados são os mais rápidos de construir.',
          correta: false,
          explicacao:
            'São os mais lentos e os mais difíceis de copiar — o que é justamente o que os torna valiosos.',
        },
      ],
    },
    {
      pergunta:
        'O que diferencia um aprendizado documentado útil de um registro inútil?',
      alternativas: [
        {
          texto:
            'O útil fala sobre o cliente ou o mecanismo, sendo transferível para outras situações; o inútil apenas registra que algo aconteceu.',
          correta: true,
          explicacao:
            'Correto. "Reduzir campos não move conversão aqui — o abandono real está na página de preço" ensina; "não funcionou" apenas comprova.',
        },
        {
          texto: 'O útil inclui o valor-p e o intervalo de confiança.',
          correta: false,
          explicacao:
            'Dados estatísticos são parte do registro, mas sem o mecanismo eles não geram aprendizado transferível.',
        },
        {
          texto: 'O útil é escrito por quem propôs a hipótese.',
          correta: false,
          explicacao: 'Autoria não determina qualidade do registro.',
        },
        {
          texto: 'O útil documenta apenas os testes vencedores.',
          correta: false,
          explicacao:
            'Os perdedores são metade do valor do programa: derrubam hipóteses parecidas e revelam evidências falsas.',
        },
      ],
    },
    {
      pergunta:
        'Uma pessoa quer aplicar growth em uma clínica odontológica de bairro. O que muda em relação a um SaaS?',
      alternativas: [
        {
          texto:
            'Os canais e as táticas mudam; o método não. Com mercado geográfico finito, retorno e indicação deixam de ser etapas e viram o modelo de negócio.',
          correta: true,
          explicacao:
            'Correto. O funil, a experimentação e a priorização continuam idênticos. O que muda é que não há como crescer indefinidamente trazendo gente nova.',
        },
        {
          texto: 'Growth não se aplica a negócios locais, que dependem de indicação boca a boca.',
          correta: false,
          explicacao:
            'Indicação boca a boca é exatamente um mecanismo de growth — e pode ser trabalhada de forma sistemática.',
        },
        {
          texto: 'É preciso um funil totalmente diferente, com etapas específicas do setor.',
          correta: false,
          explicacao:
            'As cinco etapas do AARRR se aplicam; muda apenas o evento medível que marca cada passagem.',
        },
        {
          texto: 'A prioridade deve ser aquisição, já que o mercado local é limitado.',
          correta: false,
          explicacao:
            'É o inverso: mercado limitado torna retorno e frequência ainda mais decisivos que aquisição.',
        },
      ],
    },
    {
      pergunta:
        'Qual é o sinal mais confiável de que o crescimento da sua empresa é "alugado"?',
      alternativas: [
        {
          texto:
            'Reduzir ou desligar a mídia paga por duas semanas zera o crescimento.',
          correta: true,
          explicacao:
            'Correto. É o teste mais honesto que existe. Se nada sobra, você tem um canal, não um produto com demanda própria.',
        },
        {
          texto: 'O CAC está acima da média do setor.',
          correta: false,
          explicacao:
            'Comparação externa diz pouco: estruturas de custo e margens variam demais entre empresas.',
        },
        {
          texto: 'O ROAS das campanhas caiu no último trimestre.',
          correta: false,
          explicacao:
            'Pode indicar fadiga de criativo ou sazonalidade, não dependência estrutural.',
        },
        {
          texto: 'A maior parte do tráfego vem de dispositivos móveis.',
          correta: false,
          explicacao: 'Não tem relação com dependência de canal pago.',
        },
      ],
    },
    {
      pergunta:
        'Você tem 3 horas por semana para growth em um negócio pequeno. Onde investi-las?',
      alternativas: [
        {
          texto:
            'Um ciclo completo por semana: olhar os números, escolher um experimento barato, rodar e registrar o aprendizado.',
          correta: true,
          explicacao:
            'Correto. Ritmo constante vence volume concentrado, e o ciclo completo é o que gera aprendizado acumulado. Prove o ritmo antes de investir em estrutura.',
        },
        {
          texto: 'Estudar casos de empresas de sucesso para encontrar táticas replicáveis.',
          correta: false,
          explicacao:
            'Estudo sem execução não produz aprendizado sobre o seu cliente — e táticas copiadas fora de contexto raramente funcionam.',
        },
        {
          texto: 'Configurar ferramentas de automação e dashboards completos.',
          correta: false,
          explicacao:
            'Instrumentação básica é necessária, mas montar estrutura sem rodar ciclos é adiar o trabalho que gera resultado.',
        },
        {
          texto: 'Produzir conteúdo, por ser o canal de melhor custo no longo prazo.',
          correta: false,
          explicacao:
            'Conteúdo é ótimo canal, mas escolhê-lo sem antes diagnosticar o gargalo pode significar trabalhar a alavanca errada por meses.',
        },
      ],
    },
  ],
}
