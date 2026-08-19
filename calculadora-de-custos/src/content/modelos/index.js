/* ==========================================================================
   Modelos de negocio

   Cada modelo e um negocio inteiro pronto — cadastros, equipamentos, custos
   fixos e fichas tecnicas — para quem chega comecar editando numeros reais em
   vez de encarar uma tela em branco. Tudo e editavel e apagavel depois.

   Aqui eles sao dados puros. Quem transforma um modelo em linhas do banco,
   trocando os ids legiveis por uuid e remendando as referencias das fichas, e
   a funcao `semear` em lib/dados.jsx.
   ========================================================================== */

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
