/* ==========================================================================
   Custos & Preco — Motor de calculo

   Funcoes puras: recebem o negocio inteiro e devolvem numeros. Nenhuma delas
   toca no localStorage nem no React, o que permite testar tudo por fora
   (veja scripts/verificar-custos.mjs).

   Convencao herdada do Growth OS: quando falta dado, a funcao devolve `null`
   em vez de NaN/Infinity, para a interface mostrar "—" sem tratar caso a caso.
   ========================================================================== */

import { baseDe, converter, paraBase, rotuloUnidade } from './unidades.js'

const ok = (...vals) =>
  vals.every((v) => v !== null && v !== undefined && Number.isFinite(v))

const n = (v) => (ok(v) ? v : null)

/* --------------------------------------------------------------------------
   Custo unitario dos cadastros
   -------------------------------------------------------------------------- */

/**
 * Custo do insumo na unidade base da familia (R$ por g, por ml, por un...).
 *
 * A perda entra como rendimento, nao como acrescimo: se 10% do que se compra
 * vira aparo, casca ou quebra, cada grama aproveitada custa o preco dividido
 * por 0,9 — e nao multiplicado por 1,1, que e a conta errada de sempre.
 */
export function custoBaseInsumo(insumo) {
  if (!insumo?.compra) return null
  const { quantidade, unidade, preco } = insumo.compra
  const qtd = n(quantidade)
  const valor = n(preco)
  if (!ok(qtd, valor) || qtd <= 0) return null

  const qtdBase = paraBase(qtd, unidade)
  if (!ok(qtdBase) || qtdBase <= 0) return null

  const perda = n(insumo.perdaPct) ?? 0
  const aproveitamento = 1 - perda / 100
  if (aproveitamento <= 0) return null // perda de 100% nao tem custo definido

  return valor / qtdBase / aproveitamento
}

/** Custo de uma hora da pessoa, seja ela por hora ou assalariada. */
export function custoHoraPessoa(pessoa) {
  if (!pessoa) return null
  if (pessoa.modo === 'mensal') {
    const salario = n(pessoa.salarioMensal)
    const horas = n(pessoa.horasMes)
    if (!ok(salario, horas) || horas <= 0) return null
    const encargos = n(pessoa.encargosPct) ?? 0
    return (salario * (1 + encargos / 100)) / horas
  }
  return n(pessoa.valorHora)
}

/**
 * Custo de uma hora da maquina: energia consumida + manutencao rateada.
 * O preco do kWh vem da configuracao do negocio, entao muda uma vez e vale
 * para todos os equipamentos.
 */
export function custoHoraMaquina(maquina, config) {
  if (!maquina) return null
  const kw = n(maquina.potenciaKw) ?? 0
  const kwh = n(config?.kwh) ?? 0
  const manutencao = n(maquina.manutencaoHora) ?? 0
  const total = kw * kwh + manutencao
  return Number.isFinite(total) ? total : null
}

/** Soma dos custos fixos mensais do negocio. */
export function fixosMensais(negocio) {
  const lista = negocio?.custosFixos || []
  return lista.reduce((soma, c) => soma + (n(c.valorMensal) ?? 0), 0)
}

/* --------------------------------------------------------------------------
   Custeio de um produto (ficha tecnica)
   -------------------------------------------------------------------------- */

const acharPor = (lista, id) => (lista || []).find((i) => i.id === id) || null

function linhaVazia(tipo, nome, mensagem) {
  return {
    tipo,
    nome,
    detalhe: '',
    custoLote: null,
    erro: mensagem,
  }
}

/**
 * Custeia um produto e devolve o detalhamento completo do lote.
 *
 * Sub-receitas entram apenas com o **custo direto** proporcional e com as horas
 * proporcionais: o rateio de custo fixo e aplicado uma unica vez, no produto
 * de cima. Rateá-lo tambem na sub-receita cobraria o aluguel duas vezes.
 *
 * @param {object} produto
 * @param {object} negocio
 * @param {Set<string>} visitados  ids na pilha de recursao (guarda de ciclo)
 */
export function custearProduto(produto, negocio, visitados = new Set()) {
  const vazio = {
    ok: false,
    linhas: [],
    avisos: [],
    erros: ['Produto não encontrado.'],
    totais: totaisZerados(),
  }
  if (!produto || !negocio) return vazio

  if (visitados.has(produto.id)) {
    return {
      ...vazio,
      erros: [`Receita circular: "${produto.nome}" usa a si mesma, direta ou indiretamente.`],
    }
  }
  const pilha = new Set(visitados).add(produto.id)

  const rendimento = n(produto.rendimento?.quantidade)
  const unidadeRend = produto.rendimento?.unidade || 'un'

  const linhas = []
  const avisos = []
  const erros = []

  const grupos = {
    insumo: 0,
    embalagem: 0,
    receita: 0,
    maodeobra: 0,
    maquina: 0,
    avulso: 0,
  }

  // Horas de sub-receitas entram no total para o rateio por hora nao ignorar
  // o trabalho que foi feito uma camada abaixo.
  let horasAtivasExtras = 0
  let horasEsperaExtras = 0

  for (const item of produto.itens || []) {
    const linha = custearItem(item, { negocio, rendimento, pilha })
    linhas.push(linha)
    if (linha.erro) {
      erros.push(linha.erro)
      continue
    }
    grupos[linha.tipo] = (grupos[linha.tipo] || 0) + (linha.custoLote || 0)
    horasAtivasExtras += linha.horasAtivas || 0
    horasEsperaExtras += linha.horasEspera || 0
  }

  const horasAtivas = (n(produto.tempo?.ativoMin) ?? 0) / 60 + horasAtivasExtras
  const horasEspera = (n(produto.tempo?.esperaMin) ?? 0) / 60 + horasEsperaExtras

  const custoDireto =
    grupos.insumo + grupos.embalagem + grupos.receita + grupos.maodeobra +
    grupos.maquina + grupos.avulso

  const rateio = ratearFixos({
    negocio,
    custoDireto,
    horasAtivas,
    rendimento,
  })
  if (rateio.aviso) avisos.push(rateio.aviso)

  const custoTotal = custoDireto + rateio.valor
  const custoUnitario = ok(rendimento) && rendimento > 0 ? custoTotal / rendimento : null

  if (!ok(rendimento) || rendimento <= 0) {
    avisos.push('Informe quantas unidades este lote rende para ver o custo por unidade.')
  }

  return {
    ok: erros.length === 0,
    linhas,
    avisos,
    erros,
    totais: {
      insumos: grupos.insumo,
      embalagens: grupos.embalagem,
      subReceitas: grupos.receita,
      maoDeObra: grupos.maodeobra,
      maquinas: grupos.maquina,
      avulsos: grupos.avulso,
      custoDireto,
      rateioFixos: rateio.valor,
      metodoRateio: rateio.metodo,
      custoTotal,
      rendimento: ok(rendimento) ? rendimento : null,
      unidadeRendimento: unidadeRend,
      custoUnitario,
      horasAtivas,
      horasEspera,
      custoPorHoraAtiva: horasAtivas > 0 ? custoTotal / horasAtivas : null,
    },
  }
}

function totaisZerados() {
  return {
    insumos: 0,
    embalagens: 0,
    subReceitas: 0,
    maoDeObra: 0,
    maquinas: 0,
    avulsos: 0,
    custoDireto: 0,
    rateioFixos: 0,
    metodoRateio: null,
    custoTotal: 0,
    rendimento: null,
    unidadeRendimento: 'un',
    custoUnitario: null,
    horasAtivas: 0,
    horasEspera: 0,
    custoPorHoraAtiva: null,
  }
}

function custearItem(item, { negocio, rendimento, pilha }) {
  const config = negocio.config || {}

  if (item.tipo === 'insumo' || item.tipo === 'embalagem') {
    const insumo = acharPor(negocio.insumos, item.refId)
    if (!insumo) return linhaVazia(item.tipo, 'Insumo removido', 'Um item da ficha aponta para um insumo que não existe mais.')

    const base = custoBaseInsumo(insumo)
    if (base === null) {
      return linhaVazia(item.tipo, insumo.nome, `Falta o preço de compra de "${insumo.nome}".`)
    }

    const qtd = n(item.quantidade)
    if (!ok(qtd)) return linhaVazia(item.tipo, insumo.nome, `Informe a quantidade de "${insumo.nome}".`)

    // custoBaseInsumo devolve R$ pela unidade base da familia (g, ml, un...),
    // entao a quantidade da receita precisa chegar na mesma base.
    const qtdBase = converter(qtd, item.unidade, baseDe(insumo.compra.unidade))
    if (qtdBase === null) {
      return linhaVazia(
        item.tipo,
        insumo.nome,
        `"${insumo.nome}" é comprado em ${rotuloUnidade(insumo.compra.unidade)} e a receita pede ${rotuloUnidade(item.unidade)}: unidades incompatíveis.`
      )
    }

    // Embalagem cobrada por unidade produzida (uma sacola por pao) precisa
    // multiplicar pelo rendimento do lote.
    const multiplicador = item.por === 'unidade' ? (ok(rendimento) ? rendimento : 0) : 1
    const custoLote = qtdBase * base * multiplicador

    return {
      tipo: item.tipo,
      refId: insumo.id,
      nome: insumo.nome,
      detalhe:
        item.por === 'unidade'
          ? `${qtd} ${rotuloUnidade(item.unidade)} por unidade`
          : `${qtd} ${rotuloUnidade(item.unidade)} no lote`,
      custoUnitarioInsumo: base,
      custoLote,
      erro: null,
    }
  }

  if (item.tipo === 'receita') {
    const sub = acharPor(negocio.produtos, item.refId)
    if (!sub) return linhaVazia('receita', 'Receita removida', 'Um item da ficha aponta para uma receita que não existe mais.')

    const calculoSub = custearProduto(sub, negocio, pilha)
    if (!calculoSub.ok && calculoSub.erros.length) {
      return linhaVazia('receita', sub.nome, calculoSub.erros[0])
    }

    const rendSub = calculoSub.totais.rendimento
    if (!ok(rendSub) || rendSub <= 0) {
      return linhaVazia('receita', sub.nome, `"${sub.nome}" não informa quanto rende.`)
    }

    const qtd = n(item.quantidade)
    const qtdNaUnidadeDaSub = converter(qtd, item.unidade, calculoSub.totais.unidadeRendimento)
    if (qtdNaUnidadeDaSub === null) {
      return linhaVazia(
        'receita',
        sub.nome,
        `"${sub.nome}" rende em ${rotuloUnidade(calculoSub.totais.unidadeRendimento)} e a ficha pede ${rotuloUnidade(item.unidade)}: unidades incompatíveis.`
      )
    }

    const fracao = qtdNaUnidadeDaSub / rendSub
    return {
      tipo: 'receita',
      refId: sub.id,
      nome: sub.nome,
      detalhe: `${qtd} ${rotuloUnidade(item.unidade)} de ${sub.nome}`,
      // Custo direto: o rateio de fixo e aplicado so no produto final.
      custoLote: calculoSub.totais.custoDireto * fracao,
      horasAtivas: calculoSub.totais.horasAtivas * fracao,
      horasEspera: calculoSub.totais.horasEspera * fracao,
      erro: null,
    }
  }

  if (item.tipo === 'maodeobra') {
    const pessoa = acharPor(negocio.pessoas, item.refId)
    if (!pessoa) return linhaVazia('maodeobra', 'Pessoa removida', 'Um item da ficha aponta para uma pessoa que não existe mais.')
    const hora = custoHoraPessoa(pessoa)
    if (hora === null) return linhaVazia('maodeobra', pessoa.nome, `Falta o valor da hora de "${pessoa.nome}".`)
    const minutos = n(item.minutos)
    if (!ok(minutos)) return linhaVazia('maodeobra', pessoa.nome, `Informe o tempo de trabalho de "${pessoa.nome}".`)
    return {
      tipo: 'maodeobra',
      refId: pessoa.id,
      nome: pessoa.nome,
      detalhe: `${minutos} min a ${hora.toFixed(2)}/h`,
      custoLote: (minutos / 60) * hora,
      erro: null,
    }
  }

  if (item.tipo === 'maquina') {
    const maquina = acharPor(negocio.maquinas, item.refId)
    if (!maquina) return linhaVazia('maquina', 'Equipamento removido', 'Um item da ficha aponta para um equipamento que não existe mais.')
    const hora = custoHoraMaquina(maquina, config)
    if (hora === null) return linhaVazia('maquina', maquina.nome, `Falta a potência de "${maquina.nome}".`)
    const minutos = n(item.minutos)
    if (!ok(minutos)) return linhaVazia('maquina', maquina.nome, `Informe o tempo de uso de "${maquina.nome}".`)
    return {
      tipo: 'maquina',
      refId: maquina.id,
      nome: maquina.nome,
      detalhe: `${minutos} min a ${hora.toFixed(2)}/h`,
      custoLote: (minutos / 60) * hora,
      erro: null,
    }
  }

  if (item.tipo === 'avulso') {
    const valor = n(item.valor)
    if (!ok(valor)) return linhaVazia('avulso', item.nome || 'Custo avulso', 'Informe o valor do custo avulso.')
    const multiplicador = item.por === 'unidade' ? (ok(rendimento) ? rendimento : 0) : 1
    return {
      tipo: 'avulso',
      nome: item.nome || 'Custo avulso',
      detalhe: item.por === 'unidade' ? 'por unidade' : 'no lote',
      custoLote: valor * multiplicador,
      erro: null,
    }
  }

  return linhaVazia(item.tipo || 'avulso', 'Item desconhecido', 'Tipo de item não reconhecido.')
}

/**
 * Rateio dos custos fixos mensais sobre um lote.
 *
 * - `hora`: divide o fixo pelas horas produtivas do mes e cobra as horas do lote.
 *   E o mais justo quando o que falta na empresa e tempo (padaria, oficina, servico).
 * - `unidade`: divide pelo volume mensal e cobra por unidade produzida.
 *   Simples e bom quando a producao e repetitiva.
 * - `percentual`: acrescenta um percentual sobre o custo direto. Menos preciso,
 *   mas util para quem ainda nao mediu horas nem volume.
 */
export function ratearFixos({ negocio, custoDireto, horasAtivas, rendimento }) {
  const config = negocio?.config || {}
  const metodo = config.metodoRateio || 'hora'
  const fixos = fixosMensais(negocio)

  if (metodo === 'percentual') {
    const pct = n(config.rateioPct) ?? 0
    return { valor: (custoDireto * pct) / 100, metodo, aviso: null }
  }

  if (fixos <= 0) {
    return {
      valor: 0,
      metodo,
      aviso: 'Nenhum custo fixo cadastrado: o preço está cobrindo só o custo direto.',
    }
  }

  if (metodo === 'unidade') {
    const unidadesMes = n(config.unidadesMes)
    if (!ok(unidadesMes) || unidadesMes <= 0) {
      return {
        valor: 0,
        metodo,
        aviso: 'Informe quantas unidades você produz por mês para ratear os custos fixos.',
      }
    }
    const porUnidade = fixos / unidadesMes
    return {
      valor: porUnidade * (ok(rendimento) ? rendimento : 0),
      metodo,
      aviso: null,
    }
  }

  const horasMes = n(config.horasProdutivasMes)
  if (!ok(horasMes) || horasMes <= 0) {
    return {
      valor: 0,
      metodo,
      aviso: 'Informe as horas produtivas do mês para ratear os custos fixos.',
    }
  }
  return { valor: (fixos / horasMes) * (horasAtivas || 0), metodo, aviso: null }
}

/** Custo fixo de uma hora de produção — o numero que sustenta o rateio por hora. */
export function custoFixoPorHora(negocio) {
  const horas = n(negocio?.config?.horasProdutivasMes)
  if (!ok(horas) || horas <= 0) return null
  return fixosMensais(negocio) / horas
}

/* --------------------------------------------------------------------------
   Precificacao
   -------------------------------------------------------------------------- */

/** Soma dos percentuais que incidem sobre o preco de venda (imposto, cartao...). */
export function somaTaxas(taxas) {
  return (taxas || []).reduce((soma, t) => soma + (n(t.pct) ?? 0), 0)
}

/**
 * Preco de venda para atingir uma margem liquida, com as taxas por dentro.
 *
 *   preco = custo / (1 - (margem% + taxas%) / 100)
 *
 * Somar margem por fora (custo x 1,30) e o erro classico: com 6% de imposto e
 * 3,5% de cartao, a margem de 30% "por fora" vira 13% de verdade.
 * Devolve null quando margem + taxas >= 100%: nesse caso nao existe preco.
 */
export function precoPorMargem({ custoUnitario, margemAlvoPct, taxasPct = 0 }) {
  const custo = n(custoUnitario)
  const margem = n(margemAlvoPct)
  const taxas = n(taxasPct) ?? 0
  if (!ok(custo, margem) || custo < 0) return null
  const divisor = 1 - (margem + taxas) / 100
  if (divisor <= 0) return null
  return custo / divisor
}

/**
 * O outro lado da conta: dado um preco praticado, quanto sobra de verdade.
 * `rendimento` e `horasAtivas` sao opcionais e servem para os totais do lote.
 */
export function analisarPreco({
  custoUnitario,
  preco,
  taxasPct = 0,
  rendimento = null,
  horasAtivas = null,
}) {
  const custo = n(custoUnitario)
  const p = n(preco)
  const taxas = n(taxasPct) ?? 0
  if (!ok(custo, p) || p <= 0) {
    return {
      preco: p,
      taxasValor: null,
      lucroUnidade: null,
      margemPct: null,
      markup: null,
      lucroLote: null,
      lucroPorHora: null,
      receitaLote: null,
    }
  }

  const taxasValor = (p * taxas) / 100
  const lucroUnidade = p - custo - taxasValor
  const margemPct = (lucroUnidade / p) * 100
  const markup = custo > 0 ? p / custo : null
  const lucroLote = ok(rendimento) ? lucroUnidade * rendimento : null
  const receitaLote = ok(rendimento) ? p * rendimento : null
  const lucroPorHora =
    ok(lucroLote) && ok(horasAtivas) && horasAtivas > 0 ? lucroLote / horasAtivas : null

  return { preco: p, taxasValor, lucroUnidade, margemPct, markup, lucroLote, lucroPorHora, receitaLote }
}

/** Margem de contribuicao por unidade: o que sobra para pagar os custos fixos. */
export function margemContribuicao({ preco, custoVariavelUnitario, taxasPct = 0 }) {
  const p = n(preco)
  const c = n(custoVariavelUnitario)
  const taxas = n(taxasPct) ?? 0
  if (!ok(p, c)) return null
  return p - c - (p * taxas) / 100
}

/**
 * Ponto de equilibrio em unidades por mes: quantas unidades pagam os fixos.
 * Devolve null quando a margem de contribuicao e zero ou negativa — nesse caso
 * vender mais so aumenta o prejuizo, e nao existe ponto de equilibrio.
 */
export function pontoEquilibrio({ fixosMes, margemContribuicaoUnit }) {
  const fixos = n(fixosMes)
  const mc = n(margemContribuicaoUnit)
  if (!ok(fixos, mc) || mc <= 0) return null
  return Math.ceil(fixos / mc)
}

/** Arredondamento comercial do preco sugerido. */
export function arredondar(valor, modo = 'nenhum') {
  const v = n(valor)
  if (v === null) return null
  switch (modo) {
    case '0,05':
      return Math.ceil(v * 20) / 20
    case '0,10':
      return Math.ceil(v * 10) / 10
    case '0,50':
      return Math.ceil(v * 2) / 2
    case '1,00':
      return Math.ceil(v)
    case '0,90': {
      // Termina sempre em ,90 — o preco psicologico do varejo.
      const inteiro = Math.floor(v)
      return v <= inteiro + 0.9 ? inteiro + 0.9 : inteiro + 1.9
    }
    default:
      return v
  }
}

/* --------------------------------------------------------------------------
   Resumo do produto — o que quase toda tela precisa de uma vez so
   -------------------------------------------------------------------------- */

/**
 * Junta custeio + precificacao em um objeto unico, do jeito que a lista de
 * produtos, o comparador e a ficha tecnica consomem.
 */
export function resumoProduto(produto, negocio) {
  const calculo = custearProduto(produto, negocio)
  const precificacao = produto?.precificacao || {}
  const taxas = precificacao.taxas ?? negocio?.config?.taxasPadrao ?? []
  const taxasPct = somaTaxas(taxas)
  const custoUnitario = calculo.totais.custoUnitario

  const margemAlvo =
    n(precificacao.margemAlvoPct) ?? n(negocio?.config?.margemPadraoPct) ?? 30

  const sugerido = arredondar(
    precoPorMargem({ custoUnitario, margemAlvoPct: margemAlvo, taxasPct }),
    precificacao.arredondar || 'nenhum'
  )

  const precoUsado =
    precificacao.modo === 'preco' ? n(precificacao.precoPraticado) : sugerido

  const analise = analisarPreco({
    custoUnitario,
    preco: precoUsado,
    taxasPct,
    rendimento: calculo.totais.rendimento,
    horasAtivas: calculo.totais.horasAtivas,
  })

  return {
    produto,
    calculo,
    taxas,
    taxasPct,
    margemAlvo,
    precoSugerido: sugerido,
    preco: precoUsado,
    ...analise,
    custoUnitario,
  }
}
