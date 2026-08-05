/* ==========================================================================
   Growth OS — Banco de ideias de experimento
   Sugeridas conforme a etapa do funil e o canal escolhidos no criador de
   hipóteses. Esforço: 1 = baixo (dias), 2 = médio (1-2 semanas), 3 = alto.
   ========================================================================== */

const e = (etapa, texto, esforco, canais = []) => ({ etapa, texto, esforco, canais })

export const IDEIAS_EXPERIMENTO = [
  /* ------------------------------------------------------------ AQUISIÇÃO */
  e('aquisicao', 'Reescrever o título da página principal usando as palavras literais que os clientes usam nas entrevistas', 1, ['organico', 'pago']),
  e('aquisicao', 'Criar uma landing page dedicada para cada campanha, em vez de mandar o tráfego para a home', 2, ['pago']),
  e('aquisicao', 'Testar três ângulos de proposta de valor diferentes no mesmo anúncio (dor, resultado, comparação)', 1, ['pago']),
  e('aquisicao', 'Reduzir o formulário de contato para os 3 campos essenciais', 1, ['pago', 'organico']),
  e('aquisicao', 'Criar uma ferramenta ou calculadora gratuita que dê um diagnóstico instantâneo', 3, ['organico', 'conteudo']),
  e('aquisicao', 'Publicar páginas específicas para cada combinação de intenção (produto × cidade, problema × setor)', 3, ['organico']),
  e('aquisicao', 'Adicionar prova social concreta acima da dobra (números, nomes, depoimentos com contexto)', 1, ['organico', 'pago']),
  e('aquisicao', 'Testar exibir o preço na página em vez de exigir contato para saber', 1, ['organico', 'pago']),
  e('aquisicao', 'Criar um estudo com dados originais do seu setor para atrair links e imprensa', 3, ['conteudo']),
  e('aquisicao', 'Testar remarketing segmentado por etapa abandonada, em vez de um único público', 2, ['pago']),
  e('aquisicao', 'Reativar a base de leads antigos com uma oferta ou conteúdo novo', 1, ['email']),
  e('aquisicao', 'Testar vídeo curto contra imagem estática no criativo principal', 1, ['pago']),
  e('aquisicao', 'Adicionar chat ou WhatsApp na página de preço para capturar objeção em tempo real', 2, ['organico']),
  e('aquisicao', 'Publicar comparativo honesto com o concorrente ("nós x eles"), incluindo quando não somos a melhor escolha', 2, ['organico', 'conteudo']),
  e('aquisicao', 'Testar oferta de entrada de menor compromisso (diagnóstico, amostra, projeto piloto)', 2, ['vendas', 'pago']),
  e('aquisicao', 'Criar parceria de indicação com uma empresa que atende o mesmo cliente sem competir', 2, ['parceria']),
  e('aquisicao', 'Testar horários e dias diferentes de veiculação da campanha', 1, ['pago']),
  e('aquisicao', 'Colocar o depoimento em vídeo de um cliente na página de destino', 2, ['organico', 'pago']),
  e('aquisicao', 'Testar copy de anúncio focada na objeção mais comum do time de vendas', 1, ['pago']),
  e('aquisicao', 'Otimizar as páginas que já recebem tráfego mas convertem abaixo da média', 2, ['organico']),
  e('aquisicao', 'Criar conteúdo para os termos que o time de vendas ouve como dúvida repetida', 2, ['conteudo']),
  e('aquisicao', 'Testar anúncio com depoimento real em vez de peça produzida', 1, ['pago']),
  e('aquisicao', 'Listar o produto em diretórios e marketplaces relevantes do seu nicho', 1, ['parceria']),
  e('aquisicao', 'Testar uma sequência de e-mails de nutrição para leads que não responderam', 2, ['email']),

  /* -------------------------------------------------------------- ATIVAÇÃO */
  e('ativacao', 'Carregar dados de exemplo ou um projeto de demonstração na primeira entrada', 2),
  e('ativacao', 'Substituir o tour de funcionalidades por um checklist de 3 a 5 primeiros passos', 2),
  e('ativacao', 'Adiar o pedido de dados de perfil para depois da primeira experiência de valor', 1),
  e('ativacao', 'Reduzir o onboarding para um único próximo passo por tela', 2),
  e('ativacao', 'Enviar e-mail de retomada em 24h para quem começou e não concluiu o onboarding', 1, ['email']),
  e('ativacao', 'Oferecer modelos prontos para os 5 casos de uso mais comuns', 2),
  e('ativacao', 'Testar remover a exigência de cartão no início do teste grátis', 1),
  e('ativacao', 'Adicionar o convite a colegas como passo do onboarding em produto colaborativo', 2),
  e('ativacao', 'Criar importação automática de dados da ferramenta que o cliente usava antes', 3),
  e('ativacao', 'Testar onboarding assistido por humano para contas acima de um valor de ticket', 2, ['vendas']),
  e('ativacao', 'Mostrar barra de progresso de configuração da conta', 1),
  e('ativacao', 'Testar vídeo de 60 segundos explicando o primeiro passo, no lugar do texto', 2),
  e('ativacao', 'Simplificar a primeira tela removendo todas as opções secundárias', 1),
  e('ativacao', 'Enviar mensagem no dia seguinte perguntando qual é o objetivo da pessoa com o produto', 1, ['email']),
  e('ativacao', 'Personalizar o onboarding conforme a resposta de "para que você vai usar?"', 3),
  e('ativacao', 'Testar autenticação social para reduzir o atrito do cadastro', 2),
  e('ativacao', 'Reordenar as etapas do onboarding para levar ao momento de valor antes da configuração', 2),

  /* -------------------------------------------------------------- RETENÇÃO */
  e('retencao', 'Implantar régua de novas tentativas de cobrança (D+1, D+3, D+7) para falhas de pagamento', 2),
  e('retencao', 'Avisar o cliente por e-mail antes do vencimento do cartão', 1, ['email']),
  e('retencao', 'Criar alerta de risco para contas com queda de uso acima de um limite', 2),
  e('retencao', 'Oferecer pausar a assinatura como alternativa ao cancelamento', 2),
  e('retencao', 'Adicionar campo aberto obrigatório no fluxo de cancelamento e ler as respostas toda semana', 1),
  e('retencao', 'Criar um resumo periódico que mostra ao cliente o valor que ele obteve no período', 2, ['email']),
  e('retencao', 'Testar notificação de retomada para quem ficou N dias sem usar', 1),
  e('retencao', 'Criar uma sequência de conteúdo educativo nos primeiros 30 dias do cliente', 2, ['email']),
  e('retencao', 'Oferecer plano menor em vez de cancelamento, para quem cita preço como motivo', 1),
  e('retencao', 'Criar mecânica de sequência ou progresso visível para produtos de uso frequente', 3),
  e('retencao', 'Contatar proativamente contas que abriram chamado e não voltaram a usar', 2),
  e('retencao', 'Testar programa de fidelidade ou clube de recompra em negócios transacionais', 3),
  e('retencao', 'Enviar lembrete de recompra baseado no ciclo médio de consumo do produto', 2, ['email']),
  e('retencao', 'Criar comunidade ou grupo exclusivo de clientes', 3, ['comunidade']),
  e('retencao', 'Revisar o primeiro mês do cliente com uma ligação de acompanhamento', 2, ['vendas']),

  /* --------------------------------------------------------------- RECEITA */
  e('receita', 'Testar uma faixa de preço nova em uma landing segmentada antes de mudar a tabela', 2),
  e('receita', 'Reestruturar os planos: quantos, com quais limites e qual é o plano âncora', 2),
  e('receita', 'Testar cobrança anual com desconto contra cobrança mensal', 1),
  e('receita', 'Adicionar um plano superior mais caro para ancorar a percepção de valor do plano do meio', 1),
  e('receita', 'Testar oferta de produto complementar no checkout', 2),
  e('receita', 'Aumentar o valor mínimo para frete grátis e medir o efeito no ticket e na conversão', 1),
  e('receita', 'Testar recuperação de carrinho abandonado com sequência de 3 mensagens', 2, ['email']),
  e('receita', 'Oferecer upgrade no momento em que o cliente atinge o limite do plano', 2),
  e('receita', 'Testar parcelamento ou meio de pagamento adicional (Pix, boleto)', 2),
  e('receita', 'Revisar a política de desconto e medir o efeito na margem', 1, ['vendas']),
  e('receita', 'Criar pacote combinado de produtos com desconto menor que a soma das partes', 2),
  e('receita', 'Testar preço por valor entregue em vez de por assento ou por unidade', 3),
  e('receita', 'Reduzir o atrito do checkout eliminando etapas e campos', 2),
  e('receita', 'Testar garantia estendida ou política de devolução mais generosa', 2),

  /* ------------------------------------------------------------- INDICAÇÃO */
  e('indicacao', 'Criar programa de indicação com prêmio para os dois lados', 3),
  e('indicacao', 'Mover o convite de indicação para logo após um momento de valor do cliente', 1),
  e('indicacao', 'Adicionar marca discreta e link nos artefatos que o cliente envia para fora', 2),
  e('indicacao', 'Testar diferentes prêmios: crédito, produto, acesso exclusivo, doação', 2),
  e('indicacao', 'Simplificar o compartilhamento para um clique, com mensagem pronta', 1),
  e('indicacao', 'Pedir indicação diretamente aos clientes que deram nota alta na pesquisa de satisfação', 1, ['email']),
  e('indicacao', 'Criar retrospectiva ou relatório pessoal compartilhável com os dados do cliente', 3),
  e('indicacao', 'Permitir que o convidado experimente o produto antes de criar conta', 3),
  e('indicacao', 'Criar programa de embaixadores para os 20 clientes mais engajados', 2, ['comunidade']),
  e('indicacao', 'Testar página de destino específica para quem chega por indicação', 1),
  e('indicacao', 'Tornar público (com consentimento) o conteúdo criado pelos usuários, para indexação', 3, ['organico']),
  e('indicacao', 'Criar programa de afiliados com comissão recorrente', 3, ['parceria']),
  e('indicacao', 'Pedir indicação na ligação de acompanhamento do primeiro mês', 1, ['vendas']),
  e('indicacao', 'Exibir quantas pessoas o cliente já indicou e o que ganhou com isso', 2),
  e('indicacao', 'Testar prêmio de status ou acesso exclusivo em vez de desconto', 2),
  e('indicacao', 'Facilitar o compartilhamento no canal que o público realmente usa', 1),

  /* ---------------------------------------------------- AQUISIÇÃO (extras) */
  e('aquisicao', 'Criar página específica para cada bairro ou cidade atendida', 2, ['organico']),
  e('aquisicao', 'Publicar estudo de caso detalhado de um cliente do mesmo setor do público-alvo', 2, ['conteudo']),
  e('aquisicao', 'Testar oferta de diagnóstico pago de baixo valor como porta de entrada', 2, ['vendas']),
  e('aquisicao', 'Responder publicamente as dúvidas mais comuns em comunidades do nicho', 1, ['comunidade']),
  e('aquisicao', 'Criar programa de indicação para parceiros que atendem o mesmo cliente', 2, ['parceria']),
  e('aquisicao', 'Testar primeira linha da abordagem de prospecção com contexto específico da empresa', 1, ['vendas']),
  e('aquisicao', 'Segmentar a lista de prospecção por sinal de contexto (contratou, expandiu, trocou de sistema)', 2, ['vendas']),

  /* ----------------------------------------------------- ATIVAÇÃO (extras) */
  e('ativacao', 'Perguntar o objetivo no primeiro acesso e adaptar o caminho conforme a resposta', 3),
  e('ativacao', 'Reduzir o número de permissões pedidas antes da primeira experiência de valor', 1),
  e('ativacao', 'Comemorar o primeiro sucesso com um marco visível dentro do produto', 1),

  /* ----------------------------------------------------- RETENÇÃO (extras) */
  e('retencao', 'Enviar resumo periódico mostrando o valor gerado no período', 2, ['email']),
  e('retencao', 'Criar lista semanal de contas em risco a partir de sinais de queda de uso', 2),
  e('retencao', 'Testar página simples de atualização de cartão sem exigir login completo', 2),

  /* ------------------------------------------------------ RECEITA (extras) */
  e('receita', 'Criar plano âncora acima do principal para reposicionar a percepção de preço', 2),
  e('receita', 'Oferecer upgrade no momento exato em que o cliente atinge o limite do plano', 2),
  e('receita', 'Testar cobrança por resultado em vez de por assento em um segmento piloto', 3, ['vendas']),
]

export const ETAPAS_EXPERIMENTO = [
  { id: 'aquisicao', nome: 'Aquisição' },
  { id: 'ativacao', nome: 'Ativação' },
  { id: 'retencao', nome: 'Retenção' },
  { id: 'receita', nome: 'Receita' },
  { id: 'indicacao', nome: 'Indicação' },
]

export const CANAIS_EXPERIMENTO = [
  { id: 'pago', nome: 'Mídia paga' },
  { id: 'organico', nome: 'Orgânico / SEO' },
  { id: 'conteudo', nome: 'Conteúdo' },
  { id: 'email', nome: 'E-mail / CRM' },
  { id: 'vendas', nome: 'Vendas' },
  { id: 'parceria', nome: 'Parcerias' },
  { id: 'comunidade', nome: 'Comunidade' },
]

export function ideiasPara({ etapa, canal } = {}) {
  return IDEIAS_EXPERIMENTO.filter((i) => {
    if (etapa && i.etapa !== etapa) return false
    if (canal && i.canais?.length && !i.canais.includes(canal)) return false
    return true
  })
}

export const ROTULO_ESFORCO = { 1: 'Esforço baixo', 2: 'Esforço médio', 3: 'Esforço alto' }
