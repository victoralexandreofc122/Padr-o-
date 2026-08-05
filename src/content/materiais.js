/* ==========================================================================
   Growth OS — Biblioteca de materiais
   Playbooks, checklists e templates imprimíveis (Baixar PDF) e planilhas CSV
   prontas para abrir no Excel / Google Sheets.
   ========================================================================== */

export const TIPOS_MATERIAL = [
  { id: 'playbook', rotulo: 'Playbook', descricao: 'Guia completo de execução' },
  { id: 'checklist', rotulo: 'Checklist', descricao: 'Lista de verificação para auditar' },
  { id: 'template', rotulo: 'Template', descricao: 'Modelo para preencher e usar' },
  { id: 'planilha', rotulo: 'Planilha', descricao: 'CSV pronto para Excel/Sheets' },
]

export const MATERIAIS = [
  /* ----------------------------------------------------------- PLAYBOOKS */
  {
    id: 'playbook-aquisicao',
    tipo: 'playbook',
    tipoRotulo: 'Playbook',
    titulo: 'Playbook de Aquisição',
    resumo:
      'Como escolher canais, testar sem desperdiçar verba e saber quando escalar ou desligar.',
    tempo: 20,
    blocos: [
      { t: 'h2', texto: '1. Antes de escolher canal' },
      {
        t: 'checklist',
        itens: [
          'A retenção da coorte mais recente estabiliza acima de zero',
          'A taxa de ativação está medida e é conhecida',
          'A margem de contribuição por venda está calculada',
          'Existe rastreamento de origem funcionando (UTM + evento de conversão)',
          'Sei quanto posso pagar por cliente (teto de CAC = LTV ÷ 3)',
        ],
      },
      {
        t: 'callout',
        variante: 'danger',
        titulo: 'Não avance sem isso',
        texto:
          'Se algum item acima estiver em aberto, resolver isso rende mais do que qualquer canal novo. Canal sobre funil furado multiplica prejuízo.',
      },
      { t: 'h2', texto: '2. Listar e classificar os canais' },
      {
        t: 'p',
        texto:
          'Liste todos os canais possíveis, sem filtrar. Depois classifique cada um em três colunas: **improvável**, **possível** e **provável**. A regra é escolher no máximo 3 "prováveis" para testar em paralelo.',
      },
      {
        t: 'tabela',
        colunas: ['Canal', 'Adequado quando', 'Sinal de que não é para você'],
        linhas: [
          ['Busca orgânica (SEO)', 'Existe volume de busca com intenção clara', 'Categoria nova, que ninguém procura ainda'],
          ['Mídia paga em busca', 'Intenção alta e margem que suporta o clique', 'Ticket baixo e leilão dominado por grandes'],
          ['Mídia paga social', 'Público definível por interesse ou comportamento', 'Produto que exige explicação longa'],
          ['Conteúdo e newsletter', 'Ciclo de decisão longo, mercado a ser educado', 'Compra por impulso e decisão imediata'],
          ['Outbound', 'Ticket alto e ICP bem delimitado', 'Ticket baixo — a conta não fecha'],
          ['Parcerias e afiliados', 'Margem suporta comissão relevante', 'Margem apertada ou marca em construção'],
          ['Comunidade', 'Público com identidade e problema comum', 'Público disperso, sem identidade compartilhada'],
          ['Marketplaces', 'Produto comparável e logística resolvida', 'Produto que depende de venda consultiva'],
          ['Indicação', 'Base satisfeita e prêmio de baixo custo marginal', 'Retenção fraca — não há quem indique'],
        ],
      },
      { t: 'h2', texto: '3. Desenhar o teste de canal' },
      {
        t: 'passos',
        itens: [
          {
            titulo: 'Definir o orçamento de descoberta',
            texto:
              'Regra prática: reserve o equivalente a 10 a 20 CACs-alvo por canal. Se seu teto de CAC é R$ 300, reserve de R$ 3.000 a R$ 6.000 por canal testado.',
          },
          {
            titulo: 'Definir o critério de sucesso antes',
            texto:
              'Escreva o número: "consideraremos promissor se o CAC ficar abaixo de R$ 400 com pelo menos 15 conversões". Sem isso, você vai racionalizar qualquer resultado.',
          },
          {
            titulo: 'Rodar por tempo suficiente',
            texto:
              'Mínimo de 2 a 4 semanas por canal. Menos que isso mede algoritmo em aprendizado, não potencial do canal.',
          },
          {
            titulo: 'Medir até o fundo do funil',
            texto:
              'Não pare no lead. Acompanhe até cliente pagante e, se possível, até retenção em 30 dias. Canais mudam de posição no ranking quando você olha até o fim.',
          },
          {
            titulo: 'Decidir: dobrar, iterar ou desligar',
            texto:
              'Dobrar se bateu o critério; iterar uma vez se ficou perto; desligar sem drama se ficou longe. O erro caro é manter canal medíocre por apego.',
          },
        ],
      },
      { t: 'h2', texto: '4. Escalar sem quebrar a economia' },
      {
        t: 'ul',
        itens: [
          '**Aumente de 20% a 30% por semana**, não de uma vez. Saltos grandes reiniciam o aprendizado dos algoritmos e distorcem a leitura.',
          '**Acompanhe o CAC marginal**, não o médio: o que importa é quanto custou o último lote de clientes, não a média histórica.',
          '**Espere o CAC subir com a escala.** É normal — o público mais barato acaba primeiro. Defina de antemão até que CAC vale a pena continuar.',
          '**Diversifique antes de precisar.** Depender de um canal para mais de 70% da aquisição é risco estrutural, não eficiência.',
        ],
      },
      { t: 'h2', texto: '5. Painel de acompanhamento por canal' },
      {
        t: 'tabela',
        colunas: ['Métrica', 'Frequência', 'Sinal de alerta'],
        linhas: [
          ['Investimento', 'Semanal', 'Variação acima de 30% sem decisão consciente'],
          ['CAC do canal', 'Semanal', 'Subiu 2 semanas seguidas'],
          ['Taxa de ativação dos clientes do canal', 'Mensal', 'Abaixo da média geral'],
          ['Churn em 90 dias por canal', 'Mensal', 'Acima da média geral'],
          ['Payback', 'Mensal', 'Acima de 12 meses'],
          ['Participação do canal no total', 'Mensal', 'Acima de 70%'],
        ],
      },
    ],
  },

  {
    id: 'playbook-ativacao',
    tipo: 'playbook',
    tipoRotulo: 'Playbook',
    titulo: 'Playbook de Ativação e Onboarding',
    resumo:
      'Como encontrar o aha moment do seu produto e reconstruir o onboarding em volta dele.',
    tempo: 18,
    blocos: [
      { t: 'h2', texto: '1. Encontrar o aha moment' },
      {
        t: 'passos',
        itens: [
          {
            titulo: 'Separe os dois grupos',
            texto:
              'Grupo A: clientes retidos há 6 meses ou mais. Grupo B: quem saiu no primeiro mês. Precisa de pelo menos 50 pessoas em cada.',
          },
          {
            titulo: 'Liste os comportamentos da primeira semana',
            texto:
              'Todas as ações possíveis: convidou alguém, importou dados, criou X, integrou Y, usou N dias, atingiu N itens.',
          },
          {
            titulo: 'Calcule a diferença entre os grupos',
            texto:
              'Para cada comportamento: % do grupo A que fez × % do grupo B que fez. Procure o maior contraste — presente em quase todo A e raro em B.',
          },
          {
            titulo: 'Encontre o limiar',
            texto:
              'Se o comportamento tem quantidade (nº de itens, de convites, de dias), teste valores: 1, 3, 5, 7. Escolha o ponto em que a curva de retenção dá o salto.',
          },
          {
            titulo: 'Valide a causalidade',
            texto:
              'Correlação não basta. Leve deliberadamente um grupo até o comportamento e verifique se a retenção sobe. Se não subir, era só correlação.',
          },
        ],
      },
      {
        t: 'callout',
        variante: 'warn',
        titulo: 'Se nenhum comportamento separar os grupos',
        texto:
          'Isso é um achado importante: seu produto ainda não tem um momento de valor claro. O problema é de produto, não de onboarding — volte para a pesquisa com clientes.',
      },
      { t: 'h2', texto: '2. Reconstruir o onboarding' },
      {
        t: 'ol',
        itens: [
          '**Remova tudo que não leva ao aha moment.** Cada campo, cada tela e cada passo opcional custa conversão. Se não aproxima do momento de valor, sai.',
          '**Adie o que puder ser adiado.** Dados de perfil, preferências e configurações podem ser pedidos depois. Primeiro o valor, depois o cadastro completo.',
          '**Elimine a tela vazia.** Dados de exemplo, modelos prontos e importação automática matam a paralisia inicial melhor do que qualquer tutorial.',
          '**Um único próximo passo por tela.** Duas opções de igual peso dobram a chance de a pessoa não escolher nenhuma.',
          '**Mostre progresso.** Barra ou checklist de 3 a 5 itens aumenta a conclusão pelo efeito de tarefa incompleta.',
          '**Reengaje quem parou no meio.** E-mail ou notificação em 24h para quem começou e não terminou, retomando exatamente de onde parou.',
        ],
      },
      { t: 'h2', texto: '3. Testes de ativação com melhor histórico' },
      {
        t: 'tabela',
        colunas: ['Experimento', 'Esforço', 'Quando costuma funcionar'],
        linhas: [
          ['Reduzir campos do cadastro', 'Baixo', 'Formulário com mais de 5 campos'],
          ['Carregar dados de exemplo', 'Médio', 'Produto que abre em tela vazia'],
          ['Checklist de primeiros passos', 'Médio', 'Produto com várias funcionalidades'],
          ['Adiar o pedido de cartão', 'Baixo', 'Teste grátis com queda no cadastro'],
          ['Convite a colegas no onboarding', 'Médio', 'Produto colaborativo'],
          ['Onboarding assistido por humano', 'Alto', 'Ticket alto e implantação complexa'],
          ['E-mail de retomada em 24h', 'Baixo', 'Abandono alto no meio do fluxo'],
          ['Importar dados de ferramenta antiga', 'Alto', 'Produto que substitui outro'],
        ],
      },
      { t: 'h2', texto: '4. O que medir' },
      {
        t: 'checklist',
        itens: [
          'Taxa de ativação (% dos cadastros que atingem o aha moment)',
          'Tempo até o primeiro valor — use a mediana, não a média',
          'Conversão etapa a etapa do fluxo de onboarding',
          'Retenção em D7 e D30 de quem ativou x de quem não ativou',
          'Taxa de conclusão do checklist de primeiros passos',
        ],
      },
    ],
  },

  {
    id: 'playbook-retencao',
    tipo: 'playbook',
    tipoRotulo: 'Playbook',
    titulo: 'Playbook de Retenção',
    resumo:
      'Diagnóstico da curva, combate ao churn voluntário e involuntário e construção de hábito.',
    tempo: 20,
    blocos: [
      { t: 'h2', texto: '1. Ler a curva antes de agir' },
      {
        t: 'p',
        texto:
          'Monte a retenção por coorte de entrada e observe o formato. O tipo de problema define o tipo de solução — e tratar o problema errado é o desperdício mais comum.',
      },
      {
        t: 'tabela',
        colunas: ['Formato', 'Diagnóstico', 'Onde atacar'],
        linhas: [
          [
            'Queda brutal já no D1–D7',
            'Problema de ativação: a pessoa nunca chegou ao valor',
            'Onboarding e aha moment',
          ],
          [
            'Queda constante, sem estabilizar',
            'Problema de product-market fit',
            'Produto e segmentação — não gaste em aquisição',
          ],
          [
            'Estabiliza e cai de novo no mês 3–6',
            'Valor se esgota; falta profundidade ou novidade',
            'Expansão de casos de uso, novas funcionalidades',
          ],
          [
            'Estabiliza num patamar saudável',
            'Existe núcleo fiel',
            'Descubra quem é e vá buscar mais gente parecida',
          ],
          [
            'Queda concentrada num mês específico',
            'Provável falha de cobrança ou fim de contrato',
            'Régua de cobrança e ciclo de renovação',
          ],
        ],
      },
      { t: 'h2', texto: '2. Separar churn voluntário de involuntário' },
      {
        t: 'p',
        texto:
          'O churn involuntário — cartão expirado, limite insuficiente, falha na cobrança — costuma representar uma fatia relevante do cancelamento em negócios de assinatura e é o mais barato de recuperar. Muita empresa investe em produto para resolver o que era um problema de meio de pagamento.',
      },
      {
        t: 'checklist',
        itens: [
          'Régua de novas tentativas de cobrança em dias distintos (ex.: D+1, D+3, D+7)',
          'Aviso ao cliente antes do vencimento do cartão',
          'Página fácil de atualizar o meio de pagamento, sem exigir login completo',
          'Período de carência com acesso mantido antes de bloquear',
          'Oferta de troca de forma de pagamento (Pix, boleto) antes de cancelar',
        ],
      },
      { t: 'h2', texto: '3. Combater o churn voluntário' },
      {
        t: 'ol',
        itens: [
          '**Pergunte a quem cancela — e leia.** Um campo aberto no fluxo de cancelamento é a pesquisa mais barata e mais honesta que existe.',
          '**Identifique sinais antecedentes.** Queda de uso, redução de usuários ativos e chamados de suporte não resolvidos antecedem o cancelamento em semanas.',
          '**Crie alertas de risco.** Uma lista semanal de contas em risco vale mais do que qualquer campanha genérica de relacionamento.',
          '**Ofereça alternativa antes do cancelamento.** Pausar, migrar para plano menor ou congelar retém receita futura que o cancelamento zera.',
          '**Ataque a causa, não o sintoma.** Retenção comprada com desconto só adia o cancelamento e piora a margem.',
        ],
      },
      { t: 'h2', texto: '4. Construir hábito' },
      {
        t: 'ul',
        itens: [
          '**Gatilho:** o que lembra a pessoa de voltar? Notificação, e-mail, rotina de trabalho, evento externo.',
          '**Ação simples:** o caminho do gatilho até o valor precisa ser curto. Cada clique a mais derruba o retorno.',
          '**Recompensa variável:** conteúdo novo, resultado, reconhecimento. Previsibilidade total reduz o interesse.',
          '**Investimento acumulado:** dados, histórico, configurações e integrações que aumentam o custo de sair.',
        ],
      },
      {
        t: 'callout',
        variante: 'warn',
        titulo: 'Ética não é detalhe',
        texto:
          'Mecânicas de hábito podem escorregar para manipulação. Acompanhe sempre uma contra-métrica de satisfação: retenção obtida com culpa ou dificuldade de cancelar gera reputação negativa que custa mais caro do que o churn evitado.',
      },
    ],
  },

  {
    id: 'playbook-experimentacao',
    tipo: 'playbook',
    tipoRotulo: 'Playbook',
    titulo: 'Playbook de Experimentação',
    resumo:
      'Do backlog à decisão: como rodar um programa de testes que gera aprendizado acumulado.',
    tempo: 18,
    blocos: [
      { t: 'h2', texto: '1. O ciclo semanal' },
      {
        t: 'tabela',
        colunas: ['Dia', 'Atividade', 'Saída'],
        linhas: [
          ['Segunda', 'Revisar métricas e testes concluídos', 'Decisão: escalar, iterar ou matar'],
          ['Segunda', 'Documentar aprendizados dos testes encerrados', 'Registro no repositório'],
          ['Terça a quinta', 'Implementar os testes priorizados', 'Testes no ar'],
          ['Terça a quinta', 'Alimentar o backlog com novas hipóteses', 'Hipóteses com evidência'],
          ['Sexta', 'Priorizar o lote da próxima semana', 'Backlog ordenado'],
        ],
      },
      { t: 'h2', texto: '2. Regras que protegem o programa' },
      {
        t: 'ol',
        itens: [
          '**Métrica principal e duração definidas antes de rodar.** Escrever depois é escrever para ganhar.',
          '**Uma mudança relevante por teste.** Se mudar cinco coisas e vencer, você não sabe o que funcionou — e não consegue repetir.',
          '**Duração mínima de dois ciclos semanais completos.** Comportamento varia por dia da semana; menos que isso mede ruído.',
          '**Nada de olhar e parar.** Espiar o resultado todo dia e encerrar no pico é a maior fonte de falsos vencedores.',
          '**Registrar também os perdedores.** Eles evitam retrabalho por anos e são metade do valor do programa.',
        ],
      },
      { t: 'h2', texto: '3. Modelo de documentação do experimento' },
      {
        t: 'checklist',
        itens: [
          'Hipótese completa (evidência, mudança, efeito, critério)',
          'Métrica principal e contra-métricas',
          'Público e percentual de tráfego alocado',
          'Tamanho de amostra planejado e duração',
          'Datas de início e fim',
          'Resultado observado, com intervalo de confiança',
          'Decisão tomada: escalar, iterar ou matar',
          'Aprendizado em uma frase — o que sabemos agora que não sabíamos antes',
        ],
      },
      { t: 'h2', texto: '4. Quando NÃO fazer teste A/B' },
      {
        t: 'ul',
        itens: [
          '**Volume insuficiente.** Abaixo de ~1.000 conversões/mês no evento-alvo, prefira mudanças grandes e pesquisa qualitativa.',
          '**Mudança obviamente necessária.** Corrigir um erro claro ou um bug não precisa de teste — precisa de correção.',
          '**Efeito de longo prazo.** Mudanças de marca e posicionamento não cabem em uma janela de duas semanas.',
          '**Risco alto e assimétrico.** Se o pior caso é inaceitável (jurídico, segurança, confiança), não teste em produção com clientes reais.',
        ],
      },
    ],
  },

  /* ---------------------------------------------------------- CHECKLISTS */
  {
    id: 'checklist-landing-page',
    tipo: 'checklist',
    tipoRotulo: 'Checklist',
    titulo: 'Auditoria de landing page',
    resumo: '32 pontos de verificação antes de mandar tráfego para uma página.',
    tempo: 12,
    blocos: [
      { t: 'h2', texto: 'Proposta de valor' },
      {
        t: 'checklist',
        itens: [
          'O título diz o que é e para quem, sem jargão, em menos de 10 palavras',
          'Um estranho entende o que é o produto em 5 segundos',
          'O subtítulo explica como funciona ou qual é o resultado',
          'A promessa é específica e verificável, não genérica',
          'A página fala do problema do cliente antes de falar da empresa',
        ],
      },
      { t: 'h2', texto: 'Chamada para ação' },
      {
        t: 'checklist',
        itens: [
          'Existe uma ação principal, e ela é a mais visível da página',
          'O botão está visível sem rolar a página',
          'O texto do botão descreve o que acontece ("Ver planos", não "Enviar")',
          'A mesma ação se repete ao longo da página em pontos naturais de decisão',
          'Não há duas ações concorrentes com o mesmo peso visual',
        ],
      },
      { t: 'h2', texto: 'Prova e confiança' },
      {
        t: 'checklist',
        itens: [
          'Há depoimentos com nome, foto e contexto — não frases anônimas',
          'Há números concretos de resultado, quando existirem',
          'Logos de clientes ou parceiros, se relevantes ao público',
          'Garantia, política de cancelamento ou devolução visível',
          'Selos de segurança nas páginas que pedem pagamento',
          'Formas de contato reais e visíveis',
        ],
      },
      { t: 'h2', texto: 'Objeções' },
      {
        t: 'checklist',
        itens: [
          'As 5 objeções mais comuns do time de vendas estão respondidas na página',
          'O preço está visível ou há explicação clara de por que não está',
          'Existe seção de perguntas frequentes com as dúvidas reais',
          'Fica claro o que acontece depois do clique',
          'Fica claro o que NÃO está incluído — evitar surpresa reduz cancelamento',
        ],
      },
      { t: 'h2', texto: 'Técnica' },
      {
        t: 'checklist',
        itens: [
          'Carrega em menos de 3 segundos em conexão móvel',
          'Funciona bem no celular (a maior parte do tráfego vem de lá)',
          'Formulário pede apenas o essencial',
          'Não há erro de digitação nem link quebrado',
          'Rastreamento de conversão testado e funcionando',
          'Parâmetros de origem (UTM) preservados até a conversão',
        ],
      },
      { t: 'h2', texto: 'Coerência com o anúncio' },
      {
        t: 'checklist',
        itens: [
          'A promessa do anúncio aparece literalmente na página',
          'A imagem do anúncio e a da página conversam',
          'A oferta é exatamente a mesma nos dois lugares',
          'Se o anúncio segmenta um público, a página fala com ele',
          'Cada campanha grande tem sua própria página, e não a home genérica',
        ],
      },
    ],
  },

  {
    id: 'checklist-tracking-plan',
    tipo: 'checklist',
    tipoRotulo: 'Checklist',
    titulo: 'Plano de rastreamento (tracking plan)',
    resumo:
      'O que precisa estar medido antes de qualquer decisão baseada em dados.',
    tempo: 14,
    blocos: [
      { t: 'h2', texto: 'Eventos mínimos por etapa do funil' },
      {
        t: 'tabela',
        colunas: ['Etapa', 'Evento', 'Propriedades essenciais'],
        linhas: [
          ['Aquisição', 'pagina_visualizada', 'url, origem, campanha, dispositivo'],
          ['Aquisição', 'cadastro_iniciado', 'origem, campanha, plano de interesse'],
          ['Aquisição', 'cadastro_concluido', 'origem, campanha, tipo de conta'],
          ['Ativação', 'onboarding_iniciado', 'id do usuário, origem'],
          ['Ativação', 'onboarding_etapa_concluida', 'número e nome da etapa'],
          ['Ativação', 'ativacao_atingida', 'tempo desde o cadastro'],
          ['Retenção', 'sessao_iniciada', 'id, dispositivo, dias desde o cadastro'],
          ['Retenção', 'acao_central_realizada', 'tipo, quantidade'],
          ['Receita', 'checkout_iniciado', 'valor, plano, itens'],
          ['Receita', 'compra_concluida', 'valor, plano, cupom, margem'],
          ['Receita', 'assinatura_cancelada', 'motivo, tempo de vida, plano'],
          ['Indicação', 'convite_enviado', 'canal do convite, quantidade'],
          ['Indicação', 'convite_aceito', 'id de quem indicou'],
        ],
      },
      { t: 'h2', texto: 'Regras de qualidade' },
      {
        t: 'checklist',
        itens: [
          'Padrão de nomes definido e aplicado (ex.: objeto_acao, tudo minúsculo)',
          'Cada evento tem um dono responsável por mantê-lo',
          'Cada evento tem descrição escrita do que exatamente dispara',
          'O identificador do usuário é o mesmo em todas as ferramentas',
          'Origem e campanha são preservadas do primeiro toque até a compra',
          'Eventos de teste não vão para o ambiente de produção',
          'Amostra validada manualmente antes de confiar no dado',
          'Existe alerta quando um evento crítico para de chegar',
        ],
      },
      {
        t: 'callout',
        variante: 'danger',
        titulo: 'O erro que custa meses',
        texto:
          'Renomear ou alterar a semântica de um evento sem versionar quebra todo o histórico e invalida comparações. Trate o plano de rastreamento como contrato: mudanças passam por revisão.',
      },
    ],
  },

  {
    id: 'checklist-pre-lancamento',
    tipo: 'checklist',
    tipoRotulo: 'Checklist',
    titulo: 'Pré-lançamento de campanha',
    resumo: 'Verificação final antes de investir verba em qualquer campanha.',
    tempo: 8,
    blocos: [
      { t: 'h2', texto: 'Estratégia' },
      {
        t: 'checklist',
        itens: [
          'A hipótese da campanha está escrita, com critério de sucesso e prazo',
          'O teto de CAC aceitável está definido',
          'O orçamento de teste está delimitado e tem data de revisão',
          'O público está descrito com precisão, não como "todos"',
          'Sei o que faço se der certo e o que faço se der errado',
        ],
      },
      { t: 'h2', texto: 'Operacional' },
      {
        t: 'checklist',
        itens: [
          'Página de destino auditada pelo checklist de landing page',
          'Rastreamento de conversão testado com uma conversão real de ponta a ponta',
          'Parâmetros de origem (UTM) padronizados e documentados',
          'Estoque, capacidade de atendimento ou de entrega verificados',
          'Time de vendas ou suporte avisado do volume esperado',
          'Fluxo de e-mail ou mensagem pós-conversão pronto',
        ],
      },
      { t: 'h2', texto: 'Financeiro' },
      {
        t: 'checklist',
        itens: [
          'Margem de contribuição confirmada para o mix da campanha',
          'ROAS mínimo de equilíbrio calculado',
          'Custo de cupom ou frete grátis incluído na conta',
          'Limite diário de gasto configurado na plataforma',
        ],
      },
    ],
  },

  {
    id: 'checklist-diagnostico-rapido',
    tipo: 'checklist',
    tipoRotulo: 'Checklist',
    titulo: 'Diagnóstico rápido de growth em 15 minutos',
    resumo:
      'Versão expressa do diagnóstico, para uma primeira leitura de qualquer negócio.',
    tempo: 15,
    blocos: [
      {
        t: 'callout',
        variante: 'info',
        titulo: 'Versão completa',
        texto:
          'Para o diagnóstico com score, radar e plano de ação priorizado, use o [Diagnóstico de Growth](/diagnostico). Este checklist serve para uma leitura inicial rápida.',
      },
      { t: 'h2', texto: 'As 12 perguntas essenciais' },
      {
        t: 'ol',
        itens: [
          'Quantos clientes novos entraram no último mês?',
          'Quantos clientes saíram no último mês?',
          'Qual percentual dos clientes de 6 meses atrás ainda está com você?',
          'Qual é o seu custo de aquisição de cliente?',
          'Em quantos meses o cliente devolve esse custo?',
          'Qual é a sua margem de contribuição por venda?',
          'Que percentual dos cadastros chega a usar o produto de verdade?',
          'Qual é o maior vazamento do seu funil, em número absoluto de pessoas?',
          'De onde vieram os clientes do último mês, por canal?',
          'Quantos experimentos você concluiu nos últimos 3 meses?',
          'Onde está registrado o que você aprendeu com eles?',
          'Se você desligasse a mídia paga hoje, o que sobraria de crescimento?',
        ],
      },
      {
        t: 'callout',
        variante: 'warn',
        titulo: 'Como interpretar',
        texto:
          'Não conseguiu responder 4 ou mais perguntas com números? A prioridade não é campanha nem canal novo: é instrumentação. Sem medir, todo o resto é aposta.',
      },
    ],
  },

  /* ----------------------------------------------------------- TEMPLATES */
  {
    id: 'template-entrevista-cliente',
    tipo: 'template',
    tipoRotulo: 'Template',
    titulo: 'Roteiro de entrevista com cliente',
    resumo:
      'Perguntas que revelam comportamento real em vez de opinião — e as que você nunca deve fazer.',
    tempo: 12,
    blocos: [
      {
        t: 'callout',
        variante: 'brand',
        titulo: 'A regra de ouro',
        texto:
          'Pergunte sobre o **passado concreto**, nunca sobre o futuro hipotético. "Como você resolveu isso da última vez?" gera dado. "Você usaria um produto que...?" gera educação — as pessoas dizem sim para agradar.',
      },
      { t: 'h2', texto: 'Abertura (2 min)' },
      {
        t: 'ul',
        itens: [
          '"Obrigado pelo tempo. Não estou aqui para vender nada — quero entender como você trabalha hoje."',
          '"Não existe resposta certa. Quanto mais crítico você for, mais útil para mim."',
          '"Posso gravar para não perder nada?"',
        ],
      },
      { t: 'h2', texto: 'Contexto (5 min)' },
      {
        t: 'ul',
        itens: [
          'Me conta o que você faz no dia a dia.',
          'Como o [problema] aparece na sua rotina? Com que frequência?',
          'Quando foi a última vez que isso aconteceu? Me conta essa vez em detalhe.',
        ],
      },
      { t: 'h2', texto: 'Comportamento atual (10 min)' },
      {
        t: 'ul',
        itens: [
          'O que você fez para resolver? Passo a passo.',
          'Que ferramentas você usou? Por que essas?',
          'Quanto tempo isso levou? Quanto custou?',
          'O que foi mais irritante nesse processo?',
          'Você chegou a procurar alguma solução? O que encontrou? Por que não seguiu?',
        ],
      },
      { t: 'h2', texto: 'Intensidade do problema (5 min)' },
      {
        t: 'ul',
        itens: [
          'O que acontece se esse problema não for resolvido?',
          'Numa escala de 1 a 10, quanto isso te incomoda? Por que esse número e não um a menos?',
          'Você já gastou dinheiro tentando resolver? Quanto?',
          'Quem mais na empresa sofre com isso?',
        ],
      },
      { t: 'h2', texto: 'Fechamento (3 min)' },
      {
        t: 'ul',
        itens: [
          'Tem algo que eu deveria ter perguntado e não perguntei?',
          'Conhece mais alguém que vive esse problema e toparia conversar?',
        ],
      },
      { t: 'h2', texto: 'Perguntas proibidas' },
      {
        t: 'comparacao',
        bom: {
          titulo: 'Pergunte',
          itens: [
            'Como você resolveu isso da última vez?',
            'Quanto você já gastou tentando resolver?',
            'Me mostra como você faz hoje?',
            'O que te fez procurar uma alternativa?',
          ],
        },
        ruim: {
          titulo: 'Nunca pergunte',
          itens: [
            'Você usaria um produto que faz X?',
            'Quanto você pagaria por isso?',
            'O que você acha da nossa ideia?',
            'Você gostaria que existisse Y?',
          ],
        },
      },
      { t: 'h2', texto: 'Registro pós-entrevista' },
      {
        t: 'checklist',
        itens: [
          'Frases literais do entrevistado (as palavras dele viram sua comunicação)',
          'Ferramentas e soluções alternativas mencionadas',
          'Custo declarado do problema, em tempo ou dinheiro',
          'Nível de dor de 1 a 10, com justificativa',
          'Padrões que se repetem com outras entrevistas',
        ],
      },
    ],
  },

  {
    id: 'template-brief-experimento',
    tipo: 'template',
    tipoRotulo: 'Template',
    titulo: 'Brief de experimento',
    resumo:
      'Uma página para documentar um teste do começo ao fim, do desenho à decisão.',
    tempo: 6,
    blocos: [
      { t: 'h2', texto: 'Identificação' },
      {
        t: 'tabela',
        colunas: ['Campo', 'Preencher com'],
        linhas: [
          ['Nome do experimento', 'Descrição curta e específica'],
          ['Responsável', 'Uma pessoa, não um time'],
          ['Etapa do funil', 'Aquisição / Ativação / Retenção / Receita / Indicação'],
          ['Data de início e fim planejadas', 'Definidas ANTES de começar'],
        ],
      },
      { t: 'h2', texto: 'Hipótese' },
      {
        t: 'formula',
        nome: 'Estrutura obrigatória',
        corpo:
          'Porque observamos [EVIDÊNCIA], acreditamos que [MUDANÇA] para [PÚBLICO] vai [EFEITO] em [MÉTRICA]. Saberemos que funcionou se [MÉTRICA] for de [X] para [Y] em [PRAZO].',
      },
      { t: 'h2', texto: 'Desenho' },
      {
        t: 'checklist',
        itens: [
          'Métrica principal (uma só)',
          'Contra-métricas que não podem piorar',
          'Público e percentual de tráfego alocado a cada variação',
          'Tamanho de amostra necessário por variação',
          'Duração mínima em dias (pelo menos 2 semanas completas)',
          'Descrição exata do controle e da variação',
        ],
      },
      { t: 'h2', texto: 'Resultado' },
      {
        t: 'tabela',
        colunas: ['Campo', 'Preencher com'],
        linhas: [
          ['Amostra final por variação', 'Número real observado'],
          ['Métrica principal: controle x variação', 'Valores e diferença relativa'],
          ['Significância / intervalo de confiança', 'Resultado do teste estatístico'],
          ['Contra-métricas', 'Pioraram? Quanto?'],
          ['Decisão', 'Escalar / Iterar / Matar'],
          ['Aprendizado em uma frase', 'O que sabemos agora que não sabíamos antes'],
        ],
      },
      {
        t: 'callout',
        variante: 'ok',
        titulo: 'O campo mais importante',
        texto:
          'O "aprendizado em uma frase" é o que sobrevive ao tempo. Daqui a um ano ninguém vai reler o experimento inteiro — mas vai ler essa frase e evitar repetir o erro.',
      },
    ],
  },

  {
    id: 'template-growth-meeting',
    tipo: 'template',
    tipoRotulo: 'Template',
    titulo: 'Pauta da reunião semanal de growth',
    resumo: 'Roteiro de 45 minutos que mantém o ritmo sem virar reunião de status.',
    tempo: 8,
    blocos: [
      {
        t: 'callout',
        variante: 'info',
        titulo: 'Princípio',
        texto:
          'Esta reunião existe para **tomar decisões**, não para relatar atividade. Se ninguém decide nada, ela deveria ser um documento.',
      },
      { t: 'h2', texto: 'Roteiro de 45 minutos' },
      {
        t: 'passos',
        itens: [
          {
            titulo: 'Métricas (8 min)',
            texto:
              'North Star, métricas de cada etapa do funil e alertas. Só comentar o que saiu do padrão — não ler o painel inteiro em voz alta.',
          },
          {
            titulo: 'Testes concluídos (12 min)',
            texto:
              'Para cada teste encerrado: resultado, decisão (escalar, iterar, matar) e aprendizado em uma frase. Decisão tomada na reunião, não depois.',
          },
          {
            titulo: 'Testes em andamento (5 min)',
            texto:
              'Só o que está bloqueado ou fora do previsto. Testes rodando conforme o plano não precisam de tempo de reunião.',
          },
          {
            titulo: 'Priorização do próximo lote (15 min)',
            texto:
              'Revisar o topo do backlog, aplicar o método de priorização e escolher os testes da semana. Sair com responsável e data para cada um.',
          },
          {
            titulo: 'Um aprendizado do mercado (5 min)',
            texto:
              'Alguém traz algo de fora: um caso, um estudo, uma mudança de plataforma. Mantém o time olhando além do próprio painel.',
          },
        ],
      },
      { t: 'h2', texto: 'Regras' },
      {
        t: 'ul',
        itens: [
          'Painel atualizado **antes** da reunião — o tempo é para decidir, não para carregar dados.',
          'Toda decisão sai com responsável e data.',
          'Discussão que passar de 5 minutos vira reunião separada.',
          'Teste sem aprendizado documentado não pode ser marcado como concluído.',
          'A reunião acontece mesmo com poucos resultados. O ritmo é o ativo.',
        ],
      },
    ],
  },

  {
    id: 'template-one-pager-canal',
    tipo: 'template',
    tipoRotulo: 'Template',
    titulo: 'One-pager de canal',
    resumo:
      'Documento de uma página para decidir se um canal entra, continua ou sai.',
    tempo: 6,
    blocos: [
      { t: 'h2', texto: 'Estrutura' },
      {
        t: 'tabela',
        colunas: ['Seção', 'O que registrar'],
        linhas: [
          ['Canal', 'Nome e formato específico (não "redes sociais", mas "anúncios em vídeo no Instagram")'],
          ['Hipótese do canal', 'Por que acreditamos que funciona para o nosso público'],
          ['Público-alvo', 'Segmento específico e como será alcançado'],
          ['Orçamento de teste', 'Valor total e período'],
          ['Critério de sucesso', 'CAC máximo e volume mínimo de conversões'],
          ['Resultado', 'Investido, conversões, CAC, ativação e churn dos clientes vindos daqui'],
          ['Decisão', 'Escalar / Iterar / Desligar — com justificativa'],
          ['Aprendizado', 'O que descobrimos sobre o público ou a mensagem'],
        ],
      },
      {
        t: 'callout',
        variante: 'warn',
        titulo: 'A coluna que quase ninguém preenche',
        texto:
          'Ativação e churn dos clientes vindos de cada canal. É comum um canal com CAC baixo trazer clientes que nunca ativam e cancelam rápido — o que o torna o canal mais caro de todos.',
      },
    ],
  },

  /* ----------------------------------------------------------- PLANILHAS */
  {
    id: 'planilha-backlog-experimentos',
    tipo: 'planilha',
    tipoRotulo: 'Planilha',
    titulo: 'Backlog de experimentos',
    resumo:
      'Estrutura completa para gerenciar hipóteses, priorização, status e aprendizado.',
    tempo: 2,
    csv: {
      nome: 'backlog-de-experimentos',
      matriz: [
        [
          'ID',
          'Hipótese',
          'Etapa do funil',
          'Métrica principal',
          'Valor atual',
          'Meta',
          'Impacto (1-10)',
          'Confiança (1-10)',
          'Facilidade (1-10)',
          'Score ICE',
          'Status',
          'Responsável',
          'Início',
          'Fim',
          'Resultado',
          'Decisão',
          'Aprendizado',
        ],
        [
          'EXP-001',
          'Porque 62% abandonam no formulário de 9 campos, acreditamos que reduzi-lo a 3 campos vai aumentar a conversão visitante-lead',
          'Aquisição',
          'Conversão visitante-lead',
          '2,1%',
          '2,8%',
          '8',
          '7',
          '9',
          '8,0',
          'Backlog',
          '',
          '',
          '',
          '',
          '',
          '',
        ],
        [
          'EXP-002',
          'Porque 65% dos cadastros nunca criam o primeiro projeto, acreditamos que carregar um projeto de exemplo vai aumentar a ativação',
          'Ativação',
          'Taxa de ativação',
          '35%',
          '50%',
          '9',
          '6',
          '6',
          '7,0',
          'Backlog',
          '',
          '',
          '',
          '',
          '',
          '',
        ],
      ],
    },
    blocos: [
      { t: 'h2', texto: 'Como usar' },
      {
        t: 'ol',
        itens: [
          'Baixe o CSV e abra no Excel ou Google Sheets.',
          'Na coluna Score ICE, use a fórmula `=MÉDIA(G2:I2)` para calcular automaticamente.',
          'Ordene por Score ICE, do maior para o menor, para formar a fila.',
          'Status permitido: Backlog, Rodando, Vencedor, Perdedor, Inconclusivo.',
          'A coluna Aprendizado é obrigatória para marcar qualquer teste como concluído.',
        ],
      },
      {
        t: 'callout',
        variante: 'ok',
        titulo: 'Alternativa sem planilha',
        texto:
          'O [Criador de Hipóteses](/hipoteses) do Growth OS faz tudo isso no navegador, com cálculo automático de ICE, RICE e PXL — e exporta este mesmo CSV quando você quiser.',
      },
    ],
  },

  {
    id: 'planilha-painel-kpis',
    tipo: 'planilha',
    tipoRotulo: 'Planilha',
    titulo: 'Painel mensal de KPIs',
    resumo: 'Estrutura de acompanhamento mensal com meta, realizado e variação.',
    tempo: 2,
    csv: {
      nome: 'painel-de-kpis',
      matriz: [
        ['Categoria', 'KPI', 'Unidade', 'Meta', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        ['Aquisição', 'Visitantes únicos', 'nº', '', '', '', '', '', '', ''],
        ['Aquisição', 'Novos clientes', 'nº', '', '', '', '', '', '', ''],
        ['Aquisição', 'CAC', 'R$', '', '', '', '', '', '', ''],
        ['Ativação', 'Taxa de ativação', '%', '', '', '', '', '', '', ''],
        ['Ativação', 'Tempo até o primeiro valor', 'dias', '', '', '', '', '', '', ''],
        ['Retenção', 'Churn mensal', '%', '', '', '', '', '', '', ''],
        ['Retenção', 'Retenção D30', '%', '', '', '', '', '', '', ''],
        ['Retenção', 'NRR', '%', '', '', '', '', '', '', ''],
        ['Receita', 'MRR', 'R$', '', '', '', '', '', '', ''],
        ['Receita', 'Ticket médio', 'R$', '', '', '', '', '', '', ''],
        ['Financeiro', 'LTV', 'R$', '', '', '', '', '', '', ''],
        ['Financeiro', 'LTV:CAC', 'x', '', '', '', '', '', '', ''],
        ['Financeiro', 'Payback do CAC', 'meses', '', '', '', '', '', '', ''],
        ['Indicação', 'Taxa de indicação', '%', '', '', '', '', '', '', ''],
        ['Produto', 'Experimentos concluídos', 'nº', '', '', '', '', '', '', ''],
      ],
    },
    blocos: [
      {
        t: 'callout',
        variante: 'ok',
        titulo: 'Versão interativa',
        texto:
          'O [Painel de KPIs](/kpis) monta esta tabela com modelos prontos por tipo de negócio, calcula os indicadores derivados e sinaliza cada um contra a faixa de referência.',
      },
      { t: 'h2', texto: 'Regras de uso' },
      {
        t: 'ul',
        itens: [
          'Preencha sempre no mesmo dia do mês, com a mesma fonte de dados.',
          'Se um número mudar de metodologia, registre isso em uma linha de observação — senão a série histórica mente.',
          'Menos KPIs bem acompanhados valem mais do que uma planilha que ninguém preenche.',
        ],
      },
    ],
  },

  {
    id: 'planilha-coortes',
    tipo: 'planilha',
    tipoRotulo: 'Planilha',
    titulo: 'Modelo de análise de coortes',
    resumo:
      'Estrutura para acompanhar a retenção de cada safra de clientes mês a mês.',
    tempo: 3,
    csv: {
      nome: 'analise-de-coortes',
      matriz: [
        ['Coorte (mês de entrada)', 'Tamanho', 'M0', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6'],
        ['Janeiro', '', '100%', '', '', '', '', '', ''],
        ['Fevereiro', '', '100%', '', '', '', '', '', ''],
        ['Março', '', '100%', '', '', '', '', '', ''],
        ['Abril', '', '100%', '', '', '', '', '', ''],
        ['Maio', '', '100%', '', '', '', '', '', ''],
        ['Junho', '', '100%', '', '', '', '', '', ''],
      ],
    },
    blocos: [
      { t: 'h2', texto: 'Como ler' },
      {
        t: 'ul',
        itens: [
          '**Leia na horizontal** para ver a curva de uma safra ao longo do tempo.',
          '**Leia na vertical** para comparar safras no mesmo momento de vida — é assim que se vê se as mudanças no produto estão funcionando.',
          'Se M1 das coortes recentes for melhor que o das antigas, sua ativação melhorou.',
          'Se a curva de todas as safras vai a zero, o problema é de product-market fit, não de onboarding.',
        ],
      },
      {
        t: 'callout',
        variante: 'warn',
        titulo: 'O erro que anula a análise',
        texto:
          'Misturar coortes em uma média geral esconde melhora e piora ao mesmo tempo. Uma empresa pode ter retenção média estável enquanto as safras novas pioram — basta que as antigas, mais fiéis, pesem na conta.',
      },
    ],
  },

  {
    id: 'planilha-unit-economics',
    tipo: 'planilha',
    tipoRotulo: 'Planilha',
    titulo: 'Unit economics por pedido',
    resumo:
      'Todos os custos de um pedido, para descobrir a margem real e o ROAS de equilíbrio.',
    tempo: 3,
    csv: {
      nome: 'unit-economics',
      matriz: [
        ['Item', 'Valor (R$)', 'Observação'],
        ['Ticket médio', '', 'Receita bruta por pedido'],
        ['(-) Custo do produto (CMV)', '', 'Custo da mercadoria ou do serviço'],
        ['(-) Frete', '', 'Custo real, líquido do que o cliente paga'],
        ['(-) Taxa de pagamento', '', 'Gateway, antecipação, parcelamento'],
        ['(-) Embalagem', '', 'Caixa, proteção, brinde'],
        ['(-) Impostos sobre a venda', '', 'Conforme o regime tributário'],
        ['(=) Margem de contribuição', '', 'Fórmula: ticket menos todos os custos acima'],
        ['(-) CAC por pedido', '', 'Investimento em mídia dividido pelos pedidos'],
        ['(=) Lucro por pedido', '', 'O que realmente sobra'],
        ['Margem de contribuição %', '', '=Margem de contribuição / Ticket médio'],
        ['ROAS de equilíbrio', '', '=1 / Margem de contribuição %'],
      ],
    },
    blocos: [
      {
        t: 'callout',
        variante: 'danger',
        titulo: 'O erro mais caro do e-commerce',
        texto:
          'Calcular ROAS sobre receita bruta ignorando frete, taxa de pagamento e embalagem. Com 25% de margem de contribuição, um ROAS de 3 dá prejuízo — o equilíbrio está em 4.',
      },
      {
        t: 'callout',
        variante: 'ok',
        titulo: 'Versão com cálculo automático',
        texto:
          'A [calculadora de unit economics](/kpis/calculadoras) faz essa conta na hora e mostra o ROAS de equilíbrio do seu caso.',
      },
    ],
  },
]

export const MATERIAIS_POR_ID = Object.fromEntries(MATERIAIS.map((m) => [m.id, m]))

export function materiaisDoTipo(tipo) {
  return MATERIAIS.filter((m) => m.tipo === tipo)
}
