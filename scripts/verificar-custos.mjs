#!/usr/bin/env node
/* ==========================================================================
   Verificacao do motor de calculo do Custos & Preco.

   Sem framework de teste: importa os modulos puros (unidades.js, custos.js) e
   o modelo de padaria, e confere numero por numero a fornada de pao frances,
   as tres formas de rateio, o preco por dentro, a guarda de receita circular e
   a recusa de converter unidades de familias diferentes.

   Uso:  node scripts/verificar-custos.mjs
   Sai com codigo 1 se qualquer conta divergir.
   ========================================================================== */

import {
  analisarPreco,
  arredondar,
  custearProduto,
  custoBaseInsumo,
  custoHoraMaquina,
  custoHoraPessoa,
  fixosMensais,
  pontoEquilibrio,
  precoPorMargem,
} from '../src-custos/lib/custos.js'
import { converter } from '../src-custos/lib/unidades.js'
import padaria from '../src-custos/content/modelos/padaria.js'

let falhas = 0
let checagens = 0

function perto(rotulo, obtido, esperado, tolerancia = 0.005) {
  checagens += 1
  const ok =
    obtido !== null && obtido !== undefined && Math.abs(obtido - esperado) <= tolerancia
  if (!ok) {
    falhas += 1
    console.error(`  ✗ ${rotulo}\n      esperado ${esperado}, obtido ${obtido}`)
  } else {
    console.log(`  ✓ ${rotulo} = ${arredonda(obtido)}`)
  }
}

function igual(rotulo, obtido, esperado) {
  checagens += 1
  if (obtido !== esperado) {
    falhas += 1
    console.error(`  ✗ ${rotulo}\n      esperado ${esperado}, obtido ${obtido}`)
  } else {
    console.log(`  ✓ ${rotulo} = ${obtido}`)
  }
}

function verdade(rotulo, condicao) {
  checagens += 1
  if (!condicao) {
    falhas += 1
    console.error(`  ✗ ${rotulo}`)
  } else {
    console.log(`  ✓ ${rotulo}`)
  }
}

const arredonda = (v) => (Number.isFinite(v) ? Math.round(v * 10000) / 10000 : v)

/* O modelo e so dados; aqui ele vira um negocio completo sem passar pelo React. */
const negocio = {
  ...padaria,
  config: {
    kwh: 0.95,
    horasProdutivasMes: 260,
    metodoRateio: 'hora',
    margemPadraoPct: 40,
    unidadesMes: null,
    rateioPct: 15,
    ...padaria.config,
  },
}
const acha = (lista, id) => lista.find((i) => i.id === id)
const paoFrances = acha(negocio.produtos, 'pr-pao-frances')

console.log('\n── Conversao de unidades')
perto('10 kg em gramas', converter(10, 'kg', 'g'), 10000)
perto('500 ml em litros', converter(500, 'ml', 'L'), 0.5)
perto('1 duzia em unidades', converter(1, 'dz', 'un'), 12)
igual('kg para litros e recusado', converter(1, 'kg', 'L'), null)

console.log('\n── Custo dos insumos (R$ por unidade base)')
// Farinha: R$ 105 por 25 kg com 1% de perda -> 105 / 25000 g / 0,99
perto('farinha por grama', custoBaseInsumo(acha(negocio.insumos, 'in-farinha')), 0.0042424, 1e-6)
perto('acucar por grama', custoBaseInsumo(acha(negocio.insumos, 'in-acucar')), 0.0048, 1e-6)
perto('fermento por grama', custoBaseInsumo(acha(negocio.insumos, 'in-fermento')), 0.018, 1e-6)
perto('saco de papel por unidade', custoBaseInsumo(acha(negocio.insumos, 'in-saco-papel')), 0.09, 1e-6)

console.log('\n── Custo da hora')
// Padeiro: 2400 x 1,80 de encargos / 220 h
perto('hora do padeiro', custoHoraPessoa(acha(negocio.pessoas, 'pe-padeiro')), 19.6364)
// Forno: 12 kW x R$ 0,95 + R$ 1,50 de manutencao
perto('hora do forno', custoHoraMaquina(acha(negocio.maquinas, 'mq-forno'), negocio.config), 12.9)

console.log('\n── Fornada de pao frances (300 paes)')
const calculo = custearProduto(paoFrances, negocio)
verdade('a ficha nao tem erro', calculo.ok && calculo.erros.length === 0)
perto('materia-prima do lote', calculo.totais.insumos, 46.5142, 0.001)
perto('mao de obra do lote', calculo.totais.maoDeObra, 29.4545, 0.001)
perto('maquinas e energia do lote', calculo.totais.maquinas, 17.4583, 0.001)
perto('custo direto', calculo.totais.custoDireto, 93.4271, 0.001)
perto('horas de trabalho ativo', calculo.totais.horasAtivas, 1.5)
perto('horas de espera', calculo.totais.horasEspera, 5)
// Fixos: 4.720 / 260 h produtivas = 18,1538 por hora, x 1,5 h do lote
perto('custo fixo do mes', fixosMensais(negocio), 4720)
perto('rateio do custo fixo', calculo.totais.rateioFixos, 27.2308, 0.001)
perto('custo total do lote', calculo.totais.custoTotal, 120.6579, 0.001)
perto('custo por pao', calculo.totais.custoUnitario, 0.4022, 0.0001)

console.log('\n── Rateio nos tres metodos')
const porUnidade = custearProduto(paoFrances, {
  ...negocio,
  config: { ...negocio.config, metodoRateio: 'unidade', unidadesMes: 20000 },
})
// 4.720 / 20.000 unidades = R$ 0,236 cada, x 300 do lote
perto('rateio por unidade', porUnidade.totais.rateioFixos, 70.8, 0.001)

const porPercentual = custearProduto(paoFrances, {
  ...negocio,
  config: { ...negocio.config, metodoRateio: 'percentual', rateioPct: 20 },
})
perto('rateio percentual (20% do direto)', porPercentual.totais.rateioFixos, 18.6854, 0.001)

const semBase = custearProduto(paoFrances, {
  ...negocio,
  config: { ...negocio.config, metodoRateio: 'unidade', unidadesMes: null },
})
verdade('sem base de rateio, avisa em vez de inventar numero', semBase.totais.rateioFixos === 0 && semBase.avisos.length > 0)

console.log('\n── Sub-receita (sonho usa a massa doce)')
const sonho = custearProduto(acha(negocio.produtos, 'pr-sonho'), negocio)
verdade('o sonho e custeado sem erro', sonho.ok)
verdade('a sub-receita entra com custo maior que zero', sonho.totais.subReceitas > 0)
// A massa doce leva 25 min de trabalho; o sonho usa o lote inteiro dela,
// entao as horas dela se somam as 50 min do sonho.
perto('horas ativas incluem as da sub-receita', sonho.totais.horasAtivas, (50 + 25) / 60, 0.001)
verdade(
  'a sub-receita entra pelo custo direto, sem rateio duplicado',
  Math.abs(sonho.totais.subReceitas - custearProduto(acha(negocio.produtos, 'pr-massa-doce'), negocio).totais.custoDireto) < 0.001
)

console.log('\n── Guarda de receita circular')
const circularA = { ...acha(negocio.produtos, 'pr-massa-doce') }
const negocioCircular = {
  ...negocio,
  produtos: negocio.produtos.map((p) =>
    p.id === 'pr-massa-doce'
      ? {
          ...circularA,
          itens: [
            ...circularA.itens,
            { id: 'it-ciclo', tipo: 'receita', refId: 'pr-sonho', quantidade: 1, unidade: 'un' },
          ],
        }
      : p
  ),
}
const ciclo = custearProduto(acha(negocioCircular.produtos, 'pr-sonho'), negocioCircular)
verdade('receita circular vira erro, e nao estouro de pilha', !ciclo.ok && ciclo.erros.length > 0)

console.log('\n── Unidades incompativeis na ficha')
const negocioErrado = {
  ...negocio,
  produtos: negocio.produtos.map((p) =>
    p.id === 'pr-pao-frances'
      ? { ...p, itens: p.itens.map((i) => (i.refId === 'in-farinha' ? { ...i, unidade: 'L' } : i)) }
      : p
  ),
}
const erroUnidade = custearProduto(acha(negocioErrado.produtos, 'pr-pao-frances'), negocioErrado)
verdade('farinha pedida em litros e apontada como erro', !erroUnidade.ok)

console.log('\n── Preco de venda (taxas por dentro)')
const custoUnitario = calculo.totais.custoUnitario
const taxasPct = 8.5 // Simples 6% + cartao 2,5%
const preco = precoPorMargem({ custoUnitario, margemAlvoPct: 40, taxasPct })
perto('preco para 40% de margem', preco, custoUnitario / 0.515, 1e-9)
perto('preco arredondado para multiplo de 0,05', arredondar(preco, '0,05'), 0.8, 1e-9)

const analise = analisarPreco({ custoUnitario, preco, taxasPct, rendimento: 300, horasAtivas: 1.5 })
perto('a margem obtida bate com a desejada', analise.margemPct, 40, 1e-6)
perto('lucro do lote', analise.lucroLote, analise.lucroUnidade * 300, 1e-9)
perto('lucro por hora', analise.lucroPorHora, analise.lucroLote / 1.5, 1e-9)

// O erro classico: somar 40% "por fora" entrega bem menos que 40% de margem.
const porFora = custoUnitario * 1.4
const analisePorFora = analisarPreco({ custoUnitario, preco: porFora, taxasPct })
verdade(
  `margem por fora (${arredonda(analisePorFora.margemPct)}%) fica muito abaixo dos 40% pretendidos`,
  analisePorFora.margemPct < 25
)

igual('margem + taxas >= 100% nao tem preco', precoPorMargem({ custoUnitario, margemAlvoPct: 95, taxasPct: 8.5 }), null)
perto('arredondamento psicologico termina em ,90', arredondar(7.2, '0,90'), 7.9, 1e-9)

console.log('\n── Ponto de equilibrio')
perto('unidades para pagar os fixos', pontoEquilibrio({ fixosMes: 4720, margemContribuicaoUnit: 0.4 }), 11800)
igual('margem de contribuicao negativa nao tem equilibrio', pontoEquilibrio({ fixosMes: 4720, margemContribuicaoUnit: -0.1 }), null)

console.log('\n' + '─'.repeat(60))
if (falhas) {
  console.error(`${falhas} de ${checagens} checagens falharam.`)
  process.exit(1)
}
console.log(`${checagens} checagens, todas de acordo.`)
