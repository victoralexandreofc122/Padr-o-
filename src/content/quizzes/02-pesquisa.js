/* Teste da Etapa 2 — Pesquisa e Diagnóstico */

export default {
  id: 'etapa-pesquisa',
  etapa: 'pesquisa',
  titulo: 'Teste — Pesquisa e Diagnóstico',
  descricao:
    'ICP e Jobs To Be Done, entrevistas e surveys, instrumentação, análise de funil e análise competitiva.',
  notaCorte: 70,
  questoes: [
    {
      pergunta: 'Qual é a diferença correta entre ICP e persona?',
      alternativas: [
        {
          texto:
            'ICP descreve o tipo de cliente em que o produto funciona melhor e serve para decidir onde investir; persona descreve a pessoa que decide e serve para comunicação e produto.',
          correta: true,
          explicacao:
            'Exato. ICP filtra o mercado (onde investir, quem recusar); persona orienta como falar e o que construir. Definir o ICP primeiro evita criar persona de um público que nem deveria ser o seu.',
        },
        {
          texto: 'São sinônimos; a diferença é apenas de nomenclatura entre agências.',
          correta: false,
          explicacao:
            'Tratá-los como sinônimos é justamente o que faz times gastarem semanas em documentos que não mudam decisão nenhuma.',
        },
        {
          texto: 'ICP é para B2B e persona é para B2C.',
          correta: false,
          explicacao:
            'Os dois conceitos se aplicam aos dois contextos. Em B2C, o ICP descreve o perfil de consumidor; a persona, a pessoa concreta.',
        },
        {
          texto: 'Persona vem de dados e ICP vem de suposição da liderança.',
          correta: false,
          explicacao:
            'É o contrário do ideal: o ICP deve nascer da análise dos seus melhores e piores clientes reais.',
        },
      ],
    },
    {
      pergunta:
        'Você quer construir o ICP do seu negócio. Qual é o ponto de partida correto?',
      alternativas: [
        {
          texto:
            'Comparar os 20 melhores clientes (ficam mais, pagam bem, dão pouco trabalho) com os que saíram rápido, procurando o que os separa.',
          correta: true,
          explicacao:
            'O ICP nasce dos dados que você já tem. O grupo dos piores clientes é tão informativo quanto o dos melhores — e é o que gera os critérios de exclusão.',
        },
        {
          texto: 'Definir o mercado total endereçável e escolher a maior fatia.',
          correta: false,
          explicacao:
            'Tamanho de mercado não indica onde o seu produto funciona melhor. Escolher pela maior fatia costuma levar a um público genérico.',
        },
        {
          texto: 'Perguntar ao time comercial quem eles gostariam de atender.',
          correta: false,
          explicacao:
            'Preferência do time é uma opinião útil, mas não é evidência. O critério é retenção e rentabilidade observadas.',
        },
        {
          texto: 'Copiar o ICP do concorrente mais bem-sucedido do setor.',
          correta: false,
          explicacao:
            'A estrutura de custo, o produto e a proposta dele são outros. O ICP dele pode ser péssimo para você.',
        },
      ],
    },
    {
      pergunta: 'Por que definir critérios de exclusão no ICP é tão importante?',
      alternativas: [
        {
          texto:
            'Porque atender clientes fora do perfil consome o time, gera churn alto e mancha os indicadores — saber recusar protege margem e qualidade.',
          correta: true,
          explicacao:
            'Correto. Os critérios de exclusão são o que dá ao time comercial permissão para dizer não, o que é tão valioso quanto saber a quem dizer sim.',
        },
        {
          texto: 'Porque reduz o custo com ferramentas de CRM.',
          correta: false,
          explicacao: 'Efeito irrelevante perto do impacto em churn, suporte e margem.',
        },
        {
          texto: 'Porque os buscadores premiam sites com público bem definido.',
          correta: false,
          explicacao: 'Não há relação entre critério de exclusão comercial e ranqueamento.',
        },
        {
          texto: 'Porque permite aumentar o preço para quem está fora do perfil.',
          correta: false,
          explicacao:
            'Cobrar mais de quem não tem encaixe não resolve o problema — ele continua cancelando e consumindo suporte.',
        },
      ],
    },
    {
      pergunta:
        'Em uma entrevista com cliente, qual destas perguntas produz informação confiável?',
      alternativas: [
        {
          texto: '"Me conta a última vez que esse problema apareceu. O que você fez?"',
          correta: true,
          explicacao:
            'Pergunta sobre comportamento passado e concreto. Memória de episódio específico é confiável e revela o processo real, incluindo as soluções alternativas.',
        },
        {
          texto: '"Você usaria um produto que resolvesse isso automaticamente?"',
          correta: false,
          explicacao:
            'Pergunta hipotética sobre o futuro. As pessoas dizem sim para agradar — não há custo nenhum em concordar.',
        },
        {
          texto: '"Quanto você pagaria por uma solução assim?"',
          correta: false,
          explicacao:
            'Ninguém sabe precificar o que nunca usou. O número dito é sistematicamente fantasioso.',
        },
        {
          texto: '"O que você acha da nossa ideia?"',
          correta: false,
          explicacao:
            'Convida a pessoa a ser crítica de produto, papel para o qual ela não tem contexto — e a resposta educada é sempre elogio.',
        },
      ],
    },
    {
      pergunta:
        'Qual é a ordem correta entre pesquisa qualitativa e survey?',
      alternativas: [
        {
          texto:
            'Qualitativo primeiro, para descobrir o problema; survey depois, para medir a frequência do que foi descoberto.',
          correta: true,
          explicacao:
            'Correto. Survey só oferece opções que você já conhece — usá-lo para descobrir apenas confirma o que você já pensava.',
        },
        {
          texto: 'Survey primeiro, para ter volume, e entrevistas depois para aprofundar.',
          correta: false,
          explicacao:
            'Esta é a inversão mais comum. O survey inicial limita as respostas ao que você imaginou, criando viés de confirmação.',
        },
        {
          texto: 'Tanto faz — os dois medem a mesma coisa com precisão diferente.',
          correta: false,
          explicacao:
            'Medem coisas diferentes: qualitativo revela o porquê e o mecanismo; survey mede prevalência.',
        },
        {
          texto: 'Apenas survey, porque entrevista tem amostra pequena demais para valer.',
          correta: false,
          explicacao:
            'Entrevista não busca representatividade estatística: busca compreensão. Cinco entrevistas bem feitas revelam mais causa do que mil respostas fechadas.',
        },
      ],
    },
    {
      pergunta:
        'Sua empresa tem um painel, mas ninguém confia nele e as decisões continuam sendo por opinião. Qual é a causa mais provável?',
      alternativas: [
        {
          texto:
            'Não existe um plano de rastreamento: falta definição escrita do que cada evento significa e quando dispara.',
          correta: true,
          explicacao:
            'Correto. Desconfiança quase sempre vem de instrumentação sem definição. Se três pessoas dão três números diferentes para "clientes novos", o problema é de definição, não de ferramenta.',
        },
        {
          texto: 'A ferramenta de analytics escolhida é inadequada.',
          correta: false,
          explicacao:
            'Ferramenta gratuita bem instrumentada vale mais que ferramenta cara mal configurada. Trocar de ferramenta sem plano repete o problema.',
        },
        {
          texto: 'O time não recebeu treinamento suficiente na ferramenta.',
          correta: false,
          explicacao:
            'Treinamento ajuda a extrair dados, mas não resolve dados que não significam o que parecem significar.',
        },
        {
          texto: 'Falta um profissional de dados dedicado.',
          correta: false,
          explicacao:
            'Pode ajudar, mas sem plano de rastreamento o profissional novo herda exatamente o mesmo caos.',
        },
      ],
    },
    {
      pergunta:
        'Qual é a falha de instrumentação que mais custa dinheiro diretamente?',
      alternativas: [
        {
          texto:
            'Perder a origem do cliente no caminho, impossibilitando calcular CAC por canal.',
          correta: true,
          explicacao:
            'Sem origem preservada do primeiro toque até a venda, o CAC por canal é ficção — e todo o investimento em mídia passa a ser decidido no escuro.',
        },
        {
          texto: 'Não medir o tempo médio de permanência na página.',
          correta: false,
          explicacao: 'Métrica de apoio, raramente decisiva para investimento.',
        },
        {
          texto: 'Não ter mapa de calor nas páginas principais.',
          correta: false,
          explicacao: 'Útil para gerar hipóteses de CRO, mas não afeta a alocação de verba.',
        },
        {
          texto: 'Não registrar o navegador usado pelo visitante.',
          correta: false,
          explicacao: 'Informação técnica de baixo impacto em decisão de growth.',
        },
      ],
    },
    {
      pergunta:
        'Um funil tem: 48.000 visitantes → 19.200 viram produto → 4.800 carrinhos → 2.160 checkouts → 821 compras. Qual afirmação está correta?',
      alternativas: [
        {
          texto:
            'Melhorar a passagem checkout → compra tende a render mais por esforço, porque o ganho não é diluído pelas etapas seguintes.',
          correta: true,
          explicacao:
            'Correto. Melhorias no fundo do funil chegam inteiras ao resultado; as do topo são multiplicadas por todas as taxas seguintes e chegam reduzidas.',
        },
        {
          texto:
            'A prioridade é a passagem visitante → produto, porque perde 28.800 pessoas.',
          correta: false,
          explicacao:
            'É a maior perda absoluta, mas topo de funil sempre perde muito — grande parte nunca teve intenção de comprar. O esforço ali rende menos por ponto ganho.',
        },
        {
          texto: 'A conversão total de 1,71% está abaixo do mercado e deve ser o foco.',
          correta: false,
          explicacao:
            'Comparação com benchmark externo diz pouco: a definição de etapa de cada empresa é diferente. Compare com o seu próprio histórico.',
        },
        {
          texto: 'O funil está saudável e o foco deve ser aumentar o tráfego.',
          correta: false,
          explicacao:
            'Aumentar o topo com vazamentos conhecidos multiplica a perda em vez de resolvê-la.',
        },
      ],
    },
    {
      pergunta:
        'A conversão do seu site melhorou em todos os segmentos, mas a taxa total piorou. O que aconteceu?',
      alternativas: [
        {
          texto:
            'A composição mudou: cresceu a participação de um segmento que converte pior, puxando a média para baixo.',
          correta: true,
          explicacao:
            'É o paradoxo de composição. Por isso nunca se lê a taxa agregada sem olhar como a mistura de segmentos mudou no período.',
        },
        {
          texto: 'Há erro de medição — isso é matematicamente impossível.',
          correta: false,
          explicacao:
            'É perfeitamente possível e acontece com frequência quando um canal de menor qualidade cresce em volume.',
        },
        {
          texto: 'A sazonalidade afetou apenas o total, não os segmentos.',
          correta: false,
          explicacao:
            'Sazonalidade afetaria os segmentos também. A explicação está na mudança de proporção entre eles.',
        },
        {
          texto: 'O teste A/B em andamento contaminou os números.',
          correta: false,
          explicacao:
            'Um teste bem dividido afeta os grupos proporcionalmente e não produziria esse padrão.',
        },
      ],
    },
    {
      pergunta:
        'Ao fazer análise competitiva, qual é a fonte de maior valor e menor custo?',
      alternativas: [
        {
          texto:
            'As avaliações negativas públicas dos concorrentes — cada reclamação recorrente é um espaço de posicionamento já verbalizado pelo cliente.',
          correta: true,
          explicacao:
            'Correto. É informação gratuita, específica e vinda diretamente de quem viveu o problema — muito mais acionável que comparar listas de funcionalidades.',
        },
        {
          texto: 'A comparação detalhada de funcionalidades, item por item.',
          correta: false,
          explicacao:
            'Consome muito tempo e leva à indiferenciação: a conclusão fácil é "vamos fazer igual".',
        },
        {
          texto: 'A estimativa de faturamento dos concorrentes.',
          correta: false,
          explicacao:
            'Difícil de obter com confiabilidade e raramente muda alguma decisão prática.',
        },
        {
          texto: 'Acompanhar diariamente todas as publicações deles em redes sociais.',
          correta: false,
          explicacao:
            'Alto custo de atenção e baixo retorno. Leva a reagir a movimentos irrelevantes.',
        },
      ],
    },
  ],
}
