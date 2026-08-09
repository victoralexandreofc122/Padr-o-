import { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDados, novoItem, novoSnapshot } from '../lib/dados.js'
import { resumoProduto } from '../lib/custos.js'
import { baseDe, rotuloUnidade } from '../lib/unidades.js'
import { duracao, moedaFina } from '../lib/numero.js'
import { moeda, num, pct } from '../../src/lib/format.js'
import {
  BotaoApagar,
  CampoNum,
  CampoTexto,
  Campo,
  Indicador,
  SelectUnidade,
} from '../components/Campos.jsx'
import { IconMais, IconSetaEsq } from '../../src/components/Icons.jsx'

const GRUPOS = [
  { tipo: 'insumo', rotulo: 'Matéria-prima', cor: 'var(--series-1)' },
  { tipo: 'receita', rotulo: 'Sub-receita', cor: 'var(--series-6)' },
  { tipo: 'embalagem', rotulo: 'Embalagem', cor: 'var(--series-2)' },
  { tipo: 'maodeobra', rotulo: 'Mão de obra', cor: 'var(--series-3)' },
  { tipo: 'maquina', rotulo: 'Máquina e energia', cor: 'var(--series-4)' },
  { tipo: 'avulso', rotulo: 'Custo avulso', cor: 'var(--series-5)' },
]

const ARREDONDAMENTOS = ['nenhum', '0,05', '0,10', '0,50', '1,00', '0,90']

export default function Produto() {
  const { produtoId } = useParams()
  const navigate = useNavigate()
  const { negocio, atualizarItem, removerItem, atualizarNegocio } = useDados()

  const produto = (negocio?.produtos || []).find((p) => p.id === produtoId) || null
  const resumo = useMemo(
    () => (produto ? resumoProduto(produto, negocio) : null),
    [produto, negocio]
  )

  if (!negocio) return null
  if (!produto) {
    return (
      <div className="empty">
        <strong>Produto não encontrado</strong>
        <p className="muted">Ele pode ter sido apagado.</p>
        <Link className="btn btn-primary btn-sm" to="/produtos">
          Voltar para os produtos
        </Link>
      </div>
    )
  }

  const editar = (patch) =>
    atualizarItem('produtos', produto.id, (p) => ({
      ...p,
      ...patch,
      atualizadoEm: new Date().toISOString(),
    }))

  const editarAninhado = (campo, patch) =>
    atualizarItem('produtos', produto.id, (p) => ({
      ...p,
      [campo]: { ...p[campo], ...patch },
      atualizadoEm: new Date().toISOString(),
    }))

  const editarItem = (itemId, patch) =>
    atualizarItem('produtos', produto.id, (p) => ({
      ...p,
      itens: p.itens.map((i) => (i.id === itemId ? { ...i, ...patch } : i)),
      atualizadoEm: new Date().toISOString(),
    }))

  const adicionarLinha = (tipo) =>
    atualizarItem('produtos', produto.id, (p) => ({
      ...p,
      itens: [...p.itens, novoItem(tipo)],
    }))

  const removerLinha = (itemId) =>
    atualizarItem('produtos', produto.id, (p) => ({
      ...p,
      itens: p.itens.filter((i) => i.id !== itemId),
    }))

  function registrarCalculo() {
    atualizarNegocio((ng) => ({
      ...ng,
      historico: [...(ng.historico || []), novoSnapshot(produto, resumo)].slice(-200),
    }))
  }

  const t = resumo.calculo.totais

  return (
    <div>
      <div className="page-head">
        <Link to="/produtos" className="btn btn-ghost btn-sm" style={{ marginBottom: 'var(--sp-3)' }}>
          <IconSetaEsq width="15" height="15" /> Produtos
        </Link>
        <input
          className="titulo-editavel"
          value={produto.nome}
          onChange={(e) => editar({ nome: e.target.value })}
          placeholder="Nome do produto"
          style={{
            fontSize: 'var(--fs-2xl)',
            fontWeight: 800,
            padding: '0.25rem 0.5rem',
            marginBottom: 'var(--sp-3)',
          }}
        />
        <div className="row">
          <select value={produto.tipo} onChange={(e) => editar({ tipo: e.target.value })} style={{ margin: 0, width: '11rem' }}>
            <option value="produto">Produto / produção</option>
            <option value="servico">Serviço</option>
          </select>
          <CampoTexto
            valor={produto.categoria}
            aoMudar={(v) => editar({ categoria: v })}
            placeholder="Categoria (opcional)"
            style={{ margin: 0, width: '12rem' }}
          />
        </div>
      </div>

      <div className="ficha">
        {/* ------------------------------------------------ coluna da ficha */}
        <div className="stack-lg">
          <div className="card">
            <h2 className="card-title">Rendimento e tempo</h2>
            <div className="field-row">
              <Campo rotulo="Este lote rende" id="rend-qtd">
                <div className="row" style={{ gap: 'var(--sp-2)', flexWrap: 'nowrap' }}>
                  <CampoNum
                    id="rend-qtd"
                    valor={produto.rendimento?.quantidade}
                    aoMudar={(v) => editarAninhado('rendimento', { quantidade: v })}
                    largura="5.5rem"
                    alinhar="left"
                  />
                  <SelectUnidade
                    valor={produto.rendimento?.unidade}
                    aoMudar={(v) => editarAninhado('rendimento', { unidade: v })}
                    style={{ margin: 0, width: '7rem' }}
                  />
                </div>
              </Campo>

              <Campo rotulo="Descrição do rendimento" id="rend-desc" dica="Ex.: pães de 50 g">
                <CampoTexto
                  id="rend-desc"
                  valor={produto.rendimento?.descricao}
                  aoMudar={(v) => editarAninhado('rendimento', { descricao: v })}
                  placeholder="opcional"
                />
              </Campo>

              <Campo
                rotulo="Tempo de trabalho ativo"
                id="tempo-ativo"
                dica="Só o tempo com gente trabalhando. É ele que puxa o rateio do custo fixo."
              >
                <CampoNum
                  id="tempo-ativo"
                  valor={produto.tempo?.ativoMin}
                  aoMudar={(v) => editarAninhado('tempo', { ativoMin: v })}
                  sufixo="min"
                  largura="5rem"
                  alinhar="left"
                />
              </Campo>

              <Campo
                rotulo="Tempo de espera"
                id="tempo-espera"
                dica="Fermentação, descanso, cura, secagem, cliente respondendo. Ocupa o dia, mas não custa mão de obra."
              >
                <CampoNum
                  id="tempo-espera"
                  valor={produto.tempo?.esperaMin}
                  aoMudar={(v) => editarAninhado('tempo', { esperaMin: v })}
                  sufixo="min"
                  largura="5rem"
                  alinhar="left"
                />
              </Campo>
            </div>

            <p className="muted small" style={{ marginBottom: 0 }}>
              Ciclo total: {duracao((produto.tempo?.ativoMin || 0) + (produto.tempo?.esperaMin || 0))} —{' '}
              {duracao(produto.tempo?.ativoMin || 0)} de trabalho e{' '}
              {duracao(produto.tempo?.esperaMin || 0)} de espera.
            </p>
          </div>

          <div className="card">
            <div className="row-between" style={{ marginBottom: 'var(--sp-3)' }}>
              <h2 className="card-title" style={{ margin: 0 }}>
                O que entra neste lote
              </h2>
            </div>

            <div className="row" style={{ marginBottom: 'var(--sp-4)' }}>
              {GRUPOS.map((g) => (
                <button
                  key={g.tipo}
                  className="btn btn-ghost btn-sm"
                  onClick={() => adicionarLinha(g.tipo)}
                >
                  <IconMais width="14" height="14" /> {g.rotulo}
                </button>
              ))}
            </div>

            {produto.itens.length === 0 ? (
              <div className="empty">
                <strong>A ficha está vazia</strong>
                <p className="muted" style={{ marginBottom: 0 }}>
                  Adicione a matéria-prima, a embalagem, quem trabalhou e quais
                  equipamentos ficaram ligados.
                </p>
              </div>
            ) : (
              <div className="table-wrap">
                <table className="tabela-edit">
                  <thead>
                    <tr>
                      <th>Tipo</th>
                      <th>Item</th>
                      <th className="num">Quantidade</th>
                      <th>Cobrar</th>
                      <th className="num">Custo no lote</th>
                      <th className="col-acao" />
                    </tr>
                  </thead>
                  <tbody>
                    {produto.itens.map((item, indice) => (
                      <LinhaItem
                        key={item.id}
                        item={item}
                        linha={resumo.calculo.linhas[indice]}
                        negocio={negocio}
                        produto={produto}
                        aoEditar={(patch) => editarItem(item.id, patch)}
                        aoRemover={() => removerLinha(item.id)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {resumo.calculo.avisos.length > 0 && (
            <div className="callout callout-warn">
              <div className="callout-title">Atenção</div>
              <ul style={{ marginBottom: 0 }}>
                {resumo.calculo.avisos.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* --------------------------------------------- coluna do resultado */}
        <div className="ficha-resultado stack">
          <div className="card">
            <h2 className="card-title">Custo</h2>

            <Composicao totais={t} />

            <table style={{ marginTop: 'var(--sp-4)' }}>
              <tbody>
                <LinhaCusto rotulo="Matéria-prima" valor={t.insumos} />
                {t.subReceitas > 0 && <LinhaCusto rotulo="Sub-receitas" valor={t.subReceitas} />}
                <LinhaCusto rotulo="Embalagem" valor={t.embalagens} />
                <LinhaCusto rotulo="Mão de obra" valor={t.maoDeObra} />
                <LinhaCusto rotulo="Máquina e energia" valor={t.maquinas} />
                {t.avulsos > 0 && <LinhaCusto rotulo="Custos avulsos" valor={t.avulsos} />}
                <LinhaCusto rotulo="Custo direto" valor={t.custoDireto} forte />
                <LinhaCusto rotulo="Rateio do custo fixo" valor={t.rateioFixos} />
                <LinhaCusto rotulo="Custo total do lote" valor={t.custoTotal} forte />
              </tbody>
            </table>

            <div className="stat-tile destaque" style={{ marginTop: 'var(--sp-4)' }}>
              <div className="stat-rotulo">
                Custo por unidade{' '}
                {t.rendimento ? `(${num(t.rendimento)} ${rotuloUnidade(t.unidadeRendimento)})` : ''}
              </div>
              <div className="stat-valor">{moedaFina(t.custoUnitario)}</div>
              <div className="stat-dica">
                {t.horasAtivas > 0
                  ? `${duracao(t.horasAtivas * 60)} de trabalho — ${moeda(t.custoPorHoraAtiva)} por hora de produção`
                  : 'sem tempo de trabalho lançado'}
              </div>
            </div>
          </div>

          <PainelPreco
            produto={produto}
            negocio={negocio}
            resumo={resumo}
            editarAninhado={editarAninhado}
          />

          <div className="card">
            <div className="stack-sm">
              <button className="btn btn-primary btn-block" onClick={registrarCalculo}>
                Registrar este cálculo
              </button>
              <p className="muted small" style={{ margin: 0 }}>
                Guarda uma foto datada do custo e do preço de hoje, para você comparar
                depois em <Link to="/historico">Histórico</Link>.
              </p>
              <div className="divider" />
              <BotaoApagar
                rotulo="Apagar este produto"
                aoConfirmar={() => {
                  removerItem('produtos', produto.id)
                  navigate('/produtos')
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================ linha da ficha */

function LinhaItem({ item, linha, negocio, produto, aoEditar, aoRemover }) {
  const grupo = GRUPOS.find((g) => g.tipo === item.tipo) || GRUPOS[0]
  const erro = linha?.erro

  const opcoes =
    item.tipo === 'insumo'
      ? (negocio.insumos || []).filter((i) => i.categoria !== 'embalagem')
      : item.tipo === 'embalagem'
        ? (negocio.insumos || []).filter((i) => i.categoria === 'embalagem')
        : item.tipo === 'receita'
          ? (negocio.produtos || []).filter((p) => p.id !== produto.id)
          : item.tipo === 'maodeobra'
            ? negocio.pessoas || []
            : item.tipo === 'maquina'
              ? negocio.maquinas || []
              : []

  /** Ao trocar o item referenciado, a unidade acompanha a família dele. */
  function trocarRef(refId) {
    if (item.tipo === 'insumo' || item.tipo === 'embalagem') {
      const insumo = (negocio.insumos || []).find((i) => i.id === refId)
      const base = baseDe(insumo?.compra?.unidade)
      aoEditar({ refId, unidade: base || item.unidade })
      return
    }
    if (item.tipo === 'receita') {
      const sub = (negocio.produtos || []).find((p) => p.id === refId)
      aoEditar({ refId, unidade: sub?.rendimento?.unidade || item.unidade })
      return
    }
    aoEditar({ refId })
  }

  const familia =
    item.tipo === 'receita'
      ? (negocio.produtos || []).find((p) => p.id === item.refId)?.rendimento?.unidade
      : (negocio.insumos || []).find((i) => i.id === item.refId)?.compra?.unidade

  return (
    <tr className={erro ? 'linha-erro' : undefined}>
      <td>
        <span className="tag" style={{ borderColor: grupo.cor, color: grupo.cor }}>
          {grupo.rotulo}
        </span>
      </td>

      <td style={{ minWidth: '11rem' }}>
        {item.tipo === 'avulso' ? (
          <CampoTexto
            valor={item.nome}
            aoMudar={(v) => aoEditar({ nome: v })}
            placeholder="Ex.: frete da entrega"
            style={{ width: '100%' }}
          />
        ) : (
          <select
            value={item.refId || ''}
            onChange={(e) => trocarRef(e.target.value)}
            style={{ width: '100%' }}
          >
            <option value="">Escolha…</option>
            {opcoes.map((o) => (
              <option key={o.id} value={o.id}>
                {o.nome || '(sem nome)'}
              </option>
            ))}
          </select>
        )}
        {erro && <span className="msg-erro">{erro}</span>}
      </td>

      <td className="col-num">
        {item.tipo === 'maodeobra' || item.tipo === 'maquina' ? (
          <CampoNum
            valor={item.minutos}
            aoMudar={(v) => aoEditar({ minutos: v })}
            sufixo="min"
            largura="4.5rem"
          />
        ) : item.tipo === 'avulso' ? (
          <CampoNum
            valor={item.valor}
            aoMudar={(v) => aoEditar({ valor: v })}
            prefixo="R$"
            largura="5rem"
          />
        ) : (
          <div className="row" style={{ gap: '0.35rem', flexWrap: 'nowrap', justifyContent: 'flex-end' }}>
            <CampoNum
              valor={item.quantidade}
              aoMudar={(v) => aoEditar({ quantidade: v })}
              largura="4.5rem"
            />
            <SelectUnidade
              valor={item.unidade}
              aoMudar={(v) => aoEditar({ unidade: v })}
              familiaDe={familia}
              style={{ width: '5.5rem' }}
            />
          </div>
        )}
      </td>

      <td>
        {item.tipo === 'insumo' || item.tipo === 'embalagem' || item.tipo === 'avulso' ? (
          <select
            value={item.por || 'lote'}
            onChange={(e) => aoEditar({ por: e.target.value })}
            style={{ width: '8rem' }}
          >
            <option value="lote">no lote</option>
            <option value="unidade">por unidade</option>
          </select>
        ) : (
          <span className="muted small">no lote</span>
        )}
      </td>

      <td className="num forte">
        {linha && !erro ? moedaFina(linha.custoLote) : <span className="muted">—</span>}
      </td>

      <td className="col-acao">
        <button className="btn btn-ghost btn-sm" onClick={aoRemover} title="Remover linha">
          ✕
        </button>
      </td>
    </tr>
  )
}

function LinhaCusto({ rotulo, valor, forte }) {
  return (
    <tr>
      <td style={{ borderBottom: 'none', padding: '0.3rem 0' }}>
        {forte ? <strong>{rotulo}</strong> : rotulo}
      </td>
      <td className="num" style={{ borderBottom: 'none', padding: '0.3rem 0' }}>
        {forte ? <strong>{moeda(valor)}</strong> : moeda(valor)}
      </td>
    </tr>
  )
}

function Composicao({ totais }) {
  const partes = [
    { rotulo: 'Matéria-prima', valor: totais.insumos + totais.subReceitas, cor: 'var(--series-1)' },
    { rotulo: 'Embalagem', valor: totais.embalagens, cor: 'var(--series-2)' },
    { rotulo: 'Mão de obra', valor: totais.maoDeObra, cor: 'var(--series-3)' },
    { rotulo: 'Máquina', valor: totais.maquinas, cor: 'var(--series-4)' },
    { rotulo: 'Avulsos', valor: totais.avulsos, cor: 'var(--series-5)' },
    { rotulo: 'Custo fixo', valor: totais.rateioFixos, cor: 'var(--series-6)' },
  ].filter((p) => p.valor > 0)

  const total = partes.reduce((s, p) => s + p.valor, 0)
  if (total <= 0) return null

  return (
    <div>
      <div className="barra-composicao">
        {partes.map((p) => (
          <div
            key={p.rotulo}
            className="barra-parte"
            style={{ width: `${(p.valor / total) * 100}%`, background: p.cor }}
            title={`${p.rotulo}: ${moeda(p.valor)}`}
          />
        ))}
      </div>
      <div className="legenda">
        {partes.map((p) => (
          <span key={p.rotulo}>
            <span className="legenda-cor" style={{ background: p.cor }} />
            {p.rotulo} {num((p.valor / total) * 100, 0)}%
          </span>
        ))}
      </div>
    </div>
  )
}

/* ============================================================ painel de preço */

function PainelPreco({ produto, negocio, resumo, editarAninhado }) {
  const p = produto.precificacao || {}
  const usandoPadrao = !p.taxas
  const taxas = resumo.taxas

  function personalizarTaxas() {
    editarAninhado('precificacao', {
      taxas: (negocio.config?.taxasPadrao || []).map((t) => ({ ...t })),
    })
  }

  function editarTaxa(indice, patch) {
    const proximas = taxas.map((t, i) => (i === indice ? { ...t, ...patch } : t))
    editarAninhado('precificacao', { taxas: proximas })
  }

  const semPreco = resumo.precoSugerido === null && p.modo !== 'preco'

  return (
    <div className="card">
      <h2 className="card-title">Preço de venda</h2>

      <div className="pill-nav">
        <button
          className="pill"
          aria-pressed={p.modo !== 'preco'}
          onClick={() => editarAninhado('precificacao', { modo: 'margem' })}
        >
          Quero esta margem
        </button>
        <button
          className="pill"
          aria-pressed={p.modo === 'preco'}
          onClick={() =>
            editarAninhado('precificacao', {
              modo: 'preco',
              precoPraticado: p.precoPraticado ?? resumo.precoSugerido ?? null,
            })
          }
        >
          Já vendo por
        </button>
      </div>

      {p.modo === 'preco' ? (
        <Campo rotulo="Preço praticado" id="preco-praticado">
          <CampoNum
            id="preco-praticado"
            valor={p.precoPraticado}
            aoMudar={(v) => editarAninhado('precificacao', { precoPraticado: v })}
            prefixo="R$"
            largura="7rem"
            alinhar="left"
          />
        </Campo>
      ) : (
        <div className="field-row">
          <Campo rotulo="Margem líquida desejada" id="margem-alvo">
            <CampoNum
              id="margem-alvo"
              valor={p.margemAlvoPct ?? negocio.config?.margemPadraoPct}
              aoMudar={(v) => editarAninhado('precificacao', { margemAlvoPct: v })}
              sufixo="%"
              largura="4.5rem"
              alinhar="left"
            />
          </Campo>
          <Campo rotulo="Arredondar para" id="arredondar">
            <select
              id="arredondar"
              value={p.arredondar || 'nenhum'}
              onChange={(e) => editarAninhado('precificacao', { arredondar: e.target.value })}
            >
              {ARREDONDAMENTOS.map((a) => (
                <option key={a} value={a}>
                  {a === 'nenhum' ? 'não arredondar' : a === '0,90' ? 'terminar em ,90' : `múltiplo de ${a}`}
                </option>
              ))}
            </select>
          </Campo>
        </div>
      )}

      {/* --- taxas sobre a venda --- */}
      <div className="divider" />
      <div className="row-between" style={{ marginBottom: 'var(--sp-2)' }}>
        <strong className="small">Taxas sobre o preço ({num(resumo.taxasPct, 2)}%)</strong>
        {usandoPadrao ? (
          <button className="btn btn-ghost btn-sm" onClick={personalizarTaxas}>
            Personalizar
          </button>
        ) : (
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => editarAninhado('precificacao', { taxas: null })}
          >
            Usar as padrão
          </button>
        )}
      </div>

      {usandoPadrao ? (
        <p className="muted small">
          Usando as taxas padrão do negócio:{' '}
          {taxas.length ? taxas.map((t) => `${t.nome} ${num(t.pct, 2)}%`).join(', ') : 'nenhuma'}.
        </p>
      ) : (
        <div className="stack-sm">
          {taxas.map((t, i) => (
            <div key={i} className="row" style={{ gap: 'var(--sp-2)', flexWrap: 'nowrap' }}>
              <CampoTexto
                valor={t.nome}
                aoMudar={(v) => editarTaxa(i, { nome: v })}
                placeholder="Ex.: Comissão do app"
                style={{ margin: 0, flex: 1 }}
              />
              <CampoNum valor={t.pct} aoMudar={(v) => editarTaxa(i, { pct: v })} sufixo="%" largura="4rem" />
              <button
                className="btn btn-ghost btn-sm"
                onClick={() =>
                  editarAninhado('precificacao', { taxas: taxas.filter((_, j) => j !== i) })
                }
                title="Remover taxa"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => editarAninhado('precificacao', { taxas: [...taxas, { nome: '', pct: null }] })}
          >
            <IconMais width="14" height="14" /> Nova taxa
          </button>
        </div>
      )}

      {/* --- resultado --- */}
      <div className="divider" />

      {semPreco ? (
        <div className="callout callout-danger" style={{ margin: 0 }}>
          <div className="callout-title">Sem preço possível</div>
          <p style={{ marginBottom: 0 }}>
            Margem desejada mais taxas somam {num(resumo.margemAlvo + resumo.taxasPct, 1)}% do
            preço. Como sobra menos de nada para o custo, nenhum preço fecha essa conta:
            reduza a margem, negocie as taxas ou baixe o custo.
          </p>
        </div>
      ) : (
        <>
          <div className="stat-tile destaque">
            <div className="stat-rotulo">
              {p.modo === 'preco' ? 'Preço praticado' : 'Preço sugerido'}
            </div>
            <div className="stat-valor">{moeda(resumo.preco)}</div>
            {p.modo === 'preco' && resumo.precoSugerido !== null && (
              <div className="stat-dica">
                Para a margem de {num(resumo.margemAlvo, 0)}% o preço seria{' '}
                {moeda(resumo.precoSugerido)}.
              </div>
            )}
          </div>

          <div className="grid grid-2" style={{ marginTop: 'var(--sp-3)' }}>
            <Indicador
              rotulo="Lucro por unidade"
              valor={moedaFina(resumo.lucroUnidade)}
              tom={resumo.lucroUnidade < 0 ? 'danger' : 'ok'}
            />
            <Indicador
              rotulo="Margem líquida"
              valor={resumo.margemPct === null ? '—' : pct(resumo.margemPct, 1)}
              tom={resumo.margemPct < 0 ? 'danger' : 'ok'}
            />
            <Indicador
              rotulo="Lucro do lote"
              valor={moeda(resumo.lucroLote)}
              dica={
                resumo.receitaLote !== null ? `receita de ${moeda(resumo.receitaLote)}` : undefined
              }
            />
            <Indicador
              rotulo="Lucro por hora"
              valor={resumo.lucroPorHora === null ? '—' : moeda(resumo.lucroPorHora)}
              dica="quanto a hora de produção devolve"
            />
          </div>

          <table style={{ marginTop: 'var(--sp-4)' }}>
            <tbody>
              <LinhaCusto rotulo="Preço" valor={resumo.preco} />
              <LinhaCusto rotulo={`− Taxas (${num(resumo.taxasPct, 2)}%)`} valor={-(resumo.taxasValor || 0)} />
              <LinhaCusto rotulo="− Custo por unidade" valor={-(resumo.custoUnitario || 0)} />
              <LinhaCusto rotulo="= Lucro" valor={resumo.lucroUnidade} forte />
            </tbody>
          </table>

          {resumo.markup !== null && (
            <p className="muted small" style={{ marginTop: 'var(--sp-3)', marginBottom: 0 }}>
              Markup de {num(resumo.markup, 2)}× sobre o custo. Somar “{num(resumo.margemAlvo, 0)}% por
              fora” daria {moeda((resumo.custoUnitario || 0) * (1 + resumo.margemAlvo / 100))} e uma
              margem real bem menor — as taxas saem do preço, não do custo.
            </p>
          )}
        </>
      )}
    </div>
  )
}
