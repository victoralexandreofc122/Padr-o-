export default {
  id: 'analytics-e-tracking-plan',
  etapa: 'pesquisa',
  titulo: 'Analytics: instrumentação e plano de rastreamento',
  resumo:
    'Como montar uma medição em que o time confia — e por que quase todo painel de empresa mente um pouco.',
  duracao: 15,
  tags: ['dados', 'analytics', 'tracking', 'instrumentação'],
  objetivos: [
    'Escrever um plano de rastreamento com nomes padronizados e responsáveis',
    'Saber quais eventos são realmente críticos e ignorar o resto',
    'Preservar a origem do cliente do primeiro toque até a venda',
    'Validar a instrumentação antes de tomar decisão com base nela',
  ],
  blocos: [
    {
      t: 'p',
      texto:
        'Existe um padrão previsível nas empresas: o painel existe, ninguém confia nele, e as decisões continuam sendo tomadas por opinião. A causa raiz quase nunca é a ferramenta — é a ausência de um plano escrito sobre o que medir e como.',
    },
    {
      t: 'callout',
      variante: 'danger',
      titulo: 'O teste de confiança',
      texto:
        'Pergunte a três pessoas do time quantos clientes novos entraram no mês passado. Se vierem três números diferentes, você não tem problema de ferramenta — tem problema de definição.',
    },
    { t: 'h2', texto: 'O plano de rastreamento' },
    {
      t: 'p',
      texto:
        'Um plano de rastreamento (*tracking plan*) é um documento simples que responde, para cada evento: o que dispara, como se chama, quais propriedades carrega e quem é o responsável. Não precisa ser sofisticado — precisa existir e ser respeitado.',
    },
    {
      t: 'tabela',
      colunas: ['Coluna', 'Exemplo', 'Por que importa'],
      linhas: [
        ['Nome do evento', '`cadastro_concluido`', 'Padrão único evita três nomes para a mesma coisa'],
        ['Quando dispara', 'Ao criar a conta com sucesso, após o e-mail confirmado', 'Sem essa definição, ninguém sabe o que o número significa'],
        ['Propriedades', 'origem, campanha, plano, tipo_conta', 'É o que permite segmentar depois'],
        ['Etapa do funil', 'Aquisição', 'Liga o evento à análise de funil'],
        ['Responsável', 'Nome de uma pessoa', 'Evento sem dono apodrece em silêncio'],
        ['Status', 'Ativo / descontinuado', 'Evita que alguém use um evento morto'],
      ],
    },
    { t: 'h3', texto: 'Padrão de nomes' },
    {
      t: 'p',
      texto:
        'Escolha um padrão e nunca desvie. O mais legível em português é `objeto_acao`, tudo minúsculo, sem acento, no passado: `pedido_concluido`, `projeto_criado`, `assinatura_cancelada`.',
    },
    {
      t: 'comparacao',
      bom: {
        titulo: 'Nomes consistentes',
        itens: [
          '`cadastro_concluido`',
          '`onboarding_etapa_concluida` (com propriedade `etapa`)',
          '`compra_concluida`',
          '`convite_enviado`',
        ],
      },
      ruim: {
        titulo: 'O caos que se instala sozinho',
        itens: [
          '`Signup`, `sign_up`, `Cadastro OK`, `novo_usuario` — todos para a mesma coisa',
          '`onboarding_1`, `onboarding_2`, `onboarding_3` — vira 40 eventos',
          '`clique_botao_azul` — quando o botão mudar de cor, o nome mente',
          'Evento sem nenhuma propriedade — impossível segmentar depois',
        ],
      },
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'Regra de ouro dos eventos',
      texto:
        'Nunca renomeie nem mude a semântica de um evento existente sem versionar. Isso quebra todo o histórico e invalida qualquer comparação com o passado. Se precisa mudar, crie `evento_v2` e mantenha o antigo até a série ter dados suficientes.',
    },
    { t: 'h2', texto: 'Os eventos que realmente importam' },
    {
      t: 'p',
      texto:
        'A tentação é medir tudo. O resultado é um painel com 200 eventos que ninguém olha e nenhum deles confiável. Comece com o mínimo que responde às perguntas do funil — normalmente entre 12 e 15 eventos.',
    },
    {
      t: 'ol',
      itens: [
        '**Aquisição:** visualização de página (com origem), início de cadastro, cadastro concluído.',
        '**Ativação:** onboarding iniciado, etapa concluída (com número da etapa), evento de ativação (o seu aha moment).',
        '**Retenção:** sessão iniciada, ação central realizada (a que define seu produto).',
        '**Receita:** checkout iniciado, compra concluída (com valor e plano), assinatura cancelada (com motivo).',
        '**Indicação:** convite enviado, convite aceito (com id de quem indicou).',
      ],
    },
    {
      t: 'callout',
      variante: 'ok',
      titulo: 'A pergunta que filtra',
      texto:
        'Antes de instrumentar qualquer evento, pergunte: **que decisão eu tomo diferente dependendo desse número?** Se não houver resposta, não instrumente. Evento sem decisão associada é dívida de manutenção.',
    },
    { t: 'h2', texto: 'Preservar a origem: o problema mais caro' },
    {
      t: 'p',
      texto:
        'A falha de instrumentação que mais custa dinheiro é perder a origem do cliente no caminho. Sem ela, você não sabe o CAC por canal — e sem CAC por canal, o investimento em mídia é chute com relatório.',
    },
    {
      t: 'passos',
      itens: [
        {
          titulo: 'Padronize os parâmetros de campanha',
          texto:
            'Defina um padrão de UTM e documente: `utm_source` (onde), `utm_medium` (tipo), `utm_campaign` (qual). Tudo minúsculo, sem espaço nem acento. Uma planilha compartilhada resolve.',
        },
        {
          titulo: 'Guarde na primeira visita',
          texto:
            'Capture os parâmetros já na primeira visita e armazene (cookie ou localStorage). Se você só ler no momento da compra, todo cliente que voltou depois aparecerá como "direto".',
        },
        {
          titulo: 'Grave no cadastro, não só no analytics',
          texto:
            'A origem precisa ir para o seu banco de dados junto com o usuário. Ferramenta de analytics apaga dado antigo e muda de política; seu banco, não.',
        },
        {
          titulo: 'Carregue até a retenção',
          texto:
            'Com a origem no cadastro, você consegue responder a pergunta que separa os times bons: qual canal traz clientes que **ficam**?',
        },
      ],
    },
    {
      t: 'exemplo',
      rotulo: 'O que aparece quando a origem é preservada',
      texto:
        'Um e-commerce descobriu que o canal com o menor CPA tinha a maior taxa de devolução e a menor recompra em 90 dias. Pelo painel de mídia, era o melhor canal. Pela conta completa, era o único que dava prejuízo. Essa análise só é possível quando a origem chega até o pós-venda.',
    },
    { t: 'h2', texto: 'Validar antes de confiar' },
    {
      t: 'p',
      texto:
        'Instrumentar não é o fim do trabalho — validar é. Um evento que dispara duas vezes, ou que dispara em ambiente de teste, corrompe a análise silenciosamente.',
    },
    {
      t: 'checklist',
      itens: [
        'Fiz uma conversão real de ponta a ponta e conferi cada evento disparado, na ordem',
        'Comparei o total de vendas do analytics com o do sistema financeiro (a diferença aceitável é pequena e conhecida)',
        'Confirmei que eventos de ambiente de teste não chegam à produção',
        'Verifiquei que o identificador do usuário é o mesmo em todas as ferramentas',
        'Testei em celular, não só no computador',
        'Criei um alerta para quando um evento crítico parar de chegar',
      ],
    },
    {
      t: 'callout',
      variante: 'warn',
      titulo: 'A discrepância que você precisa conhecer',
      texto:
        'Analytics de navegador sempre reporta menos que o backend, por bloqueadores de anúncio e restrições de rastreamento. Descubra o tamanho dessa diferença uma vez, documente e use o backend como fonte de verdade para receita.',
    },
    { t: 'h2', texto: 'Ferramenta importa menos do que parece' },
    {
      t: 'p',
      texto:
        'A discussão sobre qual ferramenta usar consome semanas e resolve pouco. Uma ferramenta gratuita bem instrumentada vale mais do que uma cara mal configurada. O que realmente decide:',
    },
    {
      t: 'ul',
      itens: [
        '**Você consegue ver coortes?** Se não, você não consegue analisar retenção — e essa é a análise mais importante.',
        '**Você consegue segmentar por origem?** Sem isso, não há CAC por canal.',
        '**Você consegue exportar os dados brutos?** Ferramenta que prende seus dados é risco de longo prazo.',
        '**Alguém do time sabe usar?** A melhor ferramenta é a que a sua equipe efetivamente abre.',
      ],
    },
  ],
  resumoFinal: [
    'Painel em que ninguém confia é problema de definição, não de ferramenta.',
    'Escreva o plano de rastreamento: nome, gatilho, propriedades, etapa e dono de cada evento.',
    'Comece com 12 a 15 eventos críticos; instrumente só o que muda alguma decisão.',
    'Preservar a origem do primeiro toque até a retenção é a instrumentação de maior retorno financeiro.',
    'Valide manualmente antes de confiar: uma conversão de ponta a ponta revela quase todos os erros.',
  ],
  aplicarHoje: [
    'Faça uma conversão real no seu produto e confira, evento por evento, o que foi registrado.',
    'Documente o padrão de UTM em uma planilha compartilhada e avise quem cria campanha.',
    'Verifique se a origem do cliente está gravada no seu banco de dados, não apenas no analytics.',
  ],
  relacionados: {
    casos: ['booking-experimentacao'],
    temas: ['saas-b2b'],
  },
}
