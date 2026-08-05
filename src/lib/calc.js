/* ==========================================================================
   Growth OS — Calculadoras de growth
   Todas as funcoes retornam null quando faltam dados, em vez de NaN/Infinity,
   para a UI mostrar "—" sem tratamento especial em cada tela.
   ========================================================================== */

const ok = (...vals) =>
  vals.every((v) => v !== null && v !== undefined && Number.isFinite(v))

/* --------------------------------------------------------------------------
   Aquisicao e unit economics
   -------------------------------------------------------------------------- */

/** CAC = (investimento em marketing + vendas) / novos clientes */
export function cac({ investimento, novosClientes }) {
  if (!ok(investimento, novosClientes) || novosClientes <= 0) return null
  return investimento / novosClientes
}

/** Ticket medio = receita / pedidos */
export function ticketMedio({ receita, pedidos }) {
  if (!ok(receita, pedidos) || pedidos <= 0) return null
  return receita / pedidos
}

/** Margem de contribuicao em % */
export function margemContribuicao({ receita, custoVariavel }) {
  if (!ok(receita, custoVariavel) || receita <= 0) return null
  return ((receita - custoVariavel) / receita) * 100
}

/**
 * LTV para receita recorrente:
 *   LTV = ticket mensal x margem bruta x tempo de vida
 *   tempo de vida (meses) = 1 / churn mensal
 */
export function ltvRecorrente({ receitaMensal, margemBrutaPct, churnMensalPct }) {
  if (!ok(receitaMensal, margemBrutaPct, churnMensalPct)) return null
  if (churnMensalPct <= 0) return null // sem churn o LTV e infinito: nao e util
  const tempoVida = 100 / churnMensalPct
  return receitaMensal * (margemBrutaPct / 100) * tempoVida
}

/**
 * LTV transacional (e-commerce / servico):
 *   LTV = ticket medio x margem x compras por ano x anos de vida
 */
export function ltvTransacional({
  ticket,
  margemBrutaPct,
  comprasPorAno,
  anosDeVida,
}) {
  if (!ok(ticket, margemBrutaPct, comprasPorAno, anosDeVida)) return null
  return ticket * (margemBrutaPct / 100) * comprasPorAno * anosDeVida
}

/** Tempo de vida do cliente em meses, a partir do churn mensal. */
export function tempoDeVidaMeses({ churnMensalPct }) {
  if (!ok(churnMensalPct) || churnMensalPct <= 0) return null
  return 100 / churnMensalPct
}

/** Razao LTV:CAC — referencia saudavel em SaaS costuma ser >= 3. */
export function ltvSobreCac({ ltv, cac: custo }) {
  if (!ok(ltv, custo) || custo <= 0) return null
  return ltv / custo
}

/** Payback do CAC em meses = CAC / (receita mensal x margem bruta) */
export function paybackMeses({ cac: custo, receitaMensal, margemBrutaPct }) {
  if (!ok(custo, receitaMensal, margemBrutaPct)) return null
  const lucroMensal = receitaMensal * (margemBrutaPct / 100)
  if (lucroMensal <= 0) return null
  return custo / lucroMensal
}

/** ROAS = receita da campanha / investimento */
export function roas({ receita, investimento }) {
  if (!ok(receita, investimento) || investimento <= 0) return null
  return receita / investimento
}

/** ROI % = (retorno - investimento) / investimento */
export function roi({ retorno, investimento }) {
  if (!ok(retorno, investimento) || investimento <= 0) return null
  return ((retorno - investimento) / investimento) * 100
}

/** CPA/CPL = investimento / conversoes */
export function cpa({ investimento, conversoes }) {
  if (!ok(investimento, conversoes) || conversoes <= 0) return null
  return investimento / conversoes
}

/** Taxa de conversao % */
export function conversao({ conversoes, total }) {
  if (!ok(conversoes, total) || total <= 0) return null
  return (conversoes / total) * 100
}

/** ROAS minimo para nao ter prejuizo, dada a margem de contribuicao. */
export function roasBreakEven({ margemContribuicaoPct }) {
  if (!ok(margemContribuicaoPct) || margemContribuicaoPct <= 0) return null
  return 100 / margemContribuicaoPct
}

/* --------------------------------------------------------------------------
   Retencao e receita recorrente
   -------------------------------------------------------------------------- */

/** Churn de clientes % no periodo */
export function churn({ perdidos, inicio }) {
  if (!ok(perdidos, inicio) || inicio <= 0) return null
  return (perdidos / inicio) * 100
}

/** Retencao % = 100 - churn */
export function retencao({ perdidos, inicio }) {
  const c = churn({ perdidos, inicio })
  return c === null ? null : 100 - c
}

/**
 * Net Revenue Retention % — a metrica que separa SaaS bom de SaaS medio.
 * NRR = (MRR inicial + expansao - contracao - churn) / MRR inicial
 */
export function nrr({ mrrInicial, expansao, contracao, churnMrr }) {
  if (!ok(mrrInicial, expansao, contracao, churnMrr) || mrrInicial <= 0) return null
  return ((mrrInicial + expansao - contracao - churnMrr) / mrrInicial) * 100
}

/** Gross Revenue Retention % — nunca passa de 100. */
export function grr({ mrrInicial, contracao, churnMrr }) {
  if (!ok(mrrInicial, contracao, churnMrr) || mrrInicial <= 0) return null
  return ((mrrInicial - contracao - churnMrr) / mrrInicial) * 100
}

/** MRR final a partir dos movimentos do periodo. */
export function movimentosMrr({ inicial, novo, expansao, reativacao, contracao, churnMrr }) {
  const v = [inicial, novo, expansao, reativacao, contracao, churnMrr].map((x) =>
    ok(x) ? x : 0
  )
  const [i, n, e, r, c, ch] = v
  const liquido = n + e + r - c - ch
  return { inicial: i, novoLiquido: liquido, final: i + liquido }
}

/** Converte churn mensal em churn anual composto. */
export function churnAnualizado({ churnMensalPct }) {
  if (!ok(churnMensalPct)) return null
  return (1 - Math.pow(1 - churnMensalPct / 100, 12)) * 100
}

/** Quick Ratio = (novo + expansao) / (contracao + churn). >= 4 e considerado forte. */
export function quickRatio({ novo, expansao, contracao, churnMrr }) {
  if (!ok(novo, expansao, contracao, churnMrr)) return null
  const perdas = contracao + churnMrr
  if (perdas <= 0) return null
  return (novo + expansao) / perdas
}

/* --------------------------------------------------------------------------
   Loops virais
   -------------------------------------------------------------------------- */

/**
 * Fator K = convites por usuario x taxa de conversao do convite.
 * K >= 1 significa crescimento viral autossustentado (raro na pratica).
 */
export function fatorK({ convitesPorUsuario, conversaoConvitePct }) {
  if (!ok(convitesPorUsuario, conversaoConvitePct)) return null
  return convitesPorUsuario * (conversaoConvitePct / 100)
}

/**
 * Projecao de usuarios apos N ciclos virais.
 * total = base x (1 - K^(n+1)) / (1 - K), para K != 1
 */
export function projecaoViral({ base, k, ciclos }) {
  if (!ok(base, k, ciclos) || ciclos < 0) return null
  if (k >= 1) {
    // Serie divergente: soma direta, mas limitada para nao estourar.
    let total = base
    let onda = base
    for (let i = 0; i < Math.min(ciclos, 30); i++) {
      onda *= k
      total += onda
    }
    return total
  }
  return base * ((1 - Math.pow(k, ciclos + 1)) / (1 - k))
}

/* --------------------------------------------------------------------------
   Testes A/B
   -------------------------------------------------------------------------- */

// Z para nivel de confianca bicaudal
const Z_CONF = { 80: 1.2816, 85: 1.4395, 90: 1.6449, 95: 1.96, 99: 2.5758 }
// Z para poder estatistico (unicaudal)
const Z_PODER = { 70: 0.5244, 80: 0.8416, 90: 1.2816, 95: 1.6449 }

/**
 * Tamanho de amostra POR VARIACAO para detectar um efeito relativo minimo.
 * Formula classica de comparacao de duas proporcoes.
 *
 * @param baselinePct   conversao atual, em %
 * @param efeitoRelPct  aumento relativo que se quer detectar, em % (ex.: 10 = +10%)
 * @param confianca     90 | 95 | 99
 * @param poder         80 | 90
 */
export function amostraAB({
  baselinePct,
  efeitoRelPct,
  confianca = 95,
  poder = 80,
}) {
  if (!ok(baselinePct, efeitoRelPct)) return null
  if (baselinePct <= 0 || baselinePct >= 100 || efeitoRelPct <= 0) return null

  const p1 = baselinePct / 100
  const p2 = p1 * (1 + efeitoRelPct / 100)
  if (p2 >= 1) return null

  const zA = Z_CONF[confianca] ?? Z_CONF[95]
  const zB = Z_PODER[poder] ?? Z_PODER[80]

  const pBarra = (p1 + p2) / 2
  const delta = Math.abs(p2 - p1)

  const termo1 = zA * Math.sqrt(2 * pBarra * (1 - pBarra))
  const termo2 = zB * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))
  const n = Math.pow(termo1 + termo2, 2) / Math.pow(delta, 2)

  return Math.ceil(n)
}

/**
 * Duracao do teste em dias, dado o trafego diario total dividido entre as variacoes.
 * Sempre arredonda para cima e sugere semanas inteiras (efeito de dia da semana).
 */
export function duracaoTeste({ amostraPorVariacao, trafegoDiario, variacoes = 2 }) {
  if (!ok(amostraPorVariacao, trafegoDiario, variacoes) || trafegoDiario <= 0)
    return null
  const porVariacaoPorDia = trafegoDiario / variacoes
  if (porVariacaoPorDia <= 0) return null
  const dias = Math.ceil(amostraPorVariacao / porVariacaoPorDia)
  return {
    dias,
    semanas: Math.ceil(dias / 7),
    diasArredondados: Math.ceil(dias / 7) * 7,
  }
}

/**
 * Significancia de um teste A/B ja rodado (z-test de duas proporcoes).
 * Retorna z, p-valor bicaudal, lift relativo e o veredito em linguagem clara.
 */
export function significanciaAB({
  visitantesA,
  conversoesA,
  visitantesB,
  conversoesB,
  confianca = 95,
}) {
  if (!ok(visitantesA, conversoesA, visitantesB, conversoesB)) return null
  if (visitantesA <= 0 || visitantesB <= 0) return null
  if (conversoesA > visitantesA || conversoesB > visitantesB) return null

  const p1 = conversoesA / visitantesA
  const p2 = conversoesB / visitantesB
  const pPool = (conversoesA + conversoesB) / (visitantesA + visitantesB)
  const se = Math.sqrt(pPool * (1 - pPool) * (1 / visitantesA + 1 / visitantesB))
  if (se === 0) return null

  const z = (p2 - p1) / se
  const p = 2 * (1 - normalCdf(Math.abs(z)))
  const alfa = 1 - confianca / 100
  const significativo = p < alfa
  const lift = p1 > 0 ? ((p2 - p1) / p1) * 100 : null

  // Intervalo de confianca da diferenca absoluta
  const zConf = Z_CONF[confianca] ?? Z_CONF[95]
  const seDif = Math.sqrt(
    (p1 * (1 - p1)) / visitantesA + (p2 * (1 - p2)) / visitantesB
  )
  const margem = zConf * seDif

  return {
    conversaoA: p1 * 100,
    conversaoB: p2 * 100,
    lift,
    z,
    pValor: p,
    confiancaObservada: (1 - p) * 100,
    significativo,
    vencedor: significativo ? (p2 > p1 ? 'B' : 'A') : null,
    icInferior: (p2 - p1 - margem) * 100,
    icSuperior: (p2 - p1 + margem) * 100,
  }
}

/** Funcao de distribuicao acumulada da normal padrao (aproximacao de Zelen & Severo). */
export function normalCdf(x) {
  const t = 1 / (1 + 0.2316419 * Math.abs(x))
  const d = 0.3989422804014327 * Math.exp((-x * x) / 2)
  const p =
    d *
    t *
    (0.319381530 +
      t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))))
  return x > 0 ? 1 - p : p
}

/* --------------------------------------------------------------------------
   Funil
   -------------------------------------------------------------------------- */

/**
 * Recebe [{nome, valor}] e devolve cada etapa com conversao da etapa anterior,
 * conversao acumulada e perda absoluta — o suficiente para achar o gargalo.
 */
export function analisarFunil(etapas) {
  const validas = (etapas || []).filter((e) => ok(e.valor) && e.valor >= 0)
  if (validas.length === 0) return []
  const topo = validas[0].valor

  return validas.map((etapa, i) => {
    const anterior = i === 0 ? null : validas[i - 1].valor
    const taxaEtapa =
      anterior === null ? 100 : anterior > 0 ? (etapa.valor / anterior) * 100 : 0
    const taxaTotal = topo > 0 ? (etapa.valor / topo) * 100 : 0
    const perdaAbs = anterior === null ? 0 : anterior - etapa.valor
    return {
      ...etapa,
      taxaEtapa,
      taxaTotal,
      perdaAbs,
      quedaPct: anterior === null ? 0 : 100 - taxaEtapa,
    }
  })
}

/** Aponta a etapa com a maior queda percentual (ignora o topo). */
export function gargaloDoFunil(etapasAnalisadas) {
  const candidatas = (etapasAnalisadas || []).slice(1)
  if (!candidatas.length) return null
  return candidatas.reduce((pior, e) => (e.quedaPct > pior.quedaPct ? e : pior))
}

/* --------------------------------------------------------------------------
   Metas e projecoes
   -------------------------------------------------------------------------- */

/** Taxa de crescimento composta necessaria por periodo para sair de A e chegar em B. */
export function crescimentoNecessario({ atual, meta, periodos }) {
  if (!ok(atual, meta, periodos) || atual <= 0 || periodos <= 0) return null
  return (Math.pow(meta / atual, 1 / periodos) - 1) * 100
}

/** Projecao com crescimento composto. */
export function projetar({ atual, crescimentoPct, periodos }) {
  if (!ok(atual, crescimentoPct, periodos)) return null
  return atual * Math.pow(1 + crescimentoPct / 100, periodos)
}

/** Ponto de equilibrio em unidades. */
export function breakEvenUnidades({ custosFixos, precoUnitario, custoVariavelUnitario }) {
  if (!ok(custosFixos, precoUnitario, custoVariavelUnitario)) return null
  const margemUnit = precoUnitario - custoVariavelUnitario
  if (margemUnit <= 0) return null
  return Math.ceil(custosFixos / margemUnit)
}

/** Unit economics de um pedido de e-commerce. */
export function unitEconomicsEcommerce({
  ticket,
  cmv,
  frete,
  taxaPagamento,
  embalagem,
  cacPedido,
}) {
  const v = [ticket, cmv, frete, taxaPagamento, embalagem, cacPedido].map((x) =>
    ok(x) ? x : 0
  )
  const [t, c, f, tx, e, ca] = v
  if (t <= 0) return null
  const custoTotal = c + f + tx + e + ca
  const lucro = t - custoTotal
  return {
    ticket: t,
    custoTotal,
    lucroPorPedido: lucro,
    margemPct: (lucro / t) * 100,
    margemContribuicaoPct: ((t - c - f - tx - e) / t) * 100,
  }
}
