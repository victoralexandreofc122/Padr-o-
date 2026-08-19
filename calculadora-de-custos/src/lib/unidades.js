/* ==========================================================================
   Custos & Preco — Unidades de medida

   Toda quantidade do app e convertida para a unidade base da sua familia
   antes de virar dinheiro. Assim o insumo pode ser comprado em quilo e usado
   em grama na receita sem ninguem precisar fazer a conta na mao.
   ========================================================================== */

/**
 * Familias de medida. `base` e a unidade em que o custo do insumo e guardado;
 * `fator` converte a unidade para essa base (1 kg = 1000 g).
 */
export const FAMILIAS = {
  massa: {
    rotulo: 'Peso',
    base: 'g',
    unidades: {
      kg: { rotulo: 'kg', nome: 'quilo', fator: 1000 },
      g: { rotulo: 'g', nome: 'grama', fator: 1 },
      mg: { rotulo: 'mg', nome: 'miligrama', fator: 0.001 },
      t: { rotulo: 't', nome: 'tonelada', fator: 1_000_000 },
    },
  },
  volume: {
    rotulo: 'Volume',
    base: 'ml',
    unidades: {
      L: { rotulo: 'L', nome: 'litro', fator: 1000 },
      ml: { rotulo: 'ml', nome: 'mililitro', fator: 1 },
      m3: { rotulo: 'm³', nome: 'metro cubico', fator: 1_000_000 },
    },
  },
  unidade: {
    rotulo: 'Unidade',
    base: 'un',
    unidades: {
      un: { rotulo: 'un', nome: 'unidade', fator: 1 },
      dz: { rotulo: 'dz', nome: 'duzia', fator: 12 },
      cento: { rotulo: 'cento', nome: 'cento', fator: 100 },
      milheiro: { rotulo: 'milheiro', nome: 'milheiro', fator: 1000 },
    },
  },
  comprimento: {
    rotulo: 'Comprimento',
    base: 'cm',
    unidades: {
      m: { rotulo: 'm', nome: 'metro', fator: 100 },
      cm: { rotulo: 'cm', nome: 'centimetro', fator: 1 },
      mm: { rotulo: 'mm', nome: 'milimetro', fator: 0.1 },
    },
  },
  area: {
    rotulo: 'Area',
    base: 'm2',
    unidades: {
      m2: { rotulo: 'm²', nome: 'metro quadrado', fator: 1 },
      cm2: { rotulo: 'cm²', nome: 'centimetro quadrado', fator: 0.0001 },
    },
  },
  tempo: {
    rotulo: 'Tempo',
    base: 'min',
    unidades: {
      h: { rotulo: 'h', nome: 'hora', fator: 60 },
      min: { rotulo: 'min', nome: 'minuto', fator: 1 },
      dia: { rotulo: 'dia', nome: 'dia (8h)', fator: 480 },
    },
  },
}

/** Lista plana para preencher <select>: [{ valor, rotulo, familia }] */
export const OPCOES_UNIDADE = Object.entries(FAMILIAS).flatMap(
  ([familiaId, familia]) =>
    Object.entries(familia.unidades).map(([valor, u]) => ({
      valor,
      rotulo: u.rotulo,
      nome: u.nome,
      familia: familiaId,
      grupo: familia.rotulo,
    }))
)

const INDICE = new Map(
  OPCOES_UNIDADE.map((o) => [o.valor, { ...o, fator: FAMILIAS[o.familia].unidades[o.valor].fator }])
)

/** Familia ('massa', 'volume'...) de uma unidade, ou null se desconhecida. */
export function familiaDe(unidade) {
  return INDICE.get(unidade)?.familia ?? null
}

/** Unidade base da familia de `unidade` ('kg' -> 'g'), ou null. */
export function baseDe(unidade) {
  const familia = familiaDe(unidade)
  return familia ? FAMILIAS[familia].base : null
}

export function rotuloUnidade(unidade) {
  return INDICE.get(unidade)?.rotulo ?? unidade ?? ''
}

/**
 * Converte uma quantidade entre unidades da mesma familia.
 * Retorna null quando falta dado ou quando as familias nao batem (kg -> L),
 * para o erro aparecer na tela em vez de virar um numero errado silencioso.
 */
export function converter(quantidade, de, para) {
  if (quantidade === null || quantidade === undefined || !Number.isFinite(quantidade)) {
    return null
  }
  const origem = INDICE.get(de)
  const destino = INDICE.get(para)
  if (!origem || !destino) return null
  if (origem.familia !== destino.familia) return null
  return (quantidade * origem.fator) / destino.fator
}

/** Converte para a unidade base da propria familia. Atalho do caso mais comum. */
export function paraBase(quantidade, unidade) {
  const base = baseDe(unidade)
  return base ? converter(quantidade, unidade, base) : null
}

/** true quando as duas unidades podem ser convertidas entre si. */
export function compativel(a, b) {
  const fa = familiaDe(a)
  const fb = familiaDe(b)
  return !!fa && fa === fb
}

/** Unidades da mesma familia de `unidade` — usado para limitar o <select>. */
export function unidadesDaFamiliaDe(unidade) {
  const familia = familiaDe(unidade)
  if (!familia) return OPCOES_UNIDADE
  return OPCOES_UNIDADE.filter((o) => o.familia === familia)
}
