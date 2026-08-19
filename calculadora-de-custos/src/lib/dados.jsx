/* ==========================================================================
   Estado da aplicacao

   Mantem o mesmo contrato que as telas ja usavam quando os dados viviam no
   navegador — `negocio`, `adicionarItem`, `atualizarItem`, `removerItem`,
   `atualizarConfig` — e troca o que esta por baixo: agora e o Postgres.

   Duas coisas mudam de comportamento, e as duas estao aqui:

   1. A tela continua respondendo na hora. O estado local e alterado
      imediatamente e a gravacao sai depois; se ela falhar, o cabecalho avisa.
   2. A gravacao sai agrupada, ~600 ms depois da ultima tecla, uma requisicao
      por linha alterada. Sem isso, escrever "Farinha de trigo" mandaria
      dezessete gravacoes.
   ========================================================================== */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import * as api from './api.js'
import { supabase } from './supabase.js'
import { useSessao } from './auth.jsx'

const ESPERA_MS = 600
const LEMBRAR_NEGOCIO = 'custos:negocio-ativo'

const Contexto = createContext(null)

/* --------------------------------------------------------------------------
   Fabricas — todo registro nasce completo, para a interface nunca precisar
   testar se um campo existe.
   -------------------------------------------------------------------------- */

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
    id: api.novoId(),
    nome: '',
    categoria: 'materia-prima',
    fornecedor: '',
    perdaPct: 0,
    historicoPreco: [],
    ...patch,
    compra: { quantidade: null, unidade: 'kg', preco: null, ...(patch.compra || {}) },
  }
}

export function novaPessoa(patch = {}) {
  return {
    id: api.novoId(),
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
  return { id: api.novoId(), nome: '', potenciaKw: null, manutencaoHora: 0, ...patch }
}

export function novoCustoFixo(patch = {}) {
  return { id: api.novoId(), nome: '', categoria: 'estrutura', valorMensal: null, ...patch }
}

export function novoProduto(patch = {}) {
  return {
    id: api.novoId(),
    nome: 'Novo produto',
    tipo: 'produto',
    categoria: '',
    ...patch,
    rendimento: { quantidade: 1, unidade: 'un', descricao: '', ...(patch.rendimento || {}) },
    tempo: { ativoMin: 0, esperaMin: 0, ...(patch.tempo || {}) },
    itens: patch.itens || [],
    precificacao: {
      modo: 'margem',
      margemAlvoPct: null, // null = usa a margem padrão do negócio
      precoPraticado: null,
      taxas: null, // null = usa as taxas padrão do negócio
      arredondar: 'nenhum',
      ...(patch.precificacao || {}),
    },
  }
}

export function novoItem(tipo, patch = {}) {
  const base = { id: api.novoId(), tipo }
  if (tipo === 'maodeobra' || tipo === 'maquina') {
    return { ...base, refId: null, minutos: null, ...patch }
  }
  if (tipo === 'avulso') {
    return { ...base, nome: '', valor: null, por: 'lote', ...patch }
  }
  if (tipo === 'embalagem') {
    return { ...base, refId: null, quantidade: 1, unidade: 'un', por: 'unidade', ...patch }
  }
  return { ...base, refId: null, quantidade: null, unidade: 'g', por: 'lote', ...patch }
}

/**
 * Guarda a mudança de preço de um insumo. Só registra quando o custo por
 * unidade realmente muda: corrigir o nome do fornecedor não vira histórico.
 */
export function precisaRegistrarPreco(insumo, custoBaseNovo) {
  const ultimo = insumo.historicoPreco?.[insumo.historicoPreco.length - 1]
  if (!Number.isFinite(custoBaseNovo)) return false
  if (ultimo && Math.abs((ultimo.custoBase ?? 0) - custoBaseNovo) < 1e-9) return false
  return true
}

export function novoSnapshot(produto, resumo) {
  return {
    id: api.novoId(),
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

/* --------------------------------------------------------------------------
   Provedor
   -------------------------------------------------------------------------- */

export function ProvedorDeDados({ children }) {
  const { usuario } = useSessao()

  const [negocios, setNegocios] = useState([])
  const [negocioId, setNegocioId] = useState(
    () => window.localStorage.getItem(LEMBRAR_NEGOCIO) || null
  )
  const [conteudo, setConteudo] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [gravacao, setGravacao] = useState('salvo') // salvo | salvando | erro

  // Gravações ainda não enviadas, por linha. A chave é `colecao:id`.
  const pendentes = useRef(new Map())
  const timers = useRef(new Map())
  const emVoo = useRef(0)

  /* ---------------------------------------------------- carga inicial */

  const carregarLista = useCallback(async () => {
    try {
      const lista = await api.listarNegocios()
      setNegocios(lista)
      setNegocioId((atual) => {
        if (atual && lista.some((ng) => ng.id === atual)) return atual
        return lista[0]?.id ?? null
      })
      return lista
    } catch (e) {
      setErro(e.message)
      return []
    }
  }, [])

  useEffect(() => {
    if (!usuario) {
      setNegocios([])
      setConteudo(null)
      setCarregando(false)
      return
    }
    setCarregando(true)
    carregarLista().finally(() => setCarregando(false))
  }, [usuario?.id, carregarLista])

  useEffect(() => {
    if (negocioId) window.localStorage.setItem(LEMBRAR_NEGOCIO, negocioId)
  }, [negocioId])

  const carregarConteudo = useCallback(async (id) => {
    if (!id) {
      setConteudo(null)
      return
    }
    try {
      setConteudo(await api.carregarNegocio(id))
    } catch (e) {
      setErro(e.message)
    }
  }, [])

  useEffect(() => {
    if (!usuario || !negocioId) {
      setConteudo(null)
      return
    }
    setConteudo(null)
    carregarConteudo(negocioId)
  }, [usuario?.id, negocioId, carregarConteudo])

  /* -------------------------------------------------------- tempo real */

  useEffect(() => {
    if (!supabase || !negocioId) return undefined

    let timer = null
    const canal = supabase
      .channel(`negocio:${negocioId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', filter: `negocio_id=eq.${negocioId}` },
        () => {
          // Enquanto houver coisa minha para gravar, recarregar sobrescreveria
          // o que ainda está sendo digitado. Espera a fila esvaziar.
          if (pendentes.current.size > 0) return
          clearTimeout(timer)
          timer = setTimeout(() => carregarConteudo(negocioId), 800)
        }
      )
      .subscribe()

    return () => {
      clearTimeout(timer)
      supabase.removeChannel(canal)
    }
  }, [negocioId, carregarConteudo])

  /* ------------------------------------------------------ fila de escrita */

  const enviar = useCallback(async (chave) => {
    const tarefa = pendentes.current.get(chave)
    if (!tarefa) return
    pendentes.current.delete(chave)
    timers.current.delete(chave)

    emVoo.current += 1
    setGravacao('salvando')
    try {
      await tarefa.executar()
      if (emVoo.current <= 1 && pendentes.current.size === 0) setGravacao('salvo')
    } catch (e) {
      console.error('Falha ao gravar:', e)
      setGravacao('erro')
      setErro(e.message)
    } finally {
      emVoo.current -= 1
    }
  }, [])

  const agendar = useCallback(
    (chave, executar) => {
      pendentes.current.set(chave, { executar })
      setGravacao('salvando')
      clearTimeout(timers.current.get(chave))
      timers.current.set(chave, setTimeout(() => enviar(chave), ESPERA_MS))
    },
    [enviar]
  )

  /** Manda tudo o que está na fila agora — ao trocar de negócio ou sair. */
  const descarregar = useCallback(() => {
    Array.from(pendentes.current.keys()).forEach((chave) => {
      clearTimeout(timers.current.get(chave))
      enviar(chave)
    })
  }, [enviar])

  useEffect(() => {
    const aoSair = () => descarregar()
    window.addEventListener('beforeunload', aoSair)
    document.addEventListener('visibilitychange', aoSair)
    return () => {
      window.removeEventListener('beforeunload', aoSair)
      document.removeEventListener('visibilitychange', aoSair)
      descarregar()
    }
  }, [descarregar])

  /* ------------------------------------------------------------ leitura */

  const meta = useMemo(
    () => negocios.find((ng) => ng.id === negocioId) || null,
    [negocios, negocioId]
  )

  const negocio = useMemo(() => {
    if (!meta) return null
    return {
      ...meta,
      config: { ...configPadrao(), ...(meta.config || {}) },
      insumos: conteudo?.insumos || [],
      pessoas: conteudo?.pessoas || [],
      maquinas: conteudo?.maquinas || [],
      custosFixos: conteudo?.custosFixos || [],
      produtos: conteudo?.produtos || [],
      historico: conteudo?.historico || [],
    }
  }, [meta, conteudo])

  const papel = meta?.papel || 'leitor'
  const podeEditar = papel === 'dono' || papel === 'editor'

  /* ------------------------------------------------------------ escrita */

  const adicionarItem = useCallback(
    (colecao, item) => {
      if (!negocioId || !podeEditar) return item
      setConteudo((c) => ({ ...c, [colecao]: [...(c?.[colecao] || []), item] }))
      agendar(`${colecao}:${item.id}:novo`, () =>
        api.inserirItem(colecao, negocioId, item)
      )
      return item
    },
    [negocioId, podeEditar, agendar]
  )

  const atualizarItem = useCallback(
    (colecao, id, patch) => {
      if (!negocioId || !podeEditar) return
      let atualizado = null
      setConteudo((c) => {
        const lista = (c?.[colecao] || []).map((i) => {
          if (i.id !== id) return i
          atualizado = typeof patch === 'function' ? patch(i) : { ...i, ...patch }
          return atualizado
        })
        return { ...c, [colecao]: lista }
      })

      // Patch em objeto grava só os campos tocados; patch em função mexe em
      // campos aninhados, e aí a linha inteira é reenviada.
      agendar(`${colecao}:${id}`, () =>
        api.atualizarItemNoBanco(
          colecao,
          id,
          typeof patch === 'function' ? atualizado : patch
        )
      )
    },
    [negocioId, podeEditar, agendar]
  )

  const removerItem = useCallback(
    (colecao, id) => {
      if (!negocioId || !podeEditar) return
      setConteudo((c) => ({
        ...c,
        [colecao]: (c?.[colecao] || []).filter((i) => i.id !== id),
      }))
      // Apagar não espera: some da tela e some do banco na mesma hora.
      clearTimeout(timers.current.get(`${colecao}:${id}`))
      pendentes.current.delete(`${colecao}:${id}`)
      agendar(`${colecao}:${id}:apagar`, () => api.apagarItem(colecao, id))
    },
    [negocioId, podeEditar, agendar]
  )

  const atualizarConfig = useCallback(
    (patch) => {
      if (!negocioId || !podeEditar) return
      let proxima = null
      setNegocios((lista) =>
        lista.map((ng) => {
          if (ng.id !== negocioId) return ng
          proxima = { ...configPadrao(), ...(ng.config || {}), ...patch }
          return { ...ng, config: proxima }
        })
      )
      agendar(`negocio:${negocioId}:config`, () =>
        api.salvarNegocio(negocioId, { config: proxima })
      )
    },
    [negocioId, podeEditar, agendar]
  )

  const renomearNegocio = useCallback(
    (id, nome) => {
      setNegocios((lista) => lista.map((ng) => (ng.id === id ? { ...ng, nome } : ng)))
      agendar(`negocio:${id}:nome`, () => api.salvarNegocio(id, { nome }))
    },
    [agendar]
  )

  /* ------------------------------------------------- negocios: criar etc */

  const criarNegocioDoModelo = useCallback(
    async (modelo, nome) => {
      const criado = await api.criarNegocio({
        nome: nome || modelo.nome,
        segmento: modelo.segmento || 'generico',
        config: { ...configPadrao(), ...(modelo.config || {}) },
      })

      const semeado = semear(modelo)
      await Promise.all([
        api.inserirVarios('insumos', criado.id, semeado.insumos),
        api.inserirVarios('pessoas', criado.id, semeado.pessoas),
        api.inserirVarios('maquinas', criado.id, semeado.maquinas),
        api.inserirVarios('custosFixos', criado.id, semeado.custosFixos),
      ])
      // Produtos por último: eles apontam para insumos e para outras receitas.
      await api.inserirVarios('produtos', criado.id, semeado.produtos)

      await carregarLista()
      setNegocioId(criado.id)
      return criado
    },
    [carregarLista]
  )

  const duplicarNegocio = useCallback(
    async (id) => {
      const original = negocios.find((ng) => ng.id === id)
      if (!original) return null
      const dados = await api.carregarNegocio(id)
      const copia = await api.criarNegocio({
        nome: `${original.nome} (cópia)`,
        segmento: original.segmento,
        config: original.config,
      })
      const semeado = semear({ ...dados, segmento: original.segmento })
      await Promise.all([
        api.inserirVarios('insumos', copia.id, semeado.insumos),
        api.inserirVarios('pessoas', copia.id, semeado.pessoas),
        api.inserirVarios('maquinas', copia.id, semeado.maquinas),
        api.inserirVarios('custosFixos', copia.id, semeado.custosFixos),
      ])
      await api.inserirVarios('produtos', copia.id, semeado.produtos)
      await carregarLista()
      setNegocioId(copia.id)
      return copia
    },
    [negocios, carregarLista]
  )

  const removerNegocio = useCallback(
    async (id) => {
      await api.apagarNegocio(id)
      const lista = await carregarLista()
      if (id === negocioId) setNegocioId(lista[0]?.id ?? null)
    },
    [carregarLista, negocioId]
  )

  const selecionarNegocio = useCallback(
    (id) => {
      descarregar()
      setNegocioId(id)
    },
    [descarregar]
  )

  /* ------------------------------------------------------------ historico */

  const registrarPrecoInsumo = useCallback(
    async (insumo, custoBase) => {
      if (!negocioId || !podeEditar) return
      if (!precisaRegistrarPreco(insumo, custoBase)) return
      const registro = {
        data: new Date().toISOString(),
        preco: insumo.compra?.preco ?? null,
        quantidade: insumo.compra?.quantidade ?? null,
        unidade: insumo.compra?.unidade ?? null,
        custoBase,
      }
      setConteudo((c) => ({
        ...c,
        insumos: (c?.insumos || []).map((i) =>
          i.id === insumo.id
            ? { ...i, historicoPreco: [...(i.historicoPreco || []), registro] }
            : i
        ),
      }))
      try {
        await api.registrarPrecoNoBanco(negocioId, insumo.id, registro)
      } catch (e) {
        console.warn('Não foi possível registrar o preço:', e.message)
      }
    },
    [negocioId, podeEditar]
  )

  const registrarSnapshot = useCallback(
    async (produto, resumo) => {
      if (!negocioId || !podeEditar) return
      const snapshot = novoSnapshot(produto, resumo)
      setConteudo((c) => ({ ...c, historico: [...(c?.historico || []), snapshot] }))
      await api.salvarSnapshot(negocioId, snapshot)
    },
    [negocioId, podeEditar]
  )

  const limparHistorico = useCallback(async () => {
    if (!negocioId || !podeEditar) return
    setConteudo((c) => ({ ...c, historico: [] }))
    await api.limparSnapshots(negocioId)
  }, [negocioId, podeEditar])

  const valor = {
    negocios,
    negocio,
    negocioId,
    papel,
    podeEditar,
    carregando,
    erro,
    limparErro: () => setErro(null),
    gravacao,
    recarregar: () => carregarConteudo(negocioId),
    selecionarNegocio,
    criarNegocioDoModelo,
    duplicarNegocio,
    removerNegocio,
    renomearNegocio,
    adicionarItem,
    atualizarItem,
    removerItem,
    atualizarConfig,
    registrarPrecoInsumo,
    registrarSnapshot,
    limparHistorico,
  }

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useDados() {
  const contexto = useContext(Contexto)
  if (!contexto) throw new Error('useDados precisa estar dentro de ProvedorDeDados.')
  return contexto
}

/* --------------------------------------------------------------------------
   Semear um negocio
   -------------------------------------------------------------------------- */

/**
 * Prepara os registros de um modelo (ou de uma cópia) para nascerem no banco.
 *
 * Os ids do modelo são legíveis — 'in-farinha', 'pr-pao-frances' — mas as
 * colunas são uuid, então todos precisam ser trocados. E como a ficha técnica
 * aponta para insumos e para outras receitas, a troca tem de alcançar também
 * os `refId` de dentro dos itens: sem isso, a fornada de pão francês nasceria
 * apontando para insumos que não existem.
 */
function semear(modelo) {
  const mapa = new Map()
  const traduzir = (idAntigo) => {
    if (!idAntigo) return null
    if (!mapa.has(idAntigo)) mapa.set(idAntigo, api.novoId())
    return mapa.get(idAntigo)
  }

  const insumos = (modelo.insumos || []).map((i) => novoInsumo({ ...i, id: traduzir(i.id) }))
  const pessoas = (modelo.pessoas || []).map((p) => novaPessoa({ ...p, id: traduzir(p.id) }))
  const maquinas = (modelo.maquinas || []).map((m) => novaMaquina({ ...m, id: traduzir(m.id) }))
  const custosFixos = (modelo.custosFixos || []).map((c) =>
    novoCustoFixo({ ...c, id: traduzir(c.id) })
  )
  // Os produtos são traduzidos antes dos itens para que uma sub-receita citada
  // por outra já tenha id novo quando for referenciada.
  const produtos = (modelo.produtos || []).map((p) => ({ ...p, id: traduzir(p.id) }))

  return {
    insumos,
    pessoas,
    maquinas,
    custosFixos,
    produtos: produtos.map((p) =>
      novoProduto({
        ...p,
        itens: (p.itens || []).map((item) =>
          novoItem(item.tipo, {
            ...item,
            id: api.novoId(),
            refId: item.refId ? traduzir(item.refId) : null,
          })
        ),
      })
    ),
  }
}
