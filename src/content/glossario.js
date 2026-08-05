/* ==========================================================================
   Growth OS — Glossário
   ========================================================================== */

export const CATEGORIAS_GLOSSARIO = [
  'Métricas',
  'Funil',
  'Aquisição',
  'Retenção',
  'Experimentação',
  'Produto',
  'Financeiro',
  'Processo',
]

const T = (termo, sigla, categoria, definicao, sinonimos = []) => ({
  id: termo
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, ''),
  termo,
  sigla,
  categoria,
  definicao,
  sinonimos,
})

export const GLOSSARIO = [
  // --- Funil e etapas ---
  T('AARRR', null, 'Funil', 'Modelo de funil em cinco etapas — Aquisição, Ativação, Retenção, Receita e Indicação — proposto por Dave McClure. Também chamado de "métricas pirata".', ['Métricas pirata']),
  T('Aquisição', null, 'Funil', 'Etapa em que a pessoa descobre seu negócio e chega até você pela primeira vez.'),
  T('Ativação', null, 'Funil', 'Etapa em que o usuário tem a primeira experiência de valor real com o produto. É a ponte entre o cadastro e a retenção.'),
  T('Retenção', null, 'Funil', 'Capacidade de fazer o cliente voltar e continuar usando ou comprando ao longo do tempo.'),
  T('Indicação', null, 'Funil', 'Etapa em que clientes satisfeitos trazem novos clientes, por convite ou boca a boca.', ['Referral']),
  T('Aha moment', null, 'Produto', 'O instante em que o usuário compreende, na prática, o valor do produto. Costuma ser identificável por um comportamento específico nos primeiros dias de uso.', ['Momento de valor']),
  T('Flywheel', null, 'Funil', 'Modelo circular em que o resultado de uma etapa alimenta a próxima volta, tornando cada ciclo mais barato que o anterior.', ['Volante']),
  T('Growth loop', null, 'Funil', 'Ciclo em que a saída de um processo vira a entrada dele mesmo — por exemplo, usuários que geram conteúdo que atrai novos usuários.', ['Loop de crescimento']),
  T('Gargalo', null, 'Funil', 'Etapa do funil com a maior perda de pessoas, e que por isso limita o resultado de todas as outras.', ['Bottleneck']),

  // --- Métricas ---
  T('North Star Metric', 'NSM', 'Métricas', 'A única métrica que melhor representa o valor entregue ao cliente e que orienta as decisões de toda a empresa.', ['Métrica-guia', 'Métrica do norte']),
  T('Métrica de vaidade', null, 'Métricas', 'Número que sobe sempre e não informa decisão alguma — como total acumulado de cadastros, seguidores ou impressões.'),
  T('Contra-métrica', null, 'Métricas', 'Indicador que não pode piorar enquanto a métrica principal melhora. Serve como freio contra otimizações destrutivas.', ['Guardrail']),
  T('Árvore de métricas', null, 'Métricas', 'Decomposição da métrica-guia em fatores multiplicativos, descendo até chegar em alavancas que um time consegue mover.', ['Metric tree']),
  T('Métrica antecedente', null, 'Métricas', 'Indicador que se move antes do resultado final, permitindo agir a tempo. Ex.: ativação antecede receita.', ['Leading indicator']),
  T('Métrica consequente', null, 'Métricas', 'Indicador que só se move depois do fato, como receita e churn confirmado.', ['Lagging indicator']),
  T('DAU', 'DAU', 'Métricas', 'Usuários ativos diários (Daily Active Users).'),
  T('MAU', 'MAU', 'Métricas', 'Usuários ativos mensais (Monthly Active Users).'),
  T('Aderência', null, 'Métricas', 'Razão DAU/MAU: quantos dias por mês, em média, o usuário ativo usa o produto.', ['Stickiness']),
  T('Coorte', null, 'Métricas', 'Grupo de usuários que compartilham o mesmo evento de origem no tempo — por exemplo, todos que se cadastraram em março.', ['Cohort', 'Safra']),
  T('Análise de coorte', null, 'Métricas', 'Acompanhamento do comportamento de cada safra ao longo do tempo, para separar melhora real de efeito de mistura.'),

  // --- Aquisição ---
  T('CAC', 'CAC', 'Aquisição', 'Custo de Aquisição de Cliente: quanto se gasta em marketing e vendas para conquistar um cliente pagante.'),
  T('CAC blended', null, 'Aquisição', 'CAC calculado com todo o investimento dividido por todos os clientes, incluindo os orgânicos. Mascara o custo real dos canais pagos.'),
  T('CPL', 'CPL', 'Aquisição', 'Custo por Lead: investimento dividido pelo número de contatos gerados.'),
  T('CPA', 'CPA', 'Aquisição', 'Custo por Aquisição de uma ação específica — cadastro, instalação, agendamento.'),
  T('CPM', 'CPM', 'Aquisição', 'Custo por mil impressões de um anúncio.'),
  T('CPC', 'CPC', 'Aquisição', 'Custo por clique em um anúncio.'),
  T('CTR', 'CTR', 'Aquisição', 'Taxa de cliques: percentual de quem viu o anúncio e clicou.'),
  T('ROAS', 'ROAS', 'Aquisição', 'Retorno sobre o investimento em anúncios: receita gerada dividida pelo valor investido em mídia.'),
  T('Bullseye', null, 'Aquisição', 'Framework de escolha de canais do livro Traction: listar todos os canais, testar poucos em paralelo e concentrar no que funciona.'),
  T('SEO', 'SEO', 'Aquisição', 'Otimização para mecanismos de busca: conjunto de práticas para aparecer nos resultados orgânicos.'),
  T('SEO programático', null, 'Aquisição', 'Geração automatizada de muitas páginas otimizadas a partir de dados estruturados, capturando busca de cauda longa.'),
  T('Cauda longa', null, 'Aquisição', 'Conjunto de termos de busca de baixo volume individual, mas que somados superam os termos principais e têm intenção maior.', ['Long tail']),
  T('Inbound marketing', null, 'Aquisição', 'Estratégia de atrair clientes por conteúdo útil, em vez de interromper com publicidade.'),
  T('Outbound', null, 'Aquisição', 'Abordagem ativa de potenciais clientes, por e-mail, telefone ou redes sociais.', ['Prospecção ativa']),
  T('Lead magnet', null, 'Aquisição', 'Material ou ferramenta oferecida em troca do contato do visitante.', ['Isca digital']),
  T('ICP', 'ICP', 'Aquisição', 'Perfil de Cliente Ideal (Ideal Customer Profile): a descrição do tipo de empresa ou pessoa em que seu produto funciona melhor.'),
  T('Persona', null, 'Aquisição', 'Representação semifictícia de um tipo de cliente, com contexto, objetivos e objeções.'),
  T('MQL', 'MQL', 'Aquisição', 'Lead Qualificado por Marketing: contato que demonstrou interesse suficiente para ser trabalhado.'),
  T('SQL', 'SQL', 'Aquisição', 'Lead Qualificado por Vendas: contato validado pelo time comercial como oportunidade real.'),
  T('Atribuição', null, 'Aquisição', 'Método de creditar uma conversão aos canais que participaram da jornada.'),
  T('Primeiro clique / último clique', null, 'Aquisição', 'Modelos de atribuição que dão todo o crédito ao primeiro ou ao último ponto de contato antes da conversão.'),

  // --- Retenção e receita ---
  T('Churn', null, 'Retenção', 'Percentual de clientes ou de receita perdidos em um período.', ['Evasão', 'Cancelamento']),
  T('Churn involuntário', null, 'Retenção', 'Cancelamento causado por falha de pagamento, não por decisão do cliente. Costuma ser recuperável com régua de cobrança.'),
  T('NRR', 'NRR', 'Retenção', 'Retenção Líquida de Receita: quanto a receita da mesma base cresceu ou encolheu, considerando expansão, contração e churn.'),
  T('GRR', 'GRR', 'Retenção', 'Retenção Bruta de Receita: quanto da receita da base foi preservado, sem contar expansão. Nunca ultrapassa 100%.'),
  T('Expansão', null, 'Retenção', 'Receita adicional vinda de clientes que já existem — upgrade de plano, mais assentos, produtos adicionais.'),
  T('Contração', null, 'Retenção', 'Redução da receita de um cliente que permanece na base, por downgrade ou redução de volume.'),
  T('LTV', 'LTV', 'Financeiro', 'Valor do tempo de vida do cliente: lucro bruto gerado ao longo de todo o relacionamento.', ['CLV', 'Valor vitalício']),
  T('LTV:CAC', null, 'Financeiro', 'Razão entre o valor gerado por um cliente e o custo de adquiri-lo. A referência mais citada em SaaS é 3:1.'),
  T('Payback', null, 'Financeiro', 'Tempo necessário para o cliente devolver o custo de aquisição.'),
  T('MRR', 'MRR', 'Financeiro', 'Receita Recorrente Mensal: soma das assinaturas ativas normalizadas por mês.'),
  T('ARR', 'ARR', 'Financeiro', 'Receita Recorrente Anual, geralmente calculada como MRR × 12.'),
  T('ARPU', 'ARPU', 'Financeiro', 'Receita média por usuário ativo no período.'),
  T('Ticket médio', 'AOV', 'Financeiro', 'Valor médio por pedido ou contrato.', ['AOV']),
  T('Margem de contribuição', null, 'Financeiro', 'O que sobra da receita depois dos custos variáveis, para cobrir custos fixos e gerar lucro.'),
  T('Unit economics', null, 'Financeiro', 'Análise de receita e custo por unidade — um cliente, um pedido — para saber se o modelo se sustenta ao escalar.'),
  T('Burn multiple', null, 'Financeiro', 'Quanto de caixa a empresa queima para gerar cada real de receita recorrente nova.'),
  T('Quick ratio', null, 'Financeiro', 'Razão entre receita ganha (novo + expansão) e receita perdida (contração + churn).'),
  T('GMV', 'GMV', 'Financeiro', 'Volume bruto transacionado em uma plataforma, antes de deduções.'),
  T('Take rate', null, 'Financeiro', 'Percentual do valor transacionado que fica com a plataforma.'),
  T('Break-even', null, 'Financeiro', 'Ponto de equilíbrio: volume necessário para a receita cobrir exatamente todos os custos.'),

  // --- Experimentação ---
  T('Hipótese', null, 'Experimentação', 'Afirmação testável que liga uma evidência a uma mudança, a um efeito esperado e a um critério de sucesso mensurável.'),
  T('Teste A/B', null, 'Experimentação', 'Experimento que divide o público entre duas versões para medir qual gera melhor resultado.', ['Split test']),
  T('Teste multivariado', null, 'Experimentação', 'Experimento que testa combinações de vários elementos simultaneamente. Exige muito mais volume que um A/B.', ['MVT']),
  T('Grupo de controle', null, 'Experimentação', 'Parcela do público que continua vendo a versão original, servindo de base de comparação.'),
  T('Significância estatística', null, 'Experimentação', 'Probabilidade de que a diferença observada não seja fruto do acaso. Convencionalmente adota-se 95% de confiança.'),
  T('Valor-p', 'p', 'Experimentação', 'Probabilidade de observar um resultado igual ou mais extremo se não houvesse diferença real. Quanto menor, mais forte a evidência.'),
  T('Poder estatístico', null, 'Experimentação', 'Chance de o teste detectar um efeito que realmente existe. Convencionalmente busca-se 80%.'),
  T('Tamanho de amostra', null, 'Experimentação', 'Número de participantes necessário por variação para detectar um efeito mínimo com a confiança desejada.'),
  T('Efeito mínimo detectável', 'MDE', 'Experimentação', 'A menor diferença que o teste consegue identificar com o volume disponível.'),
  T('Parada antecipada', null, 'Experimentação', 'Encerrar um teste ao ver um resultado favorável, antes de atingir a amostra planejada. É a principal fonte de falsos vencedores.', ['Peeking']),
  T('Efeito de novidade', null, 'Experimentação', 'Ganho temporário causado apenas pela mudança em si, que desaparece quando o usuário se acostuma.'),
  T('ICE', 'ICE', 'Experimentação', 'Método de priorização pela média de Impacto, Confiança e Facilidade.'),
  T('RICE', 'RICE', 'Experimentação', 'Método de priorização: (Alcance × Impacto × Confiança) ÷ Esforço.'),
  T('PXL', 'PXL', 'Experimentação', 'Método de priorização da ConversionXL baseado em perguntas binárias verificáveis, reduzindo subjetividade.'),
  T('Backlog de experimentos', null, 'Experimentação', 'Lista priorizada de hipóteses a testar, com status e aprendizado registrado.'),
  T('CRO', 'CRO', 'Experimentação', 'Otimização da Taxa de Conversão: prática de aumentar a proporção de visitantes que realizam a ação desejada.'),
  T('Heatmap', null, 'Experimentação', 'Mapa de calor que mostra onde os usuários clicam, movem o mouse ou param de rolar a página.'),

  // --- Produto ---
  T('Product-market fit', 'PMF', 'Produto', 'Situação em que existe um grupo de pessoas que precisa tanto do produto que ficaria muito frustrado sem ele.'),
  T('Teste de Sean Ellis', null, 'Produto', 'Pesquisa que mede PMF perguntando como o usuário se sentiria se não pudesse mais usar o produto; 40% ou mais de "muito decepcionado" é a referência.'),
  T('PLG', 'PLG', 'Produto', 'Product-Led Growth: modelo em que o próprio produto é o principal canal de aquisição, conversão e expansão.'),
  T('Freemium', null, 'Produto', 'Modelo com uma camada gratuita permanente e recursos pagos.'),
  T('Teste grátis', null, 'Produto', 'Acesso completo ao produto por tempo limitado.', ['Trial']),
  T('Onboarding', null, 'Produto', 'Processo de conduzir o usuário novo do cadastro até o primeiro valor.'),
  T('Time to value', 'TTV', 'Produto', 'Tempo entre o cadastro e o primeiro resultado real obtido pelo usuário.'),
  T('JTBD', 'JTBD', 'Produto', 'Jobs To Be Done: enxergar o produto como algo que o cliente "contrata" para realizar uma tarefa em seu contexto.'),
  T('Tracking plan', null, 'Produto', 'Documento que define todos os eventos a serem medidos, seus nomes, propriedades e responsáveis.', ['Plano de rastreamento']),
  T('Efeito de rede', null, 'Produto', 'Situação em que o produto fica mais valioso à medida que mais pessoas o usam.'),
  T('Cold start', null, 'Produto', 'Problema de partida em produtos de rede ou marketplace: sem usuários não há valor, e sem valor não há usuários.', ['Ovo e galinha']),
  T('Paywall', null, 'Produto', 'Barreira que limita o acesso a recursos ou conteúdo até o pagamento.'),
  T('Fator K', 'K', 'Produto', 'Coeficiente viral: número médio de novos usuários que cada usuário existente traz por ciclo.'),
  T('Ciclo viral', null, 'Produto', 'Tempo médio entre um usuário entrar e trazer o próximo.'),

  // --- Processo ---
  T('Growth team', null, 'Processo', 'Time multidisciplinar dedicado ao crescimento, com autonomia para mexer em produto, marketing e dados.'),
  T('Growth meeting', null, 'Processo', 'Reunião de ritmo fixo em que o time revisa métricas, decide sobre testes concluídos e prioriza os próximos.'),
  T('Growth model', null, 'Processo', 'Modelo em planilha que liga as alavancas do funil ao resultado financeiro, permitindo simular cenários.'),
  T('OKR', 'OKR', 'Processo', 'Objetivos e Resultados-Chave: método de definição de metas com um objetivo qualitativo e resultados mensuráveis.'),
  T('Documentação de aprendizado', null, 'Processo', 'Registro do que cada experimento ensinou, evitando que a empresa repita testes e perca conhecimento nas trocas de time.'),
  T('Ciclo de experimentação', null, 'Processo', 'Sequência observar → hipotetizar → priorizar → testar → analisar → decidir e documentar.'),
  T('Velocidade de experimentação', null, 'Processo', 'Número de experimentos concluídos com aprendizado registrado por período.'),
  T('Sazonalidade', null, 'Processo', 'Variação previsível de demanda por período do ano, mês ou semana, que precisa ser considerada na leitura de qualquer teste.'),
]

export const GLOSSARIO_POR_ID = Object.fromEntries(GLOSSARIO.map((g) => [g.id, g]))
