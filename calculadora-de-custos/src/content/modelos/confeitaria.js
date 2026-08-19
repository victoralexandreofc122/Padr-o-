/* ==========================================================================
   Modelo: Confeitaria / doces sob encomenda

   Producao em lote com rendimento alto e mao de obra longa — o oposto da
   lanchonete. Aqui o que costuma comer a margem nao e o ingrediente, e a hora
   de quem decora.
   ========================================================================== */

export default {
  nome: 'Confeitaria',
  segmento: 'confeitaria',
  descricao: 'Brigadeiro gourmet em lote e bolo de pote, com recheio como sub-receita.',
  config: {
    kwh: 0.95,
    horasProdutivasMes: 160,
    metodoRateio: 'hora',
    margemPadraoPct: 50,
    taxasPadrao: [
      { nome: 'MEI/Simples', pct: 6 },
      { nome: 'Cartão', pct: 3.5 },
    ],
  },

  insumos: [
    { id: 'in-leite-cond', nome: 'Leite condensado', categoria: 'materia-prima', compra: { quantidade: 395, unidade: 'g', preco: 6.9 } },
    { id: 'in-creme-leite', nome: 'Creme de leite', categoria: 'materia-prima', compra: { quantidade: 200, unidade: 'g', preco: 4.2 } },
    { id: 'in-chocolate', nome: 'Chocolate meio amargo', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'kg', preco: 58 } },
    { id: 'in-manteiga', nome: 'Manteiga', categoria: 'materia-prima', compra: { quantidade: 500, unidade: 'g', preco: 22 } },
    { id: 'in-granulado', nome: 'Granulado belga', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'kg', preco: 46 } },
    { id: 'in-farinha', nome: 'Farinha de trigo', categoria: 'materia-prima', compra: { quantidade: 5, unidade: 'kg', preco: 24 } },
    { id: 'in-acucar', nome: 'Açúcar refinado', categoria: 'materia-prima', compra: { quantidade: 5, unidade: 'kg', preco: 24 } },
    { id: 'in-ovos', nome: 'Ovos', categoria: 'materia-prima', compra: { quantidade: 30, unidade: 'un', preco: 21 }, perdaPct: 3 },
    { id: 'in-forminha', nome: 'Forminha de papel', categoria: 'embalagem', compra: { quantidade: 100, unidade: 'un', preco: 7.5 } },
    { id: 'in-pote', nome: 'Pote de 250 ml com tampa', categoria: 'embalagem', compra: { quantidade: 100, unidade: 'un', preco: 79 } },
    { id: 'in-etiqueta', nome: 'Etiqueta adesiva', categoria: 'embalagem', compra: { quantidade: 500, unidade: 'un', preco: 45 } },
  ],

  pessoas: [
    { id: 'pe-confeiteira', nome: 'Confeiteira', funcao: 'Produção', modo: 'hora', valorHora: 28 },
    { id: 'pe-auxiliar', nome: 'Auxiliar', funcao: 'Apoio', modo: 'hora', valorHora: 15 },
  ],

  maquinas: [
    { id: 'mq-batedeira', nome: 'Batedeira planetária', potenciaKw: 1.2, manutencaoHora: 0.3 },
    { id: 'mq-forno', nome: 'Forno elétrico', potenciaKw: 3.5, manutencaoHora: 0.5 },
    { id: 'mq-fogao', nome: 'Fogão (boca)', potenciaKw: 0, manutencaoHora: 2.1 },
  ],

  custosFixos: [
    { id: 'cf-espaco', nome: 'Espaço de produção', categoria: 'estrutura', valorMensal: 900 },
    { id: 'cf-energia', nome: 'Energia (parte fixa)', categoria: 'estrutura', valorMensal: 180 },
    { id: 'cf-marketing', nome: 'Anúncios e divulgação', categoria: 'comercial', valorMensal: 250 },
    { id: 'cf-contador', nome: 'Contador', categoria: 'administrativo', valorMensal: 180 },
  ],

  produtos: [
    {
      id: 'pr-recheio-brigadeiro',
      nome: 'Massa de brigadeiro (sub-receita)',
      tipo: 'produto',
      categoria: 'Sub-receitas',
      rendimento: { quantidade: 1400, unidade: 'g', descricao: 'massa pronta' },
      tempo: { ativoMin: 25, esperaMin: 120 },
      itens: [
        { id: 'it-rb-1', tipo: 'insumo', refId: 'in-leite-cond', quantidade: 1185, unidade: 'g', por: 'lote' },
        { id: 'it-rb-2', tipo: 'insumo', refId: 'in-chocolate', quantidade: 250, unidade: 'g', por: 'lote' },
        { id: 'it-rb-3', tipo: 'insumo', refId: 'in-manteiga', quantidade: 45, unidade: 'g', por: 'lote' },
        { id: 'it-rb-4', tipo: 'maodeobra', refId: 'pe-confeiteira', minutos: 25 },
        { id: 'it-rb-5', tipo: 'maquina', refId: 'mq-fogao', minutos: 25 },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 50, arredondar: 'nenhum' },
    },

    {
      id: 'pr-brigadeiro',
      nome: 'Brigadeiro gourmet (cento)',
      tipo: 'produto',
      categoria: 'Doces',
      rendimento: { quantidade: 100, unidade: 'un', descricao: 'brigadeiros de 14 g' },
      tempo: { ativoMin: 60, esperaMin: 0 },
      itens: [
        { id: 'it-bg-1', tipo: 'receita', refId: 'pr-recheio-brigadeiro', quantidade: 1400, unidade: 'g' },
        { id: 'it-bg-2', tipo: 'insumo', refId: 'in-granulado', quantidade: 250, unidade: 'g', por: 'lote' },
        { id: 'it-bg-3', tipo: 'embalagem', refId: 'in-forminha', quantidade: 1, unidade: 'un', por: 'unidade' },
        { id: 'it-bg-4', tipo: 'maodeobra', refId: 'pe-confeiteira', minutos: 60 },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 55, arredondar: '0,10' },
    },

    {
      id: 'pr-bolo-pote',
      nome: 'Bolo de pote',
      tipo: 'produto',
      categoria: 'Doces',
      rendimento: { quantidade: 20, unidade: 'un', descricao: 'potes de 250 ml' },
      tempo: { ativoMin: 75, esperaMin: 40 },
      itens: [
        { id: 'it-bp-1', tipo: 'insumo', refId: 'in-farinha', quantidade: 900, unidade: 'g', por: 'lote' },
        { id: 'it-bp-2', tipo: 'insumo', refId: 'in-acucar', quantidade: 700, unidade: 'g', por: 'lote' },
        { id: 'it-bp-3', tipo: 'insumo', refId: 'in-ovos', quantidade: 8, unidade: 'un', por: 'lote' },
        { id: 'it-bp-4', tipo: 'receita', refId: 'pr-recheio-brigadeiro', quantidade: 700, unidade: 'g' },
        { id: 'it-bp-5', tipo: 'embalagem', refId: 'in-pote', quantidade: 1, unidade: 'un', por: 'unidade' },
        { id: 'it-bp-6', tipo: 'embalagem', refId: 'in-etiqueta', quantidade: 1, unidade: 'un', por: 'unidade' },
        { id: 'it-bp-7', tipo: 'maodeobra', refId: 'pe-confeiteira', minutos: 75 },
        { id: 'it-bp-8', tipo: 'maquina', refId: 'mq-batedeira', minutos: 20 },
        { id: 'it-bp-9', tipo: 'maquina', refId: 'mq-forno', minutos: 40 },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 50, arredondar: '0,50' },
    },
  ],
}
