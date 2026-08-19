/* ==========================================================================
   Acesso ao banco

   Uma camada fina e chata de proposito: e o unico lugar do app que fala com o
   Supabase, e o unico que conhece os dois vocabularios — `snake_case` no
   Postgres, `camelCase` no motor de calculo. Nenhuma tela importa este arquivo
   diretamente; quem usa e o contexto em dados.jsx.
   ========================================================================== */

import { supabase } from './supabase.js'

/** Numeric do Postgres pode chegar como texto; o motor de cálculo quer número. */
const n = (v) => (v === null || v === undefined || v === '' ? null : Number(v))

export function novoId() {
  // As linhas nascem com id no cliente para a tela poder mostrar o registro
  // antes de o servidor responder.
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  // Sobra para navegador antigo: uuid v4 na mão.
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/* --------------------------------------------------------------------------
   Traducao por colecao
   -------------------------------------------------------------------------- */

export const COLECOES = {
  insumos: {
    tabela: 'insumos',
    daLinha: (r) => ({
      id: r.id,
      nome: r.nome ?? '',
      categoria: r.categoria ?? 'materia-prima',
      fornecedor: r.fornecedor ?? '',
      compra: {
        quantidade: n(r.compra_quantidade),
        unidade: r.compra_unidade ?? 'kg',
        preco: n(r.compra_preco),
      },
      perdaPct: n(r.perda_pct) ?? 0,
      historicoPreco: [],
      atualizadoEm: r.atualizado_em,
    }),
    paraLinha: (o) => enxugar({
      nome: o.nome,
      categoria: o.categoria,
      fornecedor: o.fornecedor,
      compra_quantidade: o.compra?.quantidade,
      compra_unidade: o.compra?.unidade,
      compra_preco: o.compra?.preco,
      perda_pct: o.perdaPct,
    }),
  },

  pessoas: {
    tabela: 'pessoas',
    daLinha: (r) => ({
      id: r.id,
      nome: r.nome ?? '',
      funcao: r.funcao ?? '',
      modo: r.modo ?? 'hora',
      valorHora: n(r.valor_hora),
      salarioMensal: n(r.salario_mensal),
      encargosPct: n(r.encargos_pct) ?? 0,
      horasMes: n(r.horas_mes) ?? 0,
    }),
    paraLinha: (o) => enxugar({
      nome: o.nome,
      funcao: o.funcao,
      modo: o.modo,
      valor_hora: o.valorHora,
      salario_mensal: o.salarioMensal,
      encargos_pct: o.encargosPct,
      horas_mes: o.horasMes,
    }),
  },

  maquinas: {
    tabela: 'maquinas',
    daLinha: (r) => ({
      id: r.id,
      nome: r.nome ?? '',
      potenciaKw: n(r.potencia_kw),
      manutencaoHora: n(r.manutencao_hora) ?? 0,
    }),
    paraLinha: (o) => enxugar({
      nome: o.nome,
      potencia_kw: o.potenciaKw,
      manutencao_hora: o.manutencaoHora,
    }),
  },

  custosFixos: {
    tabela: 'custos_fixos',
    daLinha: (r) => ({
      id: r.id,
      nome: r.nome ?? '',
      categoria: r.categoria ?? 'estrutura',
      valorMensal: n(r.valor_mensal),
    }),
    paraLinha: (o) => enxugar({
      nome: o.nome,
      categoria: o.categoria,
      valor_mensal: o.valorMensal,
    }),
  },

  produtos: {
    tabela: 'produtos',
    daLinha: (r) => ({
      id: r.id,
      nome: r.nome ?? '',
      tipo: r.tipo ?? 'produto',
      categoria: r.categoria ?? '',
      rendimento: {
        quantidade: n(r.rendimento_quantidade),
        unidade: r.rendimento_unidade ?? 'un',
        descricao: r.rendimento_descricao ?? '',
      },
      tempo: {
        ativoMin: n(r.tempo_ativo_min) ?? 0,
        esperaMin: n(r.tempo_espera_min) ?? 0,
      },
      itens: Array.isArray(r.itens) ? r.itens : [],
      precificacao: r.precificacao ?? {},
      criadoEm: r.criado_em,
      atualizadoEm: r.atualizado_em,
    }),
    paraLinha: (o) => enxugar({
      nome: o.nome,
      tipo: o.tipo,
      categoria: o.categoria,
      rendimento_quantidade: o.rendimento?.quantidade,
      rendimento_unidade: o.rendimento?.unidade,
      rendimento_descricao: o.rendimento?.descricao,
      tempo_ativo_min: o.tempo?.ativoMin,
      tempo_espera_min: o.tempo?.esperaMin,
      itens: o.itens,
      precificacao: o.precificacao,
    }),
  },
}

/**
 * Tira do objeto o que veio `undefined`.
 *
 * É o que permite mandar só o campo alterado: `{ nome: 'Farinha' }` atualiza o
 * nome e não zera o preço. Note que `null` sobrevive de propósito — apagar o
 * conteúdo de um campo numérico é uma edição legítima.
 */
function enxugar(objeto) {
  const saida = {}
  Object.entries(objeto).forEach(([chave, valor]) => {
    if (valor !== undefined) saida[chave] = valor
  })
  return saida
}

/* --------------------------------------------------------------------------
   Negocios
   -------------------------------------------------------------------------- */

export async function listarNegocios() {
  const { data: negocios, error } = await supabase
    .from('negocios')
    .select('*')
    .order('criado_em', { ascending: true })
  if (error) throw error

  const { data: eu } = await supabase.auth.getUser()
  const { data: papeis } = await supabase
    .from('membros')
    .select('negocio_id, papel')
    .eq('usuario_id', eu?.user?.id ?? '')

  const porNegocio = new Map((papeis || []).map((m) => [m.negocio_id, m.papel]))

  return (negocios || []).map((r) => ({
    id: r.id,
    nome: r.nome,
    segmento: r.segmento,
    config: r.config || {},
    papel: porNegocio.get(r.id) || 'leitor',
    criadoEm: r.criado_em,
    atualizadoEm: r.atualizado_em,
  }))
}

export async function criarNegocio({ nome, segmento, config }) {
  const { data, error } = await supabase.rpc('criar_negocio', {
    p_nome: nome,
    p_segmento: segmento || 'generico',
    p_config: config || {},
  })
  if (error) throw error
  const linha = Array.isArray(data) ? data[0] : data
  return {
    id: linha.id,
    nome: linha.nome,
    segmento: linha.segmento,
    config: linha.config || {},
    papel: 'dono',
    criadoEm: linha.criado_em,
  }
}

export async function salvarNegocio(id, patch) {
  const linha = enxugar({
    nome: patch.nome,
    segmento: patch.segmento,
    config: patch.config,
  })
  if (!Object.keys(linha).length) return
  const { error } = await supabase.from('negocios').update(linha).eq('id', id)
  if (error) throw error
}

export async function apagarNegocio(id) {
  const { error } = await supabase.from('negocios').delete().eq('id', id)
  if (error) throw error
}

/* --------------------------------------------------------------------------
   Conteudo de um negocio
   -------------------------------------------------------------------------- */

/** Carrega tudo de uma vez e monta o objeto que o motor de cálculo consome. */
export async function carregarNegocio(negocioId) {
  const [insumos, precos, pessoas, maquinas, custosFixos, produtos, snapshots] =
    await Promise.all([
      buscar('insumos', negocioId, 'nome'),
      buscar('precos_insumo', negocioId, 'data'),
      buscar('pessoas', negocioId, 'nome'),
      buscar('maquinas', negocioId, 'nome'),
      buscar('custos_fixos', negocioId, 'nome'),
      buscar('produtos', negocioId, 'criado_em'),
      buscar('snapshots', negocioId, 'data'),
    ])

  const historicoPorInsumo = new Map()
  precos.forEach((p) => {
    const lista = historicoPorInsumo.get(p.insumo_id) || []
    lista.push({
      data: p.data,
      preco: n(p.preco),
      quantidade: n(p.quantidade),
      unidade: p.unidade,
      custoBase: n(p.custo_base),
    })
    historicoPorInsumo.set(p.insumo_id, lista)
  })

  return {
    insumos: insumos.map((r) => ({
      ...COLECOES.insumos.daLinha(r),
      historicoPreco: historicoPorInsumo.get(r.id) || [],
    })),
    pessoas: pessoas.map(COLECOES.pessoas.daLinha),
    maquinas: maquinas.map(COLECOES.maquinas.daLinha),
    custosFixos: custosFixos.map(COLECOES.custosFixos.daLinha),
    produtos: produtos.map(COLECOES.produtos.daLinha),
    historico: snapshots.map((r) => ({
      id: r.id,
      data: r.data,
      produtoId: r.produto_id,
      produtoNome: r.produto_nome,
      custoUnitario: n(r.custo_unitario),
      custoLote: n(r.custo_lote),
      custoDireto: n(r.custo_direto),
      rateioFixos: n(r.rateio_fixos),
      rendimento: n(r.rendimento),
      preco: n(r.preco),
      lucroUnidade: n(r.lucro_unidade),
      margemPct: n(r.margem_pct),
    })),
  }
}

async function buscar(tabela, negocioId, ordem) {
  const { data, error } = await supabase
    .from(tabela)
    .select('*')
    .eq('negocio_id', negocioId)
    .order(ordem, { ascending: true })
  if (error) throw error
  return data || []
}

/** Recarrega uma coleção só — usado quando o tempo real avisa de mudança. */
export async function recarregarColecao(colecao, negocioId) {
  const mapa = COLECOES[colecao]
  if (!mapa) return []
  const linhas = await buscar(mapa.tabela, negocioId, mapa.tabela === 'produtos' ? 'criado_em' : 'nome')
  return linhas.map(mapa.daLinha)
}

export async function inserirItem(colecao, negocioId, item) {
  const mapa = COLECOES[colecao]
  const { error } = await supabase
    .from(mapa.tabela)
    .insert({ id: item.id, negocio_id: negocioId, ...mapa.paraLinha(item) })
  if (error) throw error
}

/** Insere uma coleção inteira de uma vez — usado ao semear um negócio novo. */
export async function inserirVarios(colecao, negocioId, itens) {
  if (!itens?.length) return
  const mapa = COLECOES[colecao]
  const linhas = itens.map((i) => ({
    id: i.id,
    negocio_id: negocioId,
    ...mapa.paraLinha(i),
  }))
  const { error } = await supabase.from(mapa.tabela).insert(linhas)
  if (error) throw error
}

export async function atualizarItemNoBanco(colecao, id, patch) {
  const mapa = COLECOES[colecao]
  const linha = mapa.paraLinha(patch)
  if (!Object.keys(linha).length) return
  const { error } = await supabase.from(mapa.tabela).update(linha).eq('id', id)
  if (error) throw error
}

export async function apagarItem(colecao, id) {
  const mapa = COLECOES[colecao]
  const { error } = await supabase.from(mapa.tabela).delete().eq('id', id)
  if (error) throw error
}

/* --------------------------------------------------------------------------
   Historico
   -------------------------------------------------------------------------- */

export async function registrarPrecoNoBanco(negocioId, insumoId, registro) {
  const { error } = await supabase.from('precos_insumo').insert({
    insumo_id: insumoId,
    negocio_id: negocioId,
    preco: registro.preco,
    quantidade: registro.quantidade,
    unidade: registro.unidade,
    custo_base: registro.custoBase,
  })
  if (error) throw error
}

export async function salvarSnapshot(negocioId, snapshot) {
  const { data: eu } = await supabase.auth.getUser()
  const { error } = await supabase.from('snapshots').insert({
    id: snapshot.id,
    negocio_id: negocioId,
    produto_id: snapshot.produtoId,
    produto_nome: snapshot.produtoNome,
    custo_unitario: snapshot.custoUnitario,
    custo_lote: snapshot.custoLote,
    custo_direto: snapshot.custoDireto,
    rateio_fixos: snapshot.rateioFixos,
    rendimento: snapshot.rendimento,
    preco: snapshot.preco,
    lucro_unidade: snapshot.lucroUnidade,
    margem_pct: snapshot.margemPct,
    criado_por: eu?.user?.id ?? null,
  })
  if (error) throw error
}

export async function limparSnapshots(negocioId) {
  const { error } = await supabase.from('snapshots').delete().eq('negocio_id', negocioId)
  if (error) throw error
}

/* --------------------------------------------------------------------------
   Equipe
   -------------------------------------------------------------------------- */

export async function listarEquipe(negocioId) {
  const { data: membros, error } = await supabase
    .from('membros')
    .select('usuario_id, papel, criado_em')
    .eq('negocio_id', negocioId)
  if (error) throw error

  const ids = (membros || []).map((m) => m.usuario_id)
  const { data: perfis } = ids.length
    ? await supabase.from('perfis').select('id, email, nome').in('id', ids)
    : { data: [] }

  const porId = new Map((perfis || []).map((p) => [p.id, p]))
  return (membros || []).map((m) => ({
    usuarioId: m.usuario_id,
    papel: m.papel,
    desde: m.criado_em,
    email: porId.get(m.usuario_id)?.email || '—',
    nome: porId.get(m.usuario_id)?.nome || '',
  }))
}

export async function listarConvites(negocioId) {
  const { data, error } = await supabase
    .from('convites')
    .select('*')
    .eq('negocio_id', negocioId)
    .eq('status', 'pendente')
    .order('criado_em', { ascending: false })
  if (error) throw error
  return (data || []).map((c) => ({
    id: c.id,
    email: c.email,
    papel: c.papel,
    criadoEm: c.criado_em,
  }))
}

/** Chama a Edge Function — a única parte do fluxo que roda no servidor. */
export async function convidar({ negocioId, email, papel }) {
  const { data: sessao } = await supabase.auth.getSession()
  const token = sessao?.session?.access_token
  if (!token) return { ok: false, mensagem: 'Sessão expirada. Entre de novo.' }

  const resposta = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/convidar`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({
        negocioId,
        email,
        papel,
        redirecionarPara: `${window.location.origin}/definir-senha`,
      }),
    }
  ).catch(() => null)

  if (!resposta) return { ok: false, mensagem: 'Sem conexão com o servidor.' }

  const corpo = await resposta.json().catch(() => ({}))
  if (!resposta.ok) return { ok: false, mensagem: corpo.erro || 'Não foi possível convidar.' }
  return { ok: true, mensagem: corpo.mensagem }
}

export async function mudarPapel(negocioId, usuarioId, papel) {
  const { error } = await supabase
    .from('membros')
    .update({ papel })
    .eq('negocio_id', negocioId)
    .eq('usuario_id', usuarioId)
  if (error) throw error
}

export async function removerMembro(negocioId, usuarioId) {
  const { error } = await supabase
    .from('membros')
    .delete()
    .eq('negocio_id', negocioId)
    .eq('usuario_id', usuarioId)
  if (error) throw error
}

export async function cancelarConvite(id) {
  const { error } = await supabase.from('convites').delete().eq('id', id)
  if (error) throw error
}
