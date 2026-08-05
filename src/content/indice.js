/* ==========================================================================
   Growth OS — Indice unificado de conteudo (alimenta a busca global)
   ========================================================================== */

import { AULAS } from './aulas/index.js'
import { TEMAS } from './temas/index.js'
import { CASOS } from './casos.js'
import { GLOSSARIO } from './glossario.js'
import { KPIS } from './kpis.js'
import { MATERIAIS } from './materiais.js'
import { EXERCICIOS } from './exercicios/index.js'
import { QUIZZES } from './quizzes/index.js'
import { blocosParaTexto } from '../components/BlockRenderer.jsx'
import { ETAPAS_POR_ID } from './trilha.js'

/**
 * Cada item do indice: { tipo, titulo, subtitulo, destino, texto }
 * "texto" e o corpo usado para casar a busca.
 */
export const INDICE = [
  ...AULAS.map((a) => ({
    tipo: 'Aula',
    titulo: a.titulo,
    subtitulo: ETAPAS_POR_ID[a.etapa]?.titulo || 'Trilha',
    destino: `/aula/${a.id}`,
    texto: [
      a.titulo,
      a.resumo,
      (a.tags || []).join(' '),
      (a.objetivos || []).join(' '),
      blocosParaTexto(a.blocos),
      (a.resumoFinal || []).join(' '),
    ].join(' '),
  })),

  ...TEMAS.map((t) => ({
    tipo: 'Tema',
    titulo: t.titulo,
    subtitulo: t.categoria || 'Tema específico',
    destino: `/tema/${t.id}`,
    texto: [
      t.titulo,
      t.resumo,
      (t.tags || []).join(' '),
      blocosParaTexto(t.blocos),
    ].join(' '),
  })),

  ...CASOS.map((c) => ({
    tipo: 'Caso',
    titulo: `${c.empresa} — ${c.titulo}`,
    subtitulo: c.setor,
    destino: `/caso/${c.id}`,
    texto: [
      c.empresa,
      c.titulo,
      c.resumo,
      c.contexto,
      c.problema,
      c.hipotese,
      Array.isArray(c.acoes) ? c.acoes.join(' ') : '',
      c.resultado,
      c.principio,
      Array.isArray(c.aplicar) ? c.aplicar.join(' ') : '',
      (c.tags || []).join(' '),
    ].join(' '),
  })),

  ...KPIS.map((k) => ({
    tipo: 'KPI',
    titulo: k.nome,
    subtitulo: k.sigla ? `${k.sigla} · ${k.categoriaNome || ''}` : k.categoriaNome,
    destino: `/kpis/biblioteca#${k.id}`,
    texto: [k.nome, k.sigla, k.definicao, k.formula, k.comoMedir, k.armadilha].join(
      ' '
    ),
  })),

  ...GLOSSARIO.map((g) => ({
    tipo: 'Glossário',
    titulo: g.termo,
    subtitulo: g.categoria,
    destino: `/glossario#${g.id}`,
    texto: [g.termo, g.sigla, g.definicao, (g.sinonimos || []).join(' ')].join(' '),
  })),

  ...MATERIAIS.map((m) => ({
    tipo: 'Material',
    titulo: m.titulo,
    subtitulo: m.tipoRotulo,
    destino: `/material/${m.id}`,
    texto: [m.titulo, m.resumo, blocosParaTexto(m.blocos || [])].join(' '),
  })),

  ...EXERCICIOS.map((e) => ({
    tipo: 'Exercício',
    titulo: e.titulo,
    subtitulo: e.etapaNome || 'Prática',
    destino: `/exercicios#${e.id}`,
    texto: [e.titulo, e.contexto, e.enunciado, (e.campos || []).map((c) => c.rotulo).join(' ')].join(
      ' '
    ),
  })),

  ...QUIZZES.map((q) => ({
    tipo: 'Teste',
    titulo: q.titulo,
    subtitulo: `${q.questoes.length} questões`,
    destino: `/teste/${q.id}`,
    texto: [q.titulo, q.descricao].join(' '),
  })),
]
