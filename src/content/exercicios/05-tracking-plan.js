export default {
  id: 'tracking-plan',
  etapa: 'pesquisa',
  etapaNome: 'Pesquisa',
  ordem: 2,
  titulo: 'Monte seu plano de rastreamento',
  tempo: 45,
  dificuldade: 'Intermediário',
  contexto:
    'Painel em que ninguém confia é problema de definição, não de ferramenta. Este exercício produz o documento que resolve isso — e que quase nenhuma empresa tem.',
  enunciado:
    'Defina os eventos críticos do seu funil com nome padronizado, gatilho exato, propriedades e responsável. Depois valide manualmente pelo menos um deles de ponta a ponta.',
  campos: [
    {
      id: 'padrao',
      rotulo: 'Padrão de nomes que você vai adotar',
      dica: 'Ex.: objeto_acao, minúsculo, sem acento, no passado — cadastro_concluido, pedido_pago.',
      linhas: 2,
    },
    {
      id: 'eventos',
      rotulo: 'Eventos críticos (um por linha): nome · quando dispara · propriedades',
      dica: 'Comece com 12 a 15. Um por etapa do funil no mínimo. Se não muda nenhuma decisão, não instrumente.',
      linhas: 8,
    },
    {
      id: 'origem',
      rotulo: 'Como a origem do cliente será preservada do primeiro toque até a venda?',
      dica: 'Onde os UTMs são capturados, onde ficam guardados e em que momento vão para o banco de dados.',
      linhas: 3,
    },
    {
      id: 'donos',
      rotulo: 'Quem é responsável por manter cada grupo de eventos?',
      dica: 'Evento sem dono apodrece em silêncio.',
      linhas: 2,
    },
    {
      id: 'validacao',
      rotulo: 'Resultado da validação manual: fiz uma conversão real e conferi o quê?',
      dica: 'Liste os eventos que dispararam, na ordem, e o que estava errado.',
      linhas: 4,
    },
  ],
  modeloResposta: [
    {
      t: 'p',
      texto:
        '**Padrão:** `objeto_acao`, minúsculo, sem acento, verbo no particípio. Ex.: `cadastro_concluido`, `checkout_iniciado`, `assinatura_cancelada`.',
    },
    {
      t: 'p',
      texto:
        '**Eventos:** `pagina_visualizada` (url, origem, campanha, dispositivo) · `cadastro_concluido` (origem, campanha, plano) · `onboarding_etapa_concluida` (numero_etapa, nome_etapa) · `ativacao_atingida` (dias_desde_cadastro) · `checkout_iniciado` (valor, plano) · `compra_concluida` (valor, plano, cupom) · `assinatura_cancelada` (motivo, tempo_vida).',
    },
    {
      t: 'p',
      texto:
        '**Origem:** UTMs capturados na primeira visita e gravados em localStorage; no cadastro, copiados para o campo `origem` do usuário no banco de dados. Assim a atribuição sobrevive a visitas posteriores e à expiração de cookies.',
    },
    {
      t: 'p',
      texto:
        '**Validação:** fiz uma compra real. `compra_concluida` disparou duas vezes (bug de duplo clique no botão) e `origem` chegou vazia porque o formulário não repassava o campo. Dois problemas que invalidavam todo o painel de CAC por canal.',
    },
  ],
  checklistQualidade: [
    'Cada evento tem descrição escrita de exatamente o que o dispara',
    'Todos seguem o mesmo padrão de nomenclatura',
    'Cada um tem uma pessoa responsável nomeada',
    'A origem do cliente é gravada no banco de dados, não só no analytics',
    'Validei manualmente pelo menos uma conversão completa',
  ],
  aulasRelacionadas: ['analytics-e-tracking-plan', 'analise-de-funil'],
}
