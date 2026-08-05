export default {
  id: 'unit-economics',
  etapa: 'aquisicao',
  etapaNome: 'Aquisição',
  ordem: 2,
  titulo: 'Calcule seu CAC, LTV e payback de verdade',
  tempo: 40,
  dificuldade: 'Intermediário',
  contexto:
    'Este é o exercício que revela se o seu crescimento é sustentável ou se você está comprando receita com prejuízo. A maioria das empresas descobre aqui que o LTV que usava estava inflado.',
  enunciado:
    'Calcule CAC (incluindo tudo), LTV sobre margem bruta, a razão LTV/CAC, o payback e o seu teto de CAC. Compare com o que você acreditava antes de fazer a conta.',
  campos: [
    {
      id: 'cac',
      rotulo: 'CAC — mostre a conta completa',
      dica: 'Inclua mídia, salários de marketing e vendas, comissões, ferramentas, agências e cupons de aquisição. Calcule também o CAC só do pago.',
      linhas: 4,
    },
    {
      id: 'margem',
      rotulo: 'Margem bruta ou de contribuição — mostre o que entrou na conta',
      dica: 'E-commerce: ticket menos CMV, frete, taxa de pagamento, embalagem e impostos.',
      linhas: 3,
    },
    {
      id: 'ltv',
      rotulo: 'LTV calculado sobre margem (não sobre receita)',
      dica: 'Recorrente: receita mensal × margem × (1 ÷ churn mensal). Transacional: ticket × margem × compras/ano × anos.',
      linhas: 3,
    },
    {
      id: 'razao',
      rotulo: 'LTV/CAC, payback em meses e teto de CAC (LTV ÷ 3)',
      linhas: 3,
    },
    {
      id: 'diferenca',
      rotulo: 'Qual era o número que você usava antes? Quanto mudou?',
      dica: 'Se você usava LTV sobre receita, a diferença costuma ser de dezenas de por cento.',
      linhas: 3,
    },
    {
      id: 'acao',
      rotulo: 'O que essa conta muda nas suas decisões desta semana?',
      linhas: 3,
    },
  ],
  modeloResposta: [
    {
      t: 'p',
      texto:
        '**CAC:** R$ 30.000 de mídia + R$ 18.000 de salários + R$ 4.000 de ferramentas = R$ 52.000 ÷ 45 clientes = **R$ 1.155**. CAC só do pago: R$ 30.000 ÷ 28 clientes vindos de mídia = **R$ 1.071**.',
    },
    {
      t: 'p',
      texto:
        '**Margem bruta:** 72% (infraestrutura, suporte e taxas de pagamento descontados). **LTV:** R$ 320/mês × 0,72 × (1 ÷ 0,045) = **R$ 5.120**.',
    },
    {
      t: 'p',
      texto:
        '**LTV/CAC:** 5.120 ÷ 1.155 = **4,4x** (saudável). **Payback:** 1.155 ÷ (320 × 0,72) = **5,0 meses** (bom). **Teto de CAC:** R$ 1.707.',
    },
    {
      t: 'p',
      texto:
        '**O que muda:** eu usava LTV de R$ 7.111 (calculado sobre receita) e achava que podia pagar até R$ 2.370 por cliente. O teto real é R$ 1.707 — 28% menor. Duas campanhas que eu considerava aceitáveis estavam, na verdade, acima do limite.',
    },
  ],
  checklistQualidade: [
    'Meu CAC inclui salários, ferramentas e comissões, não apenas mídia',
    'Calculei o CAC pago separado do blended',
    'O LTV usa margem bruta, nunca receita',
    'Sei meu payback em meses e ele cabe na minha realidade de caixa',
    'Comparei com o número que eu usava antes e entendi a diferença',
  ],
  aulasRelacionadas: ['midia-paga-cac-payback', 'monetizacao-e-pricing'],
}
