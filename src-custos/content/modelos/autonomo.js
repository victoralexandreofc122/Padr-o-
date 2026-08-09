/* ==========================================================================
   Modelo: Autonomo / especialista

   Aqui o produto e a hora. A armadilha classica: dividir os custos fixos pelas
   220 horas do mes, quando so uma parte delas e vendavel. As horas produtivas
   deste modelo ja vem em 120 — o resto do mes vai para proposta, cobranca,
   estudo e prospeccao, que ninguem paga separado.

   O equipamento entra como "manutencao por hora", que aqui e a depreciacao:
   um notebook de R$ 7.200 usado por 3 anos, 1.500 horas por ano, custa
   R$ 1,60 por hora trabalhada.
   ========================================================================== */

export default {
  nome: 'Autônomo / especialista',
  segmento: 'autonomo',
  descricao: 'Hora vendável, pacote fechado e visita técnica, com o custo real da sua hora.',
  config: {
    kwh: 0.95,
    horasProdutivasMes: 120, // horas faturáveis, não horas trabalhadas
    metodoRateio: 'hora',
    margemPadraoPct: 30,
    taxasPadrao: [
      { nome: 'Imposto (Simples/MEI)', pct: 6 },
      { nome: 'Taxa de recebimento', pct: 2.5 },
    ],
  },

  insumos: [
    { id: 'in-material', nome: 'Material de consumo por projeto', categoria: 'outro', compra: { quantidade: 1, unidade: 'un', preco: 45 } },
    { id: 'in-impressao', nome: 'Impressão e encadernação', categoria: 'outro', compra: { quantidade: 1, unidade: 'un', preco: 38 } },
    { id: 'in-combustivel', nome: 'Combustível', categoria: 'outro', compra: { quantidade: 1, unidade: 'L', preco: 6.19 } },
  ],

  pessoas: [
    { id: 'pe-titular', nome: 'Você (titular)', funcao: 'Execução', modo: 'mensal', salarioMensal: 7000, encargosPct: 15, horasMes: 120 },
    { id: 'pe-assistente', nome: 'Assistente (freelancer)', funcao: 'Apoio', modo: 'hora', valorHora: 35 },
  ],

  maquinas: [
    { id: 'mq-notebook', nome: 'Notebook (depreciação)', potenciaKw: 0.06, manutencaoHora: 1.6 },
    { id: 'mq-veiculo', nome: 'Veículo (rodagem)', potenciaKw: 0, manutencaoHora: 22 },
    { id: 'mq-ferramentas', nome: 'Ferramentas e instrumentos', potenciaKw: 0.3, manutencaoHora: 2.5 },
  ],

  custosFixos: [
    { id: 'cf-softwares', nome: 'Softwares e assinaturas', categoria: 'administrativo', valorMensal: 320 },
    { id: 'cf-internet', nome: 'Internet e celular', categoria: 'estrutura', valorMensal: 220 },
    { id: 'cf-escritorio', nome: 'Escritório / coworking', categoria: 'estrutura', valorMensal: 450 },
    { id: 'cf-contador', nome: 'Contador', categoria: 'administrativo', valorMensal: 180 },
    { id: 'cf-marketing', nome: 'Site, portfólio e anúncios', categoria: 'comercial', valorMensal: 300 },
    { id: 'cf-formacao', nome: 'Cursos e atualização', categoria: 'administrativo', valorMensal: 200 },
  ],

  produtos: [
    {
      id: 'pr-hora',
      nome: 'Hora de consultoria',
      tipo: 'servico',
      categoria: 'Serviços',
      rendimento: { quantidade: 1, unidade: 'un', descricao: 'hora vendida' },
      tempo: { ativoMin: 60, esperaMin: 0 },
      itens: [
        { id: 'it-ho-1', tipo: 'maodeobra', refId: 'pe-titular', minutos: 60 },
        { id: 'it-ho-2', tipo: 'maquina', refId: 'mq-notebook', minutos: 60 },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 30, arredondar: '1,00' },
    },

    {
      id: 'pr-projeto',
      nome: 'Projeto fechado (pacote)',
      tipo: 'servico',
      categoria: 'Serviços',
      rendimento: { quantidade: 1, unidade: 'un', descricao: 'projeto entregue' },
      // 22 horas suas + 6 do assistente, com 3 dias de espera do cliente
      tempo: { ativoMin: 1320, esperaMin: 4320 },
      itens: [
        { id: 'it-pj-1', tipo: 'maodeobra', refId: 'pe-titular', minutos: 1320 },
        { id: 'it-pj-2', tipo: 'maodeobra', refId: 'pe-assistente', minutos: 360 },
        { id: 'it-pj-3', tipo: 'maquina', refId: 'mq-notebook', minutos: 1320 },
        { id: 'it-pj-4', tipo: 'insumo', refId: 'in-impressao', quantidade: 1, unidade: 'un', por: 'lote' },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 35, arredondar: '1,00' },
    },

    {
      id: 'pr-visita',
      nome: 'Visita técnica (até 20 km)',
      tipo: 'servico',
      categoria: 'Serviços',
      rendimento: { quantidade: 1, unidade: 'un', descricao: 'visita' },
      tempo: { ativoMin: 150, esperaMin: 0 },
      itens: [
        { id: 'it-vi-1', tipo: 'maodeobra', refId: 'pe-titular', minutos: 150 },
        { id: 'it-vi-2', tipo: 'maquina', refId: 'mq-veiculo', minutos: 60 },
        { id: 'it-vi-3', tipo: 'maquina', refId: 'mq-ferramentas', minutos: 90 },
        { id: 'it-vi-4', tipo: 'insumo', refId: 'in-combustivel', quantidade: 4, unidade: 'L', por: 'lote' },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 30, arredondar: '1,00' },
    },
  ],
}
