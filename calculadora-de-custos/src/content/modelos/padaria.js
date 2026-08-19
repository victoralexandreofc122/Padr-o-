/* ==========================================================================
   Modelo: Padaria

   Traz a fornada de pao frances completa — 10 kg de farinha, 100 g de
   melhorador, 100 g de acucar, 180 g de sal e 20 g de fermento, com as 5 horas
   de fermentacao antes do forno, rendendo 300 paes — e uma massa doce usada
   como sub-receita do sonho, para mostrar receita dentro de receita.
   ========================================================================== */

export default {
  nome: 'Padaria',
  segmento: 'padaria',
  descricao: 'Fornada de pão francês, massa doce como sub-receita e sonho embalado.',
  config: {
    kwh: 0.95,
    horasProdutivasMes: 260,
    metodoRateio: 'hora',
    margemPadraoPct: 40,
    taxasPadrao: [
      { nome: 'Simples Nacional', pct: 6 },
      { nome: 'Cartão', pct: 2.5 },
    ],
  },

  insumos: [
    { id: 'in-farinha', nome: 'Farinha de trigo', categoria: 'materia-prima', fornecedor: 'Moinho', compra: { quantidade: 25, unidade: 'kg', preco: 105 }, perdaPct: 1 },
    { id: 'in-melhorador', nome: 'Melhorador de farinha', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'kg', preco: 28 } },
    { id: 'in-acucar', nome: 'Açúcar refinado', categoria: 'materia-prima', compra: { quantidade: 5, unidade: 'kg', preco: 24 } },
    { id: 'in-sal', nome: 'Sal refinado', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'kg', preco: 2.5 } },
    { id: 'in-fermento', nome: 'Fermento biológico fresco', categoria: 'materia-prima', compra: { quantidade: 500, unidade: 'g', preco: 9 } },
    { id: 'in-ovos', nome: 'Ovos', categoria: 'materia-prima', compra: { quantidade: 30, unidade: 'un', preco: 21 }, perdaPct: 3 },
    { id: 'in-manteiga', nome: 'Manteiga', categoria: 'materia-prima', compra: { quantidade: 500, unidade: 'g', preco: 22 } },
    { id: 'in-leite', nome: 'Leite integral', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'L', preco: 5.2 } },
    { id: 'in-doce-leite', nome: 'Doce de leite', categoria: 'materia-prima', compra: { quantidade: 5, unidade: 'kg', preco: 62 } },
    { id: 'in-saco-papel', nome: 'Saco de papel kraft', categoria: 'embalagem', compra: { quantidade: 500, unidade: 'un', preco: 45 } },
    { id: 'in-sacola', nome: 'Sacola plástica', categoria: 'embalagem', compra: { quantidade: 100, unidade: 'un', preco: 12 } },
  ],

  pessoas: [
    { id: 'pe-padeiro', nome: 'Padeiro', funcao: 'Produção', modo: 'mensal', salarioMensal: 2400, encargosPct: 80, horasMes: 220 },
    { id: 'pe-confeiteiro', nome: 'Confeiteiro', funcao: 'Produção', modo: 'mensal', salarioMensal: 2100, encargosPct: 80, horasMes: 220 },
    { id: 'pe-atendente', nome: 'Atendente', funcao: 'Balcão', modo: 'mensal', salarioMensal: 1600, encargosPct: 80, horasMes: 220 },
  ],

  maquinas: [
    { id: 'mq-forno', nome: 'Forno turbo', potenciaKw: 12, manutencaoHora: 1.5 },
    { id: 'mq-masseira', nome: 'Masseira espiral', potenciaKw: 3, manutencaoHora: 0.4 },
    { id: 'mq-modeladora', nome: 'Modeladora', potenciaKw: 1.5, manutencaoHora: 0.3 },
    { id: 'mq-camara', nome: 'Câmara de fermentação', potenciaKw: 1.2, manutencaoHora: 0.2 },
  ],

  custosFixos: [
    { id: 'cf-aluguel', nome: 'Aluguel', categoria: 'estrutura', valorMensal: 3500 },
    { id: 'cf-energia', nome: 'Energia (parte fixa e iluminação)', categoria: 'estrutura', valorMensal: 380 },
    { id: 'cf-agua', nome: 'Água', categoria: 'estrutura', valorMensal: 180 },
    { id: 'cf-contador', nome: 'Contador', categoria: 'administrativo', valorMensal: 450 },
    { id: 'cf-internet', nome: 'Internet e sistema de PDV', categoria: 'administrativo', valorMensal: 210 },
  ],

  produtos: [
    {
      id: 'pr-pao-frances',
      nome: 'Pão francês (fornada)',
      tipo: 'produto',
      categoria: 'Salgados',
      rendimento: { quantidade: 300, unidade: 'un', descricao: 'pães de 50 g' },
      tempo: { ativoMin: 90, esperaMin: 300 },
      itens: [
        { id: 'it-pf-1', tipo: 'insumo', refId: 'in-farinha', quantidade: 10, unidade: 'kg', por: 'lote' },
        { id: 'it-pf-2', tipo: 'insumo', refId: 'in-melhorador', quantidade: 100, unidade: 'g', por: 'lote' },
        { id: 'it-pf-3', tipo: 'insumo', refId: 'in-acucar', quantidade: 100, unidade: 'g', por: 'lote' },
        { id: 'it-pf-4', tipo: 'insumo', refId: 'in-sal', quantidade: 180, unidade: 'g', por: 'lote' },
        { id: 'it-pf-5', tipo: 'insumo', refId: 'in-fermento', quantidade: 20, unidade: 'g', por: 'lote' },
        { id: 'it-pf-6', tipo: 'maodeobra', refId: 'pe-padeiro', minutos: 90 },
        { id: 'it-pf-7', tipo: 'maquina', refId: 'mq-masseira', minutos: 20 },
        { id: 'it-pf-8', tipo: 'maquina', refId: 'mq-camara', minutos: 300 },
        { id: 'it-pf-9', tipo: 'maquina', refId: 'mq-forno', minutos: 45 },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 40, arredondar: '0,05' },
    },

    {
      id: 'pr-massa-doce',
      nome: 'Massa doce base',
      tipo: 'produto',
      categoria: 'Sub-receitas',
      rendimento: { quantidade: 6, unidade: 'kg', descricao: 'massa pronta para sovar' },
      tempo: { ativoMin: 25, esperaMin: 90 },
      itens: [
        { id: 'it-md-1', tipo: 'insumo', refId: 'in-farinha', quantidade: 3, unidade: 'kg', por: 'lote' },
        { id: 'it-md-2', tipo: 'insumo', refId: 'in-acucar', quantidade: 600, unidade: 'g', por: 'lote' },
        { id: 'it-md-3', tipo: 'insumo', refId: 'in-fermento', quantidade: 60, unidade: 'g', por: 'lote' },
        { id: 'it-md-4', tipo: 'insumo', refId: 'in-ovos', quantidade: 6, unidade: 'un', por: 'lote' },
        { id: 'it-md-5', tipo: 'insumo', refId: 'in-manteiga', quantidade: 300, unidade: 'g', por: 'lote' },
        { id: 'it-md-6', tipo: 'insumo', refId: 'in-leite', quantidade: 500, unidade: 'ml', por: 'lote' },
        { id: 'it-md-7', tipo: 'maodeobra', refId: 'pe-confeiteiro', minutos: 25 },
        { id: 'it-md-8', tipo: 'maquina', refId: 'mq-masseira', minutos: 15 },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 40, arredondar: 'nenhum' },
    },

    {
      id: 'pr-sonho',
      nome: 'Sonho de doce de leite',
      tipo: 'produto',
      categoria: 'Doces',
      rendimento: { quantidade: 100, unidade: 'un', descricao: 'sonhos de 60 g' },
      tempo: { ativoMin: 50, esperaMin: 60 },
      itens: [
        { id: 'it-so-1', tipo: 'receita', refId: 'pr-massa-doce', quantidade: 6, unidade: 'kg' },
        { id: 'it-so-2', tipo: 'insumo', refId: 'in-doce-leite', quantidade: 2, unidade: 'kg', por: 'lote' },
        { id: 'it-so-3', tipo: 'insumo', refId: 'in-acucar', quantidade: 400, unidade: 'g', por: 'lote' },
        { id: 'it-so-4', tipo: 'embalagem', refId: 'in-saco-papel', quantidade: 1, unidade: 'un', por: 'unidade' },
        { id: 'it-so-5', tipo: 'maodeobra', refId: 'pe-confeiteiro', minutos: 50 },
        { id: 'it-so-6', tipo: 'maquina', refId: 'mq-forno', minutos: 25 },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 45, arredondar: '0,50' },
    },
  ],
}
