/* ==========================================================================
   Modelo: Lanchonete / hamburgueria

   O caso onde a taxa de venda decide o negocio: o mesmo lanche que da lucro no
   balcao pode dar prejuizo no aplicativo de entrega. Por isso o X-Salada vem
   com a taxa do balcao e a Porcao de batata vem com a taxa do delivery.
   ========================================================================== */

export default {
  nome: 'Lanchonete',
  segmento: 'lanchonete',
  descricao: 'Lanches montados na chapa, com taxa de balcão e de aplicativo lado a lado.',
  config: {
    kwh: 0.95,
    horasProdutivasMes: 300,
    metodoRateio: 'hora',
    margemPadraoPct: 35,
    taxasPadrao: [
      { nome: 'Simples Nacional', pct: 6 },
      { nome: 'Cartão', pct: 3.5 },
    ],
  },

  insumos: [
    { id: 'in-pao', nome: 'Pão de hambúrguer', categoria: 'materia-prima', compra: { quantidade: 50, unidade: 'un', preco: 62 } },
    { id: 'in-carne', nome: 'Carne moída (patinho)', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'kg', preco: 38 }, perdaPct: 8 },
    { id: 'in-queijo', nome: 'Queijo mussarela fatiado', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'kg', preco: 42 } },
    { id: 'in-alface', nome: 'Alface', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'un', preco: 3.5 }, perdaPct: 25 },
    { id: 'in-tomate', nome: 'Tomate', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'kg', preco: 8.9 }, perdaPct: 15 },
    { id: 'in-molho', nome: 'Molho da casa', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'L', preco: 24 } },
    { id: 'in-batata', nome: 'Batata pré-frita congelada', categoria: 'materia-prima', compra: { quantidade: 2.5, unidade: 'kg', preco: 34 } },
    { id: 'in-oleo', nome: 'Óleo de fritura', categoria: 'materia-prima', compra: { quantidade: 900, unidade: 'ml', preco: 8.4 } },
    { id: 'in-embalagem-lanche', nome: 'Caixa de lanche', categoria: 'embalagem', compra: { quantidade: 100, unidade: 'un', preco: 58 } },
    { id: 'in-embalagem-batata', nome: 'Embalagem de porção', categoria: 'embalagem', compra: { quantidade: 100, unidade: 'un', preco: 39 } },
    { id: 'in-sacola-delivery', nome: 'Sacola de delivery', categoria: 'embalagem', compra: { quantidade: 100, unidade: 'un', preco: 26 } },
    { id: 'in-guardanapo', nome: 'Guardanapo', categoria: 'embalagem', compra: { quantidade: 1000, unidade: 'un', preco: 18 } },
  ],

  pessoas: [
    { id: 'pe-chapeiro', nome: 'Chapeiro', funcao: 'Cozinha', modo: 'mensal', salarioMensal: 2200, encargosPct: 80, horasMes: 220 },
    { id: 'pe-auxiliar', nome: 'Auxiliar de cozinha', funcao: 'Cozinha', modo: 'mensal', salarioMensal: 1600, encargosPct: 80, horasMes: 220 },
  ],

  maquinas: [
    { id: 'mq-chapa', nome: 'Chapa a gás', potenciaKw: 0, manutencaoHora: 4.2 },
    { id: 'mq-fritadeira', nome: 'Fritadeira elétrica', potenciaKw: 5, manutencaoHora: 0.8 },
    { id: 'mq-geladeira', nome: 'Geladeira comercial', potenciaKw: 0.6, manutencaoHora: 0.2 },
  ],

  custosFixos: [
    { id: 'cf-aluguel', nome: 'Aluguel', categoria: 'estrutura', valorMensal: 2800 },
    { id: 'cf-energia', nome: 'Energia (parte fixa)', categoria: 'estrutura', valorMensal: 320 },
    { id: 'cf-gas', nome: 'Gás', categoria: 'estrutura', valorMensal: 480 },
    { id: 'cf-sistema', nome: 'Sistema de pedidos e internet', categoria: 'administrativo', valorMensal: 260 },
    { id: 'cf-contador', nome: 'Contador', categoria: 'administrativo', valorMensal: 400 },
  ],

  produtos: [
    {
      id: 'pr-x-salada',
      nome: 'X-Salada (balcão)',
      tipo: 'produto',
      categoria: 'Lanches',
      rendimento: { quantidade: 1, unidade: 'un', descricao: 'lanche montado' },
      tempo: { ativoMin: 7, esperaMin: 0 },
      itens: [
        { id: 'it-xs-1', tipo: 'insumo', refId: 'in-pao', quantidade: 1, unidade: 'un', por: 'lote' },
        { id: 'it-xs-2', tipo: 'insumo', refId: 'in-carne', quantidade: 120, unidade: 'g', por: 'lote' },
        { id: 'it-xs-3', tipo: 'insumo', refId: 'in-queijo', quantidade: 40, unidade: 'g', por: 'lote' },
        { id: 'it-xs-4', tipo: 'insumo', refId: 'in-tomate', quantidade: 30, unidade: 'g', por: 'lote' },
        { id: 'it-xs-5', tipo: 'insumo', refId: 'in-molho', quantidade: 25, unidade: 'ml', por: 'lote' },
        { id: 'it-xs-6', tipo: 'embalagem', refId: 'in-embalagem-lanche', quantidade: 1, unidade: 'un', por: 'unidade' },
        { id: 'it-xs-7', tipo: 'embalagem', refId: 'in-guardanapo', quantidade: 2, unidade: 'un', por: 'unidade' },
        { id: 'it-xs-8', tipo: 'maodeobra', refId: 'pe-chapeiro', minutos: 7 },
        { id: 'it-xs-9', tipo: 'maquina', refId: 'mq-chapa', minutos: 6 },
      ],
      precificacao: {
        modo: 'margem',
        margemAlvoPct: 35,
        arredondar: '0,90',
        taxas: [
          { nome: 'Simples Nacional', pct: 6 },
          { nome: 'Cartão', pct: 3.5 },
        ],
      },
    },

    {
      id: 'pr-x-salada-app',
      nome: 'X-Salada (aplicativo)',
      tipo: 'produto',
      categoria: 'Lanches',
      rendimento: { quantidade: 1, unidade: 'un', descricao: 'lanche para entrega' },
      tempo: { ativoMin: 8, esperaMin: 0 },
      itens: [
        { id: 'it-xa-1', tipo: 'insumo', refId: 'in-pao', quantidade: 1, unidade: 'un', por: 'lote' },
        { id: 'it-xa-2', tipo: 'insumo', refId: 'in-carne', quantidade: 120, unidade: 'g', por: 'lote' },
        { id: 'it-xa-3', tipo: 'insumo', refId: 'in-queijo', quantidade: 40, unidade: 'g', por: 'lote' },
        { id: 'it-xa-4', tipo: 'insumo', refId: 'in-tomate', quantidade: 30, unidade: 'g', por: 'lote' },
        { id: 'it-xa-5', tipo: 'insumo', refId: 'in-molho', quantidade: 25, unidade: 'ml', por: 'lote' },
        { id: 'it-xa-6', tipo: 'embalagem', refId: 'in-embalagem-lanche', quantidade: 1, unidade: 'un', por: 'unidade' },
        { id: 'it-xa-7', tipo: 'embalagem', refId: 'in-sacola-delivery', quantidade: 1, unidade: 'un', por: 'unidade' },
        { id: 'it-xa-8', tipo: 'maodeobra', refId: 'pe-chapeiro', minutos: 8 },
        { id: 'it-xa-9', tipo: 'maquina', refId: 'mq-chapa', minutos: 6 },
      ],
      precificacao: {
        modo: 'margem',
        margemAlvoPct: 25,
        arredondar: '0,90',
        // A comissao do aplicativo entra como taxa sobre o preco: e ela que
        // explica por que o mesmo lanche precisa custar mais no delivery.
        taxas: [
          { nome: 'Simples Nacional', pct: 6 },
          { nome: 'Comissão do aplicativo', pct: 27 },
        ],
      },
    },

    {
      id: 'pr-batata',
      nome: 'Porção de batata frita 300 g',
      tipo: 'produto',
      categoria: 'Porções',
      rendimento: { quantidade: 1, unidade: 'un', descricao: 'porção' },
      tempo: { ativoMin: 5, esperaMin: 0 },
      itens: [
        { id: 'it-bt-1', tipo: 'insumo', refId: 'in-batata', quantidade: 300, unidade: 'g', por: 'lote' },
        { id: 'it-bt-2', tipo: 'insumo', refId: 'in-oleo', quantidade: 30, unidade: 'ml', por: 'lote' },
        { id: 'it-bt-3', tipo: 'embalagem', refId: 'in-embalagem-batata', quantidade: 1, unidade: 'un', por: 'unidade' },
        { id: 'it-bt-4', tipo: 'maodeobra', refId: 'pe-auxiliar', minutos: 5 },
        { id: 'it-bt-5', tipo: 'maquina', refId: 'mq-fritadeira', minutos: 5 },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 45, arredondar: '0,90' },
    },
  ],
}
