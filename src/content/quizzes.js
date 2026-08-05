/* ==========================================================================
   Growth OS — Testes
   Cada questão traz explicação para TODAS as alternativas: errar é parte do
   aprendizado, e o aluno precisa entender por que a opção que escolheu falha.
   ========================================================================== */

export const QUIZZES = [
  {
    id: 'etapa-fundamentos',
    etapa: 'fundamentos',
    titulo: 'Teste — Fundamentos de Growth',
    descricao:
      'Cobre as 5 aulas da Etapa 1: definição de growth, experimentação, funil AARRR, PMF e North Star Metric.',
    notaCorte: 70,
    questoes: [
      {
        pergunta:
          'Uma empresa tem 10.000 visitantes/mês, converte 2% em clientes e perde 20% da base todo mês. O CEO quer dobrar o investimento em mídia. Qual é a objeção mais forte?',
        alternativas: [
          {
            texto:
              'Dobrar a mídia dobra os clientes novos, mas a base só se estabiliza em um patamar limitado pelo churn de 20% — melhorar retenção geraria o mesmo resultado sem custo adicional.',
            correta: true,
            explicacao:
              'Exato. Com 200 clientes novos e 20% de churn, a base estabiliza em 200÷0,20 = 1.000. Reduzir o churn para 10% leva ao mesmo resultado que dobrar a aquisição — e sem gastar mais.',
          },
          {
            texto: 'Mídia paga nunca funciona para negócios com churn alto.',
            correta: false,
            explicacao:
              'Absoluto demais. Mídia paga pode funcionar mesmo com churn relevante, desde que o LTV cubra o CAC. O problema não é o canal, é a ordem das prioridades.',
          },
          {
            texto: 'A taxa de conversão de 2% está abaixo do mercado e deveria ser o foco.',
            correta: false,
            explicacao:
              'Não há como afirmar isso sem contexto — 2% é uma conversão razoável em muitos setores. E, mesmo se fosse baixa, o vazamento de 20% ao mês é maior.',
          },
          {
            texto: 'É preciso testar outros canais antes de aumentar o investimento no atual.',
            correta: false,
            explicacao:
              'Diversificar canal é boa prática, mas não resolve o problema central: o balde continua furado, independentemente de onde vem a água.',
          },
        ],
      },
      {
        pergunta: 'Qual destas é uma hipótese, e não uma opinião?',
        alternativas: [
          {
            texto:
              'Porque 62% abandonam no formulário de 9 campos, acreditamos que reduzi-lo a 3 campos aumentará a conversão de visitante em lead de 2,1% para 2,8% em 3 semanas.',
            correta: true,
            explicacao:
              'Tem os quatro elementos: evidência (62% abandonam), mudança (3 campos), efeito (conversão visitante→lead) e critério mensurável com prazo (2,1%→2,8% em 3 semanas).',
          },
          {
            texto: 'Acreditamos que o formulário está longo demais e precisa ser reduzido.',
            correta: false,
            explicacao:
              'Falta evidência e, principalmente, critério de sucesso. Não existe resultado possível que prove que essa afirmação estava errada.',
          },
          {
            texto:
              'Vamos reduzir o formulário para 3 campos porque o concorrente faz assim e converte melhor.',
            correta: false,
            explicacao:
              'A evidência é externa e não verificável no seu contexto. Além disso, não há critério de sucesso definido.',
          },
          {
            texto:
              'Reduzir o formulário vai melhorar muito a experiência do usuário e a conversão.',
            correta: false,
            explicacao:
              '"Melhorar muito" não é mensurável. Sem número e sem prazo, qualquer resultado pode ser interpretado como sucesso.',
          },
        ],
      },
      {
        pergunta:
          'Times maduros de experimentação relatam que a maioria dos testes não vence. Qual é a implicação prática mais importante disso?',
        alternativas: [
          {
            texto:
              'O custo de cada teste precisa ser baixo, e o volume de ciclos concluídos importa mais do que a genialidade de cada ideia.',
            correta: true,
            explicacao:
              'Se ~80% falham, você precisa falhar barato e falhar muitas vezes. A vantagem competitiva é a velocidade de aprendizado, não a qualidade das ideias iniciais.',
          },
          {
            texto: 'É preciso contratar profissionais mais experientes para elevar a taxa de acerto.',
            correta: false,
            explicacao:
              'Experiência ajuda na qualidade das hipóteses, mas a taxa baixa é característica do próprio método — ela existe também em times excelentes.',
          },
          {
            texto: 'A taxa de testes vencedores deve virar a principal meta do time.',
            correta: false,
            explicacao:
              'Perigoso. Cobrar taxa de vitória faz o time testar só o óbvio e evitar as perguntas grandes, que é onde estão os ganhos relevantes.',
          },
          {
            texto: 'É melhor rodar poucos testes bem planejados do que muitos testes.',
            correta: false,
            explicacao:
              'Planejamento importa, mas com taxa de acerto de ~20%, rodar 8 testes por ano gera pouquíssimo aprendizado. Volume e rigor não são opostos.',
          },
        ],
      },
      {
        pergunta:
          'Na prática, em que ordem se deve atacar as etapas do funil AARRR na maioria dos negócios?',
        alternativas: [
          {
            texto: 'Retenção → Ativação → Receita → Aquisição → Indicação',
            correta: true,
            explicacao:
              'Correto. Vedar o funil antes de encher: sem retenção, todo investimento em aquisição escapa. Indicação vem por último porque exige uma base satisfeita.',
          },
          {
            texto: 'Aquisição → Ativação → Retenção → Receita → Indicação',
            correta: false,
            explicacao:
              'Essa é a ordem da jornada do cliente, não a ordem de trabalho. Atacar aquisição primeiro é o erro mais comum e mais caro em growth.',
          },
          {
            texto: 'Receita → Aquisição → Retenção → Ativação → Indicação',
            correta: false,
            explicacao:
              'Otimizar preço antes de ter gente ativa e retida produz ganho pequeno sobre uma base que está evaporando.',
          },
          {
            texto: 'Indicação → Aquisição → Ativação → Retenção → Receita',
            correta: false,
            explicacao:
              'Indicação sem base satisfeita é campanha de convite sem lastro. É a última etapa a ser trabalhada, não a primeira.',
          },
        ],
      },
      {
        pergunta:
          'Seu funil tem duas passagens: A converte 90% e recebe 100.000 pessoas; B converte 20% e recebe 500. Qual priorizar?',
        alternativas: [
          {
            texto: 'A etapa A — perde 10.000 pessoas, contra 400 na etapa B.',
            correta: true,
            explicacao:
              'A regra é priorizar pela maior perda absoluta. Melhorar A de 90% para 92% recupera 2.000 pessoas; zerar completamente a perda de B recuperaria 400.',
          },
          {
            texto: 'A etapa B — 20% é uma taxa muito baixa e há mais espaço para melhorar.',
            correta: false,
            explicacao:
              'Erro clássico: o percentual chama atenção, mas o volume é irrelevante. Percentual baixo em etapa pequena não move o negócio.',
          },
          {
            texto: 'As duas ao mesmo tempo, dividindo o esforço do time.',
            correta: false,
            explicacao:
              'Dividir esforço entre uma alavanca grande e uma pequena reduz o retorno total. Priorizar significa escolher.',
          },
          {
            texto: 'Nenhuma — é preciso aumentar o topo do funil primeiro.',
            correta: false,
            explicacao:
              'Aumentar o topo com vazamentos conhecidos multiplica a perda. Corrija o maior vazamento antes de trazer mais gente.',
          },
        ],
      },
      {
        pergunta:
          'Na pesquisa de Sean Ellis, qual público deve responder à pergunta sobre product-market fit?',
        alternativas: [
          {
            texto: 'Usuários que utilizaram o produto recentemente, com um critério mínimo de uso real.',
            correta: true,
            explicacao:
              'Certo. O critério mais usado é ter usado pelo menos 2 vezes nas últimas 2 semanas. Quem não usou não tem base para responder.',
          },
          {
            texto: 'Todos os cadastrados na base, para ter a maior amostra possível.',
            correta: false,
            explicacao:
              'Incluir quem nunca ativou contamina o resultado para baixo e não gera informação acionável — a resposta reflete falta de ativação, não falta de PMF.',
          },
          {
            texto: 'Apenas os clientes que pagam o plano mais caro.',
            correta: false,
            explicacao:
              'Enviesa o resultado para cima e esconde justamente o problema que a pesquisa deveria revelar.',
          },
          {
            texto: 'Os clientes que cancelaram, para entender por que saíram.',
            correta: false,
            explicacao:
              'Pesquisa de cancelamento é valiosa, mas é outro instrumento. O teste de PMF mede a intensidade entre quem está usando.',
          },
        ],
      },
      {
        pergunta: 'Sua pesquisa de PMF deu 22% de "muito decepcionado". Qual é o melhor próximo passo?',
        alternativas: [
          {
            texto:
              'Descrever quem são os 22%, construir o roadmap ouvindo só esse grupo e medir de novo em 6 a 8 semanas.',
            correta: true,
            explicacao:
              'É o processo que o Superhuman documentou publicamente (22% → 58%). Estreitar o foco em quem já ama é o que move o indicador.',
          },
          {
            texto: 'Atender aos pedidos de quem respondeu "não ficaria decepcionado", para conquistar esse grupo.',
            correta: false,
            explicacao:
              'Contraintuitivo, mas é o caminho errado: atender quem é indiferente dilui o produto justamente para quem se importa.',
          },
          {
            texto: 'Aumentar o investimento em aquisição para ampliar a amostra da pesquisa.',
            correta: false,
            explicacao:
              'Escalar sem PMF é a forma mais rápida de queimar caixa e mercado. Amostra maior não muda o diagnóstico.',
          },
          {
            texto: 'Refazer a pesquisa com outra redação, já que 22% parece baixo demais.',
            correta: false,
            explicacao:
              'Reescrever a pergunta até obter o número desejado é viés de confirmação puro. O 22% é informação, não erro de medição.',
          },
        ],
      },
      {
        pergunta: 'Qual destas NÃO serve como North Star Metric?',
        alternativas: [
          {
            texto: 'Total acumulado de cadastros desde o lançamento.',
            correta: true,
            explicacao:
              'É métrica de vaidade: só sobe, nunca cai, mesmo com a empresa afundando. Uma métrica que não pode piorar não guia decisão nenhuma.',
          },
          {
            texto: 'Equipes com 3 ou mais membros ativos por semana.',
            correta: false,
            explicacao:
              'É uma boa NSM para SaaS colaborativo: representa valor real, antecede a receita e pode cair.',
          },
          {
            texto: 'Noites efetivamente reservadas na plataforma.',
            correta: false,
            explicacao:
              'Boa NSM para marketplace: só sobe quando as duas pontas obtêm valor ao mesmo tempo.',
          },
          {
            texto: 'Clientes que recompraram nos últimos 90 dias.',
            correta: false,
            explicacao:
              'Boa NSM para e-commerce: mede valor entregue de forma recorrente e responde rápido a problemas de produto ou entrega.',
          },
        ],
      },
      {
        pergunta:
          'Sua NSM é "pedidos por mês". Qual contra-métrica protege contra a otimização destrutiva mais provável?',
        alternativas: [
          {
            texto: 'Margem de contribuição por pedido.',
            correta: true,
            explicacao:
              'O atalho destrutivo é dar cupom agressivo: os pedidos sobem e a empresa perde dinheiro em cada um. A margem é o freio certo.',
          },
          {
            texto: 'Número de visitantes únicos no site.',
            correta: false,
            explicacao:
              'Tráfego não protege contra nada — inclusive costuma subir junto com a promoção agressiva.',
          },
          {
            texto: 'Quantidade de SKUs disponíveis no catálogo.',
            correta: false,
            explicacao:
              'Não tem relação com o risco. Sortimento é decisão comercial, não salvaguarda de métrica.',
          },
          {
            texto: 'Seguidores nas redes sociais.',
            correta: false,
            explicacao:
              'Métrica de vaidade e sem conexão com o risco de destruir margem.',
          },
        ],
      },
      {
        pergunta:
          'Qual é o teste mais direto para saber se o seu crescimento depende inteiramente de mídia paga?',
        alternativas: [
          {
            texto: 'Reduzir ou desligar a mídia por duas semanas e observar o que sobra de crescimento.',
            correta: true,
            explicacao:
              'É o teste mais honesto. Se desligar zera o crescimento, você tem um canal, não um produto com demanda própria.',
          },
          {
            texto: 'Comparar o seu CAC com o de empresas do mesmo setor.',
            correta: false,
            explicacao:
              'Comparação externa diz pouco: estruturas de custo e margens variam demais entre empresas.',
          },
          {
            texto: 'Verificar se o ROAS das campanhas está acima de 3.',
            correta: false,
            explicacao:
              'ROAS mede eficiência da campanha, não a dependência estrutural do canal. Pode estar alto e o negócio continuar 100% dependente de mídia.',
          },
          {
            texto: 'Perguntar aos clientes novos como conheceram a empresa.',
            correta: false,
            explicacao:
              'Ajuda, mas a autodeclaração de origem é notoriamente imprecisa. O teste de desligar mede comportamento, não memória.',
          },
        ],
      },
    ],
  },
]

export const QUIZZES_POR_ID = Object.fromEntries(QUIZZES.map((q) => [q.id, q]))

export function getQuiz(id) {
  return QUIZZES_POR_ID[id] || null
}

export function quizDaEtapa(etapaId) {
  return QUIZZES.find((q) => q.etapa === etapaId) || null
}
