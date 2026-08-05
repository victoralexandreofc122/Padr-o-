/* Teste da Etapa 4 — Ativação, Retenção e Receita */

export default {
  id: 'etapa-retencao',
  etapa: 'retencao',
  titulo: 'Teste — Ativação, Retenção e Receita',
  descricao:
    'Aha moment, coortes e churn, loops de hábito, pricing e programas de indicação.',
  notaCorte: 70,
  questoes: [
    {
      pergunta:
        'Você descobriu que usuários que preenchem a foto do perfil retêm 3x mais. Qual é o próximo passo correto?',
      alternativas: [
        {
          texto:
            'Levar deliberadamente um grupo de novos usuários a preencher a foto e comparar a retenção com um grupo controle.',
          correta: true,
          explicacao:
            'Correto. Isso testa causalidade. Pode ser apenas que gente já engajada preencha a foto — nesse caso, forçar o preenchimento não muda nada.',
        },
        {
          texto: 'Tornar a foto de perfil obrigatória no cadastro imediatamente.',
          correta: false,
          explicacao:
            'Confunde correlação com causa e ainda adiciona atrito no momento mais sensível do funil.',
        },
        {
          texto: 'Definir "preencheu a foto" como a métrica oficial de ativação.',
          correta: false,
          explicacao:
            'Só se ela provar prever retenção causalmente. Definir ativação por correlação leva o time a otimizar a coisa errada por meses.',
        },
        {
          texto: 'Enviar campanha para toda a base pedindo que preencham a foto.',
          correta: false,
          explicacao:
            'Sem grupo de controle, você não conseguirá distinguir o efeito da mudança de qualquer outra variação do período.',
        },
      ],
    },
    {
      pergunta:
        'Ao analisar sua tabela de coortes, você vê que a retenção em M1 subiu de 68% (janeiro) para 81% (maio). O que isso indica?',
      alternativas: [
        {
          texto:
            'As mudanças feitas no produto ou no onboarding nos últimos meses estão funcionando — é a leitura vertical, que compara safras no mesmo momento de vida.',
          correta: true,
          explicacao:
            'Correto. A leitura vertical é a única que prova impacto de mudanças, porque isola o efeito da idade da coorte.',
        },
        {
          texto: 'A base está envelhecendo e ficando mais fiel naturalmente.',
          correta: false,
          explicacao:
            'Isso apareceria na leitura horizontal. Aqui, safras diferentes estão sendo comparadas no mesmo M1.',
        },
        {
          texto: 'Houve sazonalidade favorável em maio.',
          correta: false,
          explicacao:
            'Possível como fator, mas a melhoria progressiva mês a mês sugere efeito de mudanças, não de um mês isolado.',
        },
        {
          texto: 'A amostra de maio ainda é pequena e o número não é confiável.',
          correta: false,
          explicacao:
            'A coorte de maio tinha 650 pessoas no exemplo da aula — amostra maior que as anteriores.',
        },
      ],
    },
    {
      pergunta:
        'A curva de retenção do seu produto cai continuamente até perto de zero, sem estabilizar. O que fazer?',
      alternativas: [
        {
          texto:
            'Parar de investir em aquisição e voltar para produto e segmentação — não há núcleo de gente para quem o produto é essencial.',
          correta: true,
          explicacao:
            'Correto. Curva que vai a zero indica ausência de product-market fit. Aumentar aquisição nesse cenário só acelera a perda de dinheiro e a queima do mercado.',
        },
        {
          texto: 'Aumentar o investimento em mídia para compensar a perda com volume.',
          correta: false,
          explicacao:
            'É o erro clássico: encher um balde furado. A base se estabiliza em um patamar baixo independentemente do volume de entrada.',
        },
        {
          texto: 'Criar um programa de indicação para gerar crescimento orgânico.',
          correta: false,
          explicacao:
            'Sem clientes satisfeitos, não há quem indique. Indicação exige retenção saudável antes.',
        },
        {
          texto: 'Reduzir o preço para aumentar a percepção de valor.',
          correta: false,
          explicacao:
            'Preço menor não resolve produto que não entrega valor — apenas reduz a receita da mesma perda.',
        },
      ],
    },
    {
      pergunta:
        'Qual é o tipo de churn mais barato de recuperar e com frequência ignorado?',
      alternativas: [
        {
          texto:
            'O involuntário: cartão expirado, limite insuficiente e falha na cobrança, que se resolve com régua de novas tentativas e aviso prévio.',
          correta: true,
          explicacao:
            'Correto. É receita que já era sua, perdida por falha operacional. O conjunto de melhorias tem um dos melhores retornos por hora de trabalho em todo o funil.',
        },
        {
          texto: 'O churn por preço, que se resolve com desconto de retenção.',
          correta: false,
          explicacao:
            'Desconto adia o cancelamento e piora a margem. Reclamação de preço quase sempre é valor percebido insuficiente.',
        },
        {
          texto: 'O churn por mudança de fornecedor, revertido com contraproposta.',
          correta: false,
          explicacao:
            'Contraproposta no momento da saída tem taxa de sucesso baixa e custo alto — a decisão já foi tomada.',
        },
        {
          texto: 'O churn de clientes inativos, resolvido com campanha de reengajamento.',
          correta: false,
          explicacao:
            'Reengajamento ajuda, mas é bem menos previsível e mais caro do que corrigir uma falha de cobrança.',
        },
      ],
    },
    {
      pergunta:
        'Seu churn se concentra nos primeiros 60 dias de vida do cliente. Qual é a hipótese mais provável?',
      alternativas: [
        {
          texto:
            'Venda mal qualificada ou expectativa desalinhada — vale segmentar o churn por canal de aquisição antes de mexer no produto.',
          correta: true,
          explicacao:
            'Correto. Churn precoce raramente é problema de produto: é público errado ou promessa que a entrega não cumpre. Um canal específico costuma ser o responsável.',
        },
        {
          texto: 'O produto tem falhas técnicas que aparecem com o uso prolongado.',
          correta: false,
          explicacao:
            'Falhas de uso prolongado gerariam churn tardio, não concentrado nos primeiros 60 dias.',
        },
        {
          texto: 'O preço está acima do que o mercado aceita pagar.',
          correta: false,
          explicacao:
            'Se fosse preço, a perda ocorreria antes da compra, não depois de dois meses pagando.',
        },
        {
          texto: 'A concorrência lançou algo melhor no período.',
          correta: false,
          explicacao:
            'Movimento de concorrência afetaria coortes de todas as idades, não apenas as novas.',
        },
      ],
    },
    {
      pergunta:
        'Ao testar notificações e obter aumento de retorno, qual contra-métrica é obrigatória?',
      alternativas: [
        {
          texto: 'Taxa de desativação de notificações e de desinstalação do app.',
          correta: true,
          explicacao:
            'Correto. É comum uma frequência maior aumentar o retorno no primeiro mês e destruir a base no terceiro. Sem a contra-métrica, você descobre tarde.',
        },
        {
          texto: 'Número de downloads na loja de aplicativos.',
          correta: false,
          explicacao: 'Downloads medem aquisição, não o efeito colateral da notificação.',
        },
        {
          texto: 'Tempo médio de carregamento do aplicativo.',
          correta: false,
          explicacao: 'Métrica técnica sem relação direta com o risco desse experimento.',
        },
        {
          texto: 'Volume de tráfego orgânico no site.',
          correta: false,
          explicacao: 'Não captura o dano causado por excesso de notificações.',
        },
      ],
    },
    {
      pergunta: 'Qual é a característica de um bom eixo de cobrança (métrica de valor)?',
      alternativas: [
        {
          texto:
            'Fazer o cliente pagar mais quando ele está tendo mais sucesso, não quando está sofrendo.',
          correta: true,
          explicacao:
            'Correto. Cobrar por transação processada acompanha quem prospera; cobrar por armazenamento de backup pune quem cresce. O primeiro gera muito menos atrito na renovação.',
        },
        {
          texto: 'Ser o mesmo eixo usado pelos concorrentes, para facilitar a comparação.',
          correta: false,
          explicacao:
            'Facilitar comparação transforma a decisão em disputa de preço — normalmente o oposto do que você quer.',
        },
        {
          texto: 'Ser o mais simples possível, idealmente um preço único para todos.',
          correta: false,
          explicacao:
            'Simplicidade ajuda, mas preço único impede capturar valor de clientes que extraem muito mais do produto.',
        },
        {
          texto: 'Estar atrelado ao custo de servir cada cliente.',
          correta: false,
          explicacao:
            'Custo define o piso, não o preço. Em produto digital, o custo marginal é quase zero e não informa quanto vale para o cliente.',
        },
      ],
    },
    {
      pergunta:
        'Um teste de preço mostrou: preço 30% maior, conversão 15% menor. Como interpretar?',
      alternativas: [
        {
          texto:
            'O preço maior gera mais receita — a métrica correta para teste de preço é receita por visitante, não taxa de conversão.',
          correta: true,
          explicacao:
            'Correto. 1,30 × 0,85 = 1,105, ou seja, ~10% mais receita pelo mesmo tráfego. Quem olha só conversão conclui que o teste falhou e perde margem em cada venda dali em diante.',
        },
        {
          texto: 'O teste falhou, porque a conversão caiu.',
          correta: false,
          explicacao:
            'Conversão sempre cai quando o preço sobe. Isoladamente, ela não responde à pergunta do teste.',
        },
        {
          texto: 'O resultado é neutro e precisa de mais tempo para concluir.',
          correta: false,
          explicacao:
            'Não é neutro: a receita por visitante subiu ~10%. Vale confirmar a amostra, mas a direção está clara.',
        },
        {
          texto: 'É preciso baixar o preço para recuperar a conversão perdida.',
          correta: false,
          explicacao:
            'Isso trocaria mais receita por uma métrica intermediária melhor — exatamente a decisão errada.',
        },
      ],
    },
    {
      pergunta: 'Qual é o pré-requisito para lançar um programa de indicação?',
      alternativas: [
        {
          texto:
            'Retenção saudável: precisa existir gente satisfeita o bastante para colocar o próprio nome em jogo.',
          correta: true,
          explicacao:
            'Correto. Sem clientes satisfeitos, o programa não salva nada — apenas acelera a exposição do problema de retenção.',
        },
        {
          texto: 'Um orçamento robusto para prêmios em dinheiro.',
          correta: false,
          explicacao:
            'Prêmio em dinheiro costuma ser o pior: atrai quem não se importa com o produto. O melhor prêmio é o próprio produto.',
        },
        {
          texto: 'Uma ferramenta especializada de gestão de indicações.',
          correta: false,
          explicacao:
            'Ferramenta ajuda na operação, mas não resolve a ausência do pré-requisito real.',
        },
        {
          texto: 'Volume alto de tráfego no site para divulgar o programa.',
          correta: false,
          explicacao:
            'O convite deve aparecer dentro do fluxo de uso, depois de um momento de valor — não em campanha de tráfego.',
        },
      ],
    },
    {
      pergunta:
        'Seu fator K é 0,5 com ciclo viral de 30 dias. Qual mudança tende a ser mais fácil e igualmente poderosa?',
      alternativas: [
        {
          texto:
            'Encurtar o tempo de ciclo — reduzir o intervalo entre entrar e convidar multiplica o número de ciclos por ano.',
          correta: true,
          explicacao:
            'Correto. K de 0,5 com ciclo de 5 dias produz 73 ciclos por ano contra 12. É a variável mais esquecida e frequentemente a mais fácil de melhorar.',
        },
        {
          texto: 'Aumentar o valor do prêmio para elevar o K acima de 1.',
          correta: false,
          explicacao:
            'K ≥ 1 é raríssimo e temporário. Além disso, prêmio maior costuma atrair indicação de baixa qualidade.',
        },
        {
          texto: 'Enviar mais convites por usuário, mesmo que a conversão caia.',
          correta: false,
          explicacao:
            'Se a conversão cai proporcionalmente, o K não muda — e o excesso de convites desgasta a relação do usuário com seus contatos.',
        },
        {
          texto: 'Aumentar o tráfego pago para ampliar a base que entra no loop.',
          correta: false,
          explicacao:
            'Isso aumenta a entrada, mas não melhora a eficiência do loop, que é onde está a alavanca composta.',
        },
      ],
    },
  ],
}
