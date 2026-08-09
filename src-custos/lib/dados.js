/* ==========================================================================
   Custos & Preco — Estado da aplicacao

   Um hook so (`useDados`) para ler e escrever o negocio ativo. Como ele e
   construido sobre `useStored`, duas telas abertas ao mesmo tempo — e ate duas
   abas do navegador — enxergam a mesma coisa sem precisar de contexto React.
   ========================================================================== */

import { useCallback, useMemo } from 'react'
import { id as novoId } from '../../src/lib/format.js'
import { KEYS, SCHEMA_VERSION, useStored } from './storage.js'

export const COLECOES = ['insumos', 'pessoas', 'maquinas', 'custosFixos', 'produtos']

export function estadoInicial() {
  return {
    versaoSchema: SCHEMA_VERSION,
    negocios: [],
    negocioAtivo: null,
    atualizadoEm: new Date().toISOString(),
  }
}

/* --------------------------------------------------------------------------
   Fabricas — todo registro nasce completo, para a interface nunca precisar
   testar se um campo existe.
   -------------------------------------------------------------------------- */

export function novoNegocio(patch = {}) {
  return {
    id: novoId('ng'),
    nome: 'Novo negócio',
    segmento: 'generico',
    criadoEm: new Date().toISOString(),
    atualizadoEm: new Date().toISOString(),
    config: configPadrao(),
    insumos: [],
    pessoas: [],
    maquinas: [],
    custosFixos: [],
    produtos: [],
    historico: [],
    ...patch,
    config: { ...configPadrao(), ...(patch.config || {}) },
  }
}

export function configPadrao() {
  return {
    kwh: 0.95,
    horasProdutivasMes: 176,
    unidadesMes: null,
    metodoRateio: 'hora',
    rateioPct: 15,
    margemPadraoPct: 30,
    taxasPadrao: [
      { nome: 'Imposto', pct: 6 },
      { nome: 'Cartão', pct: 3.5 },
    ],
  }
}

export function novoInsumo(patch = {}) {
  return {
    id: novoId('in'),
    nome: '',
    categoria: 'materia-prima',
    fornecedor: '',
    compra: { quantidade: null, unidade: 'kg', preco: null },
    perdaPct: 0,
    historicoPreco: [],
    ...patch,
    compra: { quantidade: null, unidade: 'kg', preco: null, ...(patch.compra || {}) },
  }
}

export function novaPessoa(patch = {}) {
  return {
    id: novoId('pe'),
    nome: '',
    funcao: '',
    modo: 'hora',
    valorHora: null,
    salarioMensal: null,
    encargosPct: 80,
    horasMes: 176,
    ...patch,
  }
}

export function novaMaquina(patch = {}) {
  return {
    id: novoId('mq'),
    nome: '',
    potenciaKw: null,
    manutencaoHora: 0,
    ...patch,
  }
}

export function novoCustoFixo(patch = {}) {
  return {
    id: novoId('cf'),
    nome: '',
    categoria: 'estrutura',
    valorMensal: null,
    ...patch,
  }
}

export function novoProduto(patch = {}) {
  return {
    id: novoId('pr'),
    nome: 'Novo produto',
    tipo: 'produto',
    categoria: '',
    rendimento: { quantidade: 1, unidade: 'un', descricao: '' },
    itens: [],
    tempo: { ativoMin: 0, esperaMin: 0 },
    precificacao: {
      modo: 'margem',
      margemAlvoPct: null, // null = usa a margem padrao do negocio
      precoPraticado: null,
      taxas: null, // null = usa as taxas padrao do negocio
      arredondar: 'nenhum',
    },
    criadoEm: new Date().toISOString(),
    atualizadoEm: new Date().toISOString(),
    ...patch,
    rendimento: { quantidade: 1, unidade: 'un', descricao: '', ...(patch.rendimento || {}) },
    tempo: { ativoMin: 0, esperaMin: 0, ...(patch.tempo || {}) },
    precificacao: {
      modo: 'margem',
      margemAlvoPct: null,
      precoPraticado: null,
      taxas: null,
      arredondar: 'nenhum',
      ...(patch.precificacao || {}),
    },
  }
}

export function novoItem(tipo, patch = {}) {
  const base = { id: novoId('it'), tipo }
  if (tipo === 'maodeobra' || tipo === 'maquina') {
    return { ...base, refId: null, minutos: null, ...patch }
  }
  if (tipo === 'avulso') {
    return { ...base, nome: '', valor: null, por: 'lote', ...patch }
  }
  if (tipo === 'embalagem') {
    return { ...base, refId: null, quantidade: 1, unidade: 'un', por: 'unidade', ...patch }
  }
  // insumo e receita
  return { ...base, refId: null, quantidade: null, unidade: 'g', por: 'lote', ...patch }
}

/* --------------------------------------------------------------------------
   Hook principal
   -------------------------------------------------------------------------- */

export function useDados() {
  const [bruto, setBruto] = useStored(KEYS.dados, estadoInicial())

  const estado = useMemo(() => {
    if (!bruto || !Array.isArray(bruto.negocios)) return estadoInicial()
    return bruto
  }, [bruto])

  const negocio = useMemo(() => {
    if (!estado.negocios.length) return null
    return (
      estado.negocios.find((ng) => ng.id === estado.negocioAtivo) || estado.negocios[0]
    )
  }, [estado])

  const salvar = useCallback(
    (fn) => {
      setBruto((anterior) => {
        const atual = anterior && Array.isArray(anterior.negocios) ? anterior : estadoInicial()
        const proximo = fn(atual)
        return { ...proximo, atualizadoEm: new Date().toISOString() }
      })
    },
    [setBruto]
  )

  /** Altera o negocio ativo. `fn` recebe o negocio e devolve o novo negocio. */
  const atualizarNegocio = useCallback(
    (fn) => {
      salvar((atual) => {
        const alvo = atual.negocios.find((ng) => ng.id === atual.negocioAtivo) || atual.negocios[0]
        if (!alvo) return atual
        const novo = { ...fn(alvo), atualizadoEm: new Date().toISOString() }
        return {
          ...atual,
          negocios: atual.negocios.map((ng) => (ng.id === alvo.id ? novo : ng)),
        }
      })
    },
    [salvar]
  )

  const adicionarNegocio = useCallback(
    (ng) => {
      const criado = ng.id ? ng : novoNegocio(ng)
      salvar((atual) => ({
        ...atual,
        negocios: [...atual.negocios, criado],
        negocioAtivo: criado.id,
      }))
      return criado
    },
    [salvar]
  )

  const removerNegocio = useCallback(
    (idAlvo) => {
      salvar((atual) => {
        const restantes = atual.negocios.filter((ng) => ng.id !== idAlvo)
        return {
          ...atual,
          negocios: restantes,
          negocioAtivo:
            atual.negocioAtivo === idAlvo ? restantes[0]?.id ?? null : atual.negocioAtivo,
        }
      })
    },
    [salvar]
  )

  const duplicarNegocio = useCallback(
    (idAlvo) => {
      salvar((atual) => {
        const original = atual.negocios.find((ng) => ng.id === idAlvo)
        if (!original) return atual
        // Clone profundo por JSON: os dados sao puramente serializaveis.
        const copia = JSON.parse(JSON.stringify(original))
        copia.id = novoId('ng')
        copia.nome = `${original.nome} (cópia)`
        copia.criadoEm = new Date().toISOString()
        return { ...atual, negocios: [...atual.negocios, copia], negocioAtivo: copia.id }
      })
    },
    [salvar]
  )

  const selecionarNegocio = useCallback(
    (idAlvo) => salvar((atual) => ({ ...atual, negocioAtivo: idAlvo })),
    [salvar]
  )

  /* --- CRUD nas colecoes do negocio ativo --- */

  const adicionarItem = useCallback(
    (colecao, item) => {
      atualizarNegocio((ng) => ({ ...ng, [colecao]: [...(ng[colecao] || []), item] }))
      return item
    },
    [atualizarNegocio]
  )

  const atualizarItem = useCallback(
    (colecao, idAlvo, patch) => {
      atualizarNegocio((ng) => ({
        ...ng,
        [colecao]: (ng[colecao] || []).map((i) =>
          i.id === idAlvo ? (typeof patch === 'function' ? patch(i) : { ...i, ...patch }) : i
        ),
      }))
    },
    [atualizarNegocio]
  )

  const removerItem = useCallback(
    (colecao, idAlvo) => {
      atualizarNegocio((ng) => ({
        ...ng,
        [colecao]: (ng[colecao] || []).filter((i) => i.id !== idAlvo),
      }))
    },
    [atualizarNegocio]
  )

  const atualizarConfig = useCallback(
    (patch) => atualizarNegocio((ng) => ({ ...ng, config: { ...ng.config, ...patch } })),
    [atualizarNegocio]
  )

  return {
    estado,
    negocio,
    negocios: estado.negocios,
    salvar,
    atualizarNegocio,
    adicionarNegocio,
    removerNegocio,
    duplicarNegocio,
    selecionarNegocio,
    adicionarItem,
    atualizarItem,
    removerItem,
    atualizarConfig,
  }
}

/* --------------------------------------------------------------------------
   Historico
   -------------------------------------------------------------------------- */

/**
 * Guarda a mudanca de preco de um insumo. So registra quando o preco por
 * unidade realmente muda: corrigir o nome do fornecedor nao vira historico.
 */
export function registrarPreco(insumo, custoBaseNovo) {
  const ultimo = insumo.historicoPreco?.[insumo.historicoPreco.length - 1]
  if (ultimo && Math.abs((ultimo.custoBase ?? 0) - (custoBaseNovo ?? 0)) < 1e-9) {
    return insumo.historicoPreco || []
  }
  return [
    ...(insumo.historicoPreco || []),
    {
      data: new Date().toISOString(),
      preco: insumo.compra?.preco ?? null,
      quantidade: insumo.compra?.quantidade ?? null,
      unidade: insumo.compra?.unidade ?? null,
      custoBase: custoBaseNovo,
    },
  ].slice(-60) // guarda o suficiente para ver a tendencia, sem inchar o storage
}

/** Snapshot datado do calculo de um produto, para comparar versoes depois. */
export function novoSnapshot(produto, resumo) {
  return {
    id: novoId('sn'),
    data: new Date().toISOString(),
    produtoId: produto.id,
    produtoNome: produto.nome,
    custoUnitario: resumo.custoUnitario,
    custoLote: resumo.calculo.totais.custoTotal,
    custoDireto: resumo.calculo.totais.custoDireto,
    rateioFixos: resumo.calculo.totais.rateioFixos,
    rendimento: resumo.calculo.totais.rendimento,
    preco: resumo.preco,
    lucroUnidade: resumo.lucroUnidade,
    margemPct: resumo.margemPct,
  }
}
