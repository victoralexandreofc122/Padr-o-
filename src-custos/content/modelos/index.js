/* ==========================================================================
   Modelos de negocio

   Cada modelo e um negocio inteiro pronto — cadastros, equipamentos, custos
   fixos e fichas tecnicas — para o usuario comecar editando numeros reais em
   vez de encarar uma tela em branco. Tudo e editavel e apagavel depois.
   ========================================================================== */

import { novoNegocio, novoInsumo, novaPessoa, novaMaquina, novoCustoFixo, novoProduto, novoItem } from '../../lib/dados.js'

import padaria from './padaria.js'
import lanchonete from './lanchonete.js'
import confeitaria from './confeitaria.js'
import construcao from './construcao.js'
import autonomo from './autonomo.js'

export const MODELOS = [padaria, lanchonete, confeitaria, construcao, autonomo]

/** Modelo vazio: só a configuração padrão, sem nenhum cadastro. */
export const EM_BRANCO = {
  nome: 'Novo negócio',
  segmento: 'generico',
  descricao: 'Começa em branco, com a configuração padrão e nada cadastrado.',
  insumos: [],
  pessoas: [],
  maquinas: [],
  custosFixos: [],
  produtos: [],
}

export function getModelo(segmento) {
  return MODELOS.find((m) => m.segmento === segmento) || EM_BRANCO
}

/**
 * Cria um negócio a partir de um modelo.
 *
 * Os ids internos do modelo ('in-farinha', 'pr-pao-frances') são mantidos:
 * eles só precisam ser únicos dentro do próprio negócio, e preservá-los é o
 * que faz as referências entre ficha técnica, insumo e sub-receita continuarem
 * de pé. Cada registro passa pela fábrica correspondente para nascer com todos
 * os campos, mesmo os que o modelo não declarou.
 */
export function criarDoModelo(modelo, nome) {
  const base = modelo || EM_BRANCO
  return novoNegocio({
    nome: nome || base.nome,
    segmento: base.segmento,
    config: base.config || {},
    insumos: (base.insumos || []).map((i) => novoInsumo(i)),
    pessoas: (base.pessoas || []).map((p) => novaPessoa(p)),
    maquinas: (base.maquinas || []).map((m) => novaMaquina(m)),
    custosFixos: (base.custosFixos || []).map((c) => novoCustoFixo(c)),
    produtos: (base.produtos || []).map((p) =>
      novoProduto({
        ...p,
        itens: (p.itens || []).map((it) => novoItem(it.tipo, it)),
      })
    ),
    historico: [],
  })
}
