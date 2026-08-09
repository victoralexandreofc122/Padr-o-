/* ==========================================================================
   Modelo: Loja de material de construcao

   Revenda, e nao producao: o "custo direto" e o preco de compra da mercadoria.
   O que a maioria esquece de somar aparece aqui — separacao, entrega e o
   rateio da estrutura. Sem isso, um piso vendido com 20% de markup fecha o mes
   no prejuizo.
   ========================================================================== */

export default {
  nome: 'Loja de construção',
  segmento: 'construcao',
  descricao: 'Revenda com separação, entrega e rateio da estrutura por unidade vendida.',
  config: {
    kwh: 0.95,
    horasProdutivasMes: 220,
    unidadesMes: 3500, // itens vendidos por mes, base do rateio por unidade
    metodoRateio: 'unidade',
    margemPadraoPct: 25,
    taxasPadrao: [
      { nome: 'Simples Nacional', pct: 8 },
      { nome: 'Cartão', pct: 3.5 },
    ],
  },

  insumos: [
    { id: 'in-cimento', nome: 'Cimento CP-II 50 kg', categoria: 'materia-prima', fornecedor: 'Distribuidora', compra: { quantidade: 1, unidade: 'un', preco: 32.9 } },
    { id: 'in-areia', nome: 'Areia média (m³)', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'un', preco: 115 }, perdaPct: 5 },
    { id: 'in-piso', nome: 'Piso porcelanato 60x60', categoria: 'materia-prima', compra: { quantidade: 100, unidade: 'm2', preco: 4290 }, perdaPct: 4 },
    { id: 'in-vergalhao', nome: 'Vergalhão 10 mm (barra 12 m)', categoria: 'materia-prima', compra: { quantidade: 12, unidade: 'm', preco: 62 } },
    { id: 'in-tinta', nome: 'Tinta acrílica 18 L', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'un', preco: 289 } },
    { id: 'in-argamassa', nome: 'Argamassa AC-II 20 kg', categoria: 'materia-prima', compra: { quantidade: 1, unidade: 'un', preco: 24.5 } },
    { id: 'in-saco-obra', nome: 'Saco reforçado', categoria: 'embalagem', compra: { quantidade: 100, unidade: 'un', preco: 34 } },
    { id: 'in-filme', nome: 'Filme stretch (palete)', categoria: 'embalagem', compra: { quantidade: 300, unidade: 'm', preco: 48 } },
  ],

  pessoas: [
    { id: 'pe-estoquista', nome: 'Estoquista', funcao: 'Separação', modo: 'mensal', salarioMensal: 1800, encargosPct: 80, horasMes: 220 },
    { id: 'pe-motorista', nome: 'Motorista de entrega', funcao: 'Entrega', modo: 'mensal', salarioMensal: 2400, encargosPct: 80, horasMes: 220 },
    { id: 'pe-vendedor', nome: 'Vendedor', funcao: 'Balcão', modo: 'mensal', salarioMensal: 2000, encargosPct: 80, horasMes: 220 },
  ],

  maquinas: [
    { id: 'mq-empilhadeira', nome: 'Empilhadeira', potenciaKw: 0, manutencaoHora: 12 },
    { id: 'mq-caminhao', nome: 'Caminhão de entrega', potenciaKw: 0, manutencaoHora: 48 },
    { id: 'mq-serra', nome: 'Serra policorte', potenciaKw: 2.2, manutencaoHora: 1.2 },
  ],

  custosFixos: [
    { id: 'cf-aluguel', nome: 'Aluguel do galpão e loja', categoria: 'estrutura', valorMensal: 7200 },
    { id: 'cf-energia', nome: 'Energia', categoria: 'estrutura', valorMensal: 900 },
    { id: 'cf-sistema', nome: 'ERP e internet', categoria: 'administrativo', valorMensal: 620 },
    { id: 'cf-contador', nome: 'Contador', categoria: 'administrativo', valorMensal: 750 },
    { id: 'cf-seguro', nome: 'Seguro e alvarás', categoria: 'administrativo', valorMensal: 380 },
  ],

  produtos: [
    {
      id: 'pr-cimento',
      nome: 'Cimento 50 kg (saco)',
      tipo: 'produto',
      categoria: 'Revenda',
      rendimento: { quantidade: 1, unidade: 'un', descricao: 'saco vendido' },
      tempo: { ativoMin: 3, esperaMin: 0 },
      itens: [
        { id: 'it-ci-1', tipo: 'insumo', refId: 'in-cimento', quantidade: 1, unidade: 'un', por: 'lote' },
        { id: 'it-ci-2', tipo: 'maodeobra', refId: 'pe-estoquista', minutos: 3 },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 22, arredondar: '0,90' },
    },

    {
      id: 'pr-piso-m2',
      nome: 'Piso porcelanato (m² vendido)',
      tipo: 'produto',
      categoria: 'Revenda',
      rendimento: { quantidade: 1, unidade: 'm2', descricao: 'metro quadrado' },
      tempo: { ativoMin: 4, esperaMin: 0 },
      itens: [
        { id: 'it-pi-1', tipo: 'insumo', refId: 'in-piso', quantidade: 1, unidade: 'm2', por: 'lote' },
        { id: 'it-pi-2', tipo: 'embalagem', refId: 'in-filme', quantidade: 0.5, unidade: 'm', por: 'unidade' },
        { id: 'it-pi-3', tipo: 'maodeobra', refId: 'pe-estoquista', minutos: 4 },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 28, arredondar: '0,90' },
    },

    {
      id: 'pr-entrega',
      nome: 'Entrega em obra (até 3 km)',
      tipo: 'servico',
      categoria: 'Serviços',
      rendimento: { quantidade: 1, unidade: 'un', descricao: 'entrega' },
      tempo: { ativoMin: 45, esperaMin: 0 },
      itens: [
        { id: 'it-en-1', tipo: 'maodeobra', refId: 'pe-motorista', minutos: 45 },
        { id: 'it-en-2', tipo: 'maquina', refId: 'mq-caminhao', minutos: 45 },
        { id: 'it-en-3', tipo: 'maquina', refId: 'mq-empilhadeira', minutos: 10 },
      ],
      precificacao: { modo: 'margem', margemAlvoPct: 30, arredondar: '1,00' },
    },
  ],
}
