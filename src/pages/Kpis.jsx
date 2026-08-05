import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CATEGORIAS_KPI, KPIS } from '../content/kpis.js'
import { PAINEIS, getPainel } from '../content/paineis.js'
import { KEYS, useStored } from '../lib/storage.js'
import { semaforo } from '../lib/scoring.js'
import { baixarCSV } from '../lib/csv.js'
import { moeda, num, parseNum, pct } from '../lib/format.js'
import * as calc from '../lib/calc.js'
import { PrintButton, PrintFoot, PrintHead } from '../components/Printable.jsx'
import { IconDownload } from '../components/Icons.jsx'

const ABAS = [
  { id: 'painel', rotulo: 'Meu painel' },
  { id: 'biblioteca', rotulo: 'Biblioteca de KPIs' },
  { id: 'calculadoras', rotulo: 'Calculadoras' },
]

export default function Kpis() {
  const { aba: abaUrl } = useParams()
  const navigate = useNavigate()
  const aba = ABAS.some((a) => a.id === abaUrl) ? abaUrl : 'painel'

  return (
    <div>
      <div className="page-head no-print" data-printable="false">
        <div className="page-eyebrow">Execução</div>
        <h1 className="page-title">Sistema de KPIs</h1>
        <p className="page-sub">
          Monte o painel do seu negócio com um modelo pronto, consulte a definição e
          as armadilhas de cada indicador e calcule os números que sustentam
          qualquer decisão de investimento.
        </p>
      </div>

      <div className="pill-nav no-print" data-printable="false">
        {ABAS.map((a) => (
          <button
            key={a.id}
            className="pill"
            aria-pressed={aba === a.id}
            onClick={() => navigate(a.id === 'painel' ? '/kpis' : `/kpis/${a.id}`)}
          >
            {a.rotulo}
          </button>
        ))}
      </div>

      {aba === 'painel' && <AbaPainel />}
      {aba === 'biblioteca' && <AbaBiblioteca />}
      {aba === 'calculadoras' && <AbaCalculadoras />}
    </div>
  )
}

/* ========================================================== MEU PAINEL */

function AbaPainel() {
  const [dados, setDados] = useStored(KEYS.kpis, { modelo: '', valores: {} })
  const [empresa] = useStored(KEYS.empresa, {})
  const estado = dados || { modelo: '', valores: {} }

  // Se o diagnóstico já sabe o modelo do negócio, sugere o painel correspondente.
  const modeloId = estado.modelo || empresa?.modelo || ''
  const painel = getPainel(modeloId)

  function setModelo(id) {
    setDados({ ...estado, modelo: id })
  }

  function setValor(kpiId, campo, valor) {
    setDados({
      ...estado,
      valores: {
        ...(estado.valores || {}),
        [kpiId]: { ...((estado.valores || {})[kpiId] || {}), [campo]: valor },
      },
      atualizadoEm: new Date().toISOString(),
    })
  }

  function exportar() {
    if (!painel) return
    const linhas = [...painel.primarios, ...painel.secundarios, ...painel.diagnostico].map(
      (k) => {
        const v = (estado.valores || {})[k.id] || {}
        return {
          grupo: grupoDoKpi(painel, k.id),
          rotulo: k.rotulo,
          atual: v.atual ?? '',
          meta: v.meta ?? '',
          referencia: k.referencia
            ? `${k.inverso ? '≤' : '≥'} ${k.referencia.bom}`
            : '',
        }
      }
    )
    baixarCSV(
      `painel-kpis-${painel.id}`,
      [
        { titulo: 'Grupo', chave: 'grupo' },
        { titulo: 'KPI', chave: 'rotulo' },
        { titulo: 'Valor atual', chave: 'atual' },
        { titulo: 'Meta', chave: 'meta' },
        { titulo: 'Referência (bom)', chave: 'referencia' },
      ],
      linhas
    )
  }

  if (!painel) {
    return (
      <div>
        <div className="callout callout-brand">
          <div className="callout-title">Escolha o modelo do seu negócio</div>
          <p style={{ marginBottom: 0 }}>
            Cada modelo tem indicadores diferentes. Um SaaS vive de NRR; um
            e-commerce, de recompra e margem. Escolher o painel certo evita
            acompanhar métrica que não decide nada.
          </p>
        </div>
        <div className="grid grid-3">
          {PAINEIS.map((p) => (
            <button
              key={p.id}
              className="modulo-card"
              style={{ textAlign: 'left', cursor: 'pointer', font: 'inherit' }}
              onClick={() => setModelo(p.id)}
            >
              <div className="card-title">{p.nome}</div>
              <p className="card-text">{p.descricao}</p>
              <p className="small" style={{ color: 'var(--brand-text)', marginTop: 'var(--sp-3)', marginBottom: 0 }}>
                North Star sugerida: {p.northStar}
              </p>
            </button>
          ))}
        </div>
      </div>
    )
  }

  const grupos = [
    { chave: 'primarios', titulo: 'KPIs primários', descricao: 'Os que você olha toda semana. Se só puder acompanhar cinco, são estes.' },
    { chave: 'secundarios', titulo: 'KPIs secundários', descricao: 'Acompanhamento mensal — explicam o movimento dos primários.' },
    { chave: 'diagnostico', titulo: 'KPIs de diagnóstico', descricao: 'Consultados quando algo sai do esperado, para achar a causa.' },
  ]

  return (
    <div>
      <div
        className="row-between no-print"
        data-printable="false"
        style={{ marginBottom: 'var(--sp-5)' }}
      >
        <div>
          <strong>{painel.nome}</strong>
          <div className="small muted">
            North Star sugerida: {painel.northStar}
          </div>
        </div>
        <div className="row">
          <button className="btn btn-sm btn-ghost" onClick={() => setModelo('')}>
            Trocar modelo
          </button>
          <button className="btn btn-sm" onClick={exportar}>
            <IconDownload style={{ width: 14, height: 14 }} />
            Exportar CSV
          </button>
          <PrintButton titulo={`Growth OS — Painel de KPIs (${painel.nome})`} />
        </div>
      </div>

      <div data-printable="true">
        <PrintHead
          titulo={`Painel de KPIs — ${painel.nome}`}
          subtitulo={`North Star sugerida: ${painel.northStar}`}
        />

        {grupos.map((g) => (
          <section key={g.chave} style={{ marginBottom: 'var(--sp-6)' }}>
            <h2 className="section-title">{g.titulo}</h2>
            <p className="small muted" style={{ marginTop: '-8px' }}>
              {g.descricao}
            </p>
            <div className="grid grid-3">
              {painel[g.chave].map((k) => {
                const v = (estado.valores || {})[k.id] || {}
                const atual = parseNum(v.atual)
                const cor = k.referencia
                  ? semaforo(atual, {
                      bom: k.referencia.bom,
                      atencao: k.referencia.atencao,
                      inverso: k.inverso,
                    })
                  : 'none'

                return (
                  <div className="kpi-card avoid-break" key={k.id}>
                    <div className="kpi-card-topo">
                      <span className="kpi-nome">{k.rotulo}</span>
                      <span className={`status-dot status-${cor}`} aria-hidden="true" />
                    </div>

                    <div
                      className="kpi-valor"
                      style={{
                        color:
                          cor === 'none' ? 'var(--text)' : `var(--${cor})`,
                      }}
                    >
                      {formatarKpi(atual, k.unidade)}
                    </div>

                    <div className="kpi-meta">
                      {v.meta ? (
                        <span>Meta: {formatarKpi(parseNum(v.meta), k.unidade)}</span>
                      ) : (
                        <span className="muted">Sem meta definida</span>
                      )}
                      {k.referencia && (
                        <span className="muted">
                          · ref. {k.inverso ? '≤' : '≥'}{' '}
                          {formatarKpi(k.referencia.bom, k.unidade)}
                        </span>
                      )}
                    </div>

                    <div
                      className="field-row no-print"
                      data-printable="false"
                      style={{ marginTop: 'var(--sp-3)', gap: 'var(--sp-2)' }}
                    >
                      <input
                        type="text"
                        value={v.atual || ''}
                        onChange={(e) => setValor(k.id, 'atual', e.target.value)}
                        placeholder="Atual"
                        aria-label={`Valor atual de ${k.rotulo}`}
                      />
                      <input
                        type="text"
                        value={v.meta || ''}
                        onChange={(e) => setValor(k.id, 'meta', e.target.value)}
                        placeholder="Meta"
                        aria-label={`Meta de ${k.rotulo}`}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        ))}

        <section className="card avoid-break">
          <h3 className="card-title">Árvore de métricas</h3>
          <p className="small muted">
            A North Star só orienta o trabalho depois de decomposta em alavancas que
            alguém consegue mover na segunda-feira.
          </p>
          <div className="metric-tree" style={{ marginTop: 'var(--sp-4)' }}>
            <div className="metric-tree-node metric-tree-root">
              <strong>North Star:</strong> {painel.northStar}
            </div>
            <div className="metric-tree-children">
              {painel.primarios.slice(0, 4).map((k) => (
                <div className="metric-tree-node" key={k.id}>
                  <div className="small" style={{ fontWeight: 600 }}>
                    {k.rotulo}
                  </div>
                  <div className="xs muted">
                    {formatarKpi(parseNum((estado.valores || {})[k.id]?.atual), k.unidade)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <p className="fonte-nota">
          As faixas de referência são pontos de partida de mercado, não metas nem
          promessas: variam muito por setor, ticket e maturidade. Compare-se
          principalmente com o seu próprio histórico.
        </p>

        <PrintFoot texto={`Growth OS — Painel de KPIs (${painel.nome})`} />
      </div>
    </div>
  )
}

function grupoDoKpi(painel, kpiId) {
  if (painel.primarios.some((k) => k.id === kpiId)) return 'Primário'
  if (painel.secundarios.some((k) => k.id === kpiId)) return 'Secundário'
  return 'Diagnóstico'
}

function formatarKpi(valor, unidade) {
  if (valor === null || valor === undefined || Number.isNaN(valor)) return '—'
  if (unidade === 'moeda') return moeda(valor, 0)
  if (unidade === 'pct') return pct(valor, 1)
  if (unidade === 'razao') return `${num(valor, 2)}x`
  if (unidade === 'meses') return `${num(valor, 1)} meses`
  if (unidade === 'dias') return `${num(valor, 1)} dias`
  return num(valor, valor % 1 === 0 ? 0 : 1)
}

/* ====================================================== BIBLIOTECA */

function AbaBiblioteca() {
  const [categoria, setCategoria] = useState('todas')
  const [busca, setBusca] = useState('')

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return KPIS.filter((k) => {
      if (categoria !== 'todas' && k.categoria !== categoria) return false
      if (q) {
        const alvo = `${k.nome} ${k.sigla || ''} ${k.definicao}`.toLowerCase()
        if (!alvo.includes(q)) return false
      }
      return true
    })
  }, [categoria, busca])

  return (
    <div>
      <div className="field" style={{ marginBottom: 'var(--sp-4)' }}>
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar KPI por nome ou sigla…"
          aria-label="Buscar KPI"
        />
      </div>

      <div className="pill-nav">
        <button
          className="pill"
          aria-pressed={categoria === 'todas'}
          onClick={() => setCategoria('todas')}
        >
          Todas ({KPIS.length})
        </button>
        {CATEGORIAS_KPI.map((c) => (
          <button
            key={c.id}
            className="pill"
            aria-pressed={categoria === c.id}
            onClick={() => setCategoria(c.id)}
          >
            {c.nome} ({KPIS.filter((k) => k.categoria === c.id).length})
          </button>
        ))}
      </div>

      <div className="stack">
        {filtrados.map((k) => (
          <section className="card avoid-break" id={k.id} key={k.id}>
            <div className="row-between" style={{ marginBottom: 'var(--sp-2)' }}>
              <h3 className="card-title" style={{ margin: 0 }}>
                {k.nome} {k.sigla && <span className="muted">({k.sigla})</span>}
              </h3>
              <span className="tag tag-accent">{k.categoriaNome}</span>
            </div>

            <p className="card-text">{k.definicao}</p>

            <div className="kpi-formula">{k.formula}</div>

            <div className="grid grid-2" style={{ marginTop: 'var(--sp-4)' }}>
              <div>
                <h4 style={{ fontSize: 'var(--fs-sm)' }}>Como medir</h4>
                <p className="small soft">{k.comoMedir}</p>
              </div>
              <div>
                <h4 style={{ fontSize: 'var(--fs-sm)' }}>Faixa de referência</h4>
                <p className="small soft">{k.referencia}</p>
              </div>
            </div>

            <div className="callout callout-warn" style={{ marginTop: 'var(--sp-3)', marginBottom: 0 }}>
              <div className="callout-title">Armadilha</div>
              <p style={{ marginBottom: 0 }} className="small">
                {k.armadilha}
              </p>
            </div>
          </section>
        ))}
      </div>

      {filtrados.length === 0 && (
        <div className="empty">
          <h3>Nenhum KPI encontrado</h3>
          <p>Tente outro termo ou limpe os filtros.</p>
        </div>
      )}
    </div>
  )
}

/* ==================================================== CALCULADORAS */

function AbaCalculadoras() {
  return (
    <div className="stack-lg">
      <CalcUnitEconomics />
      <CalcLtvCac />
      <CalcMrr />
      <CalcViral />
      <CalcSignificancia />
      <div className="callout callout-info">
        <div className="callout-title">Calculadora de amostra de teste A/B</div>
        <p style={{ marginBottom: 0 }}>
          Está na página de{' '}
          <Link to="/hipoteses">hipóteses</Link>, junto do desenho do experimento —
          que é onde ela precisa ser usada, antes de rodar o teste.
        </p>
      </div>
    </div>
  )
}

function CalcLtvCac() {
  const [v, setV] = useState({
    receitaMensal: '250',
    margem: '75',
    churn: '4',
    investimento: '30000',
    novosClientes: '40',
  })
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  const cacValor = calc.cac({
    investimento: parseNum(v.investimento),
    novosClientes: parseNum(v.novosClientes),
  })
  const ltv = calc.ltvRecorrente({
    receitaMensal: parseNum(v.receitaMensal),
    margemBrutaPct: parseNum(v.margem),
    churnMensalPct: parseNum(v.churn),
  })
  const razao = calc.ltvSobreCac({ ltv, cac: cacValor })
  const payback = calc.paybackMeses({
    cac: cacValor,
    receitaMensal: parseNum(v.receitaMensal),
    margemBrutaPct: parseNum(v.margem),
  })
  const vida = calc.tempoDeVidaMeses({ churnMensalPct: parseNum(v.churn) })

  return (
    <section className="calc-grid">
      <div className="card">
        <h3 className="card-title">LTV, CAC e payback (receita recorrente)</h3>
        <p className="small muted">
          Use <strong>margem bruta</strong>, nunca receita: calcular LTV sobre
          receita é o erro mais caro em growth, porque leva a pagar demais por
          cliente.
        </p>
        <div className="field-row">
          <div className="field">
            <label>Receita mensal por cliente (R$)</label>
            <input type="text" value={v.receitaMensal} onChange={set('receitaMensal')} />
          </div>
          <div className="field">
            <label>Margem bruta (%)</label>
            <input type="text" value={v.margem} onChange={set('margem')} />
          </div>
        </div>
        <div className="field">
          <label>Churn mensal de clientes (%)</label>
          <input type="text" value={v.churn} onChange={set('churn')} />
        </div>
        <div className="field-row">
          <div className="field">
            <label>Investimento em marketing + vendas (R$)</label>
            <input type="text" value={v.investimento} onChange={set('investimento')} />
          </div>
          <div className="field">
            <label>Novos clientes no período</label>
            <input type="text" value={v.novosClientes} onChange={set('novosClientes')} />
          </div>
        </div>
      </div>

      <div className="calc-saida">
        <div className="calc-linha">
          <span className="calc-rotulo">Tempo de vida do cliente</span>
          <span className="calc-valor">{vida ? `${num(vida, 1)} meses` : '—'}</span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">LTV (sobre margem)</span>
          <span className="calc-valor">{ltv ? moeda(ltv, 0) : '—'}</span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">CAC</span>
          <span className="calc-valor">{cacValor ? moeda(cacValor, 0) : '—'}</span>
        </div>
        <div className="calc-linha calc-destaque">
          <span className="calc-rotulo">LTV / CAC</span>
          <span
            className="calc-valor"
            style={{
              color: `var(--${semaforo(razao, { bom: 3, atencao: 1.5 })})`,
            }}
          >
            {razao ? `${num(razao, 1)}x` : '—'}
          </span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">Payback do CAC</span>
          <span
            className="calc-valor"
            style={{
              color: `var(--${semaforo(payback, { bom: 12, atencao: 18, inverso: true })})`,
            }}
          >
            {payback ? `${num(payback, 1)} meses` : '—'}
          </span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">Teto de CAC sugerido (LTV ÷ 3)</span>
          <span className="calc-valor">{ltv ? moeda(ltv / 3, 0) : '—'}</span>
        </div>
        <p className="small muted" style={{ marginTop: 'var(--sp-3)', marginBottom: 0 }}>
          Referências usuais em SaaS: LTV/CAC ≥ 3 e payback ≤ 12 meses. Razão muito
          acima de 5 costuma indicar subinvestimento em crescimento, não eficiência.
        </p>
      </div>
    </section>
  )
}

function CalcUnitEconomics() {
  const [v, setV] = useState({
    ticket: '180',
    cmv: '70',
    frete: '22',
    taxa: '8',
    embalagem: '4',
    cacPedido: '35',
  })
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  const r = calc.unitEconomicsEcommerce({
    ticket: parseNum(v.ticket),
    cmv: parseNum(v.cmv),
    frete: parseNum(v.frete),
    taxaPagamento: parseNum(v.taxa),
    embalagem: parseNum(v.embalagem),
    cacPedido: parseNum(v.cacPedido),
  })
  const roasEq = r
    ? calc.roasBreakEven({ margemContribuicaoPct: r.margemContribuicaoPct })
    : null

  return (
    <section className="calc-grid">
      <div className="card">
        <h3 className="card-title">Unit economics por pedido (e-commerce)</h3>
        <p className="small muted">
          A conta que revela se a campanha com "ROAS positivo" está, na verdade,
          dando prejuízo.
        </p>
        <div className="field-row">
          <div className="field">
            <label>Ticket médio (R$)</label>
            <input type="text" value={v.ticket} onChange={set('ticket')} />
          </div>
          <div className="field">
            <label>Custo do produto (R$)</label>
            <input type="text" value={v.cmv} onChange={set('cmv')} />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label>Frete (R$)</label>
            <input type="text" value={v.frete} onChange={set('frete')} />
          </div>
          <div className="field">
            <label>Taxa de pagamento (R$)</label>
            <input type="text" value={v.taxa} onChange={set('taxa')} />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label>Embalagem (R$)</label>
            <input type="text" value={v.embalagem} onChange={set('embalagem')} />
          </div>
          <div className="field">
            <label>CAC por pedido (R$)</label>
            <input type="text" value={v.cacPedido} onChange={set('cacPedido')} />
          </div>
        </div>
      </div>

      <div className="calc-saida">
        <div className="calc-linha">
          <span className="calc-rotulo">Custo total do pedido</span>
          <span className="calc-valor">{r ? moeda(r.custoTotal) : '—'}</span>
        </div>
        <div className="calc-linha calc-destaque">
          <span className="calc-rotulo">Lucro por pedido</span>
          <span
            className="calc-valor"
            style={{
              color: r ? (r.lucroPorPedido >= 0 ? 'var(--ok)' : 'var(--danger)') : undefined,
            }}
          >
            {r ? moeda(r.lucroPorPedido) : '—'}
          </span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">Margem de contribuição (sem CAC)</span>
          <span className="calc-valor">{r ? pct(r.margemContribuicaoPct) : '—'}</span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">Margem final (com CAC)</span>
          <span className="calc-valor">{r ? pct(r.margemPct) : '—'}</span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">ROAS de equilíbrio</span>
          <span className="calc-valor">{roasEq ? `${num(roasEq, 2)}x` : '—'}</span>
        </div>
        {roasEq && (
          <div className="callout callout-warn" style={{ marginTop: 'var(--sp-4)' }}>
            <div className="callout-title">Leitura</div>
            <p style={{ marginBottom: 0 }} className="small">
              Abaixo de ROAS {num(roasEq, 2)}x você perde dinheiro em cada venda,
              mesmo que o painel de anúncios mostre "retorno positivo".
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

function CalcMrr() {
  const [v, setV] = useState({
    inicial: '100000',
    novo: '12000',
    expansao: '6000',
    reativacao: '1000',
    contracao: '3000',
    churn: '5000',
  })
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  const mov = calc.movimentosMrr({
    inicial: parseNum(v.inicial),
    novo: parseNum(v.novo),
    expansao: parseNum(v.expansao),
    reativacao: parseNum(v.reativacao),
    contracao: parseNum(v.contracao),
    churnMrr: parseNum(v.churn),
  })
  const nrr = calc.nrr({
    mrrInicial: parseNum(v.inicial),
    expansao: parseNum(v.expansao),
    contracao: parseNum(v.contracao),
    churnMrr: parseNum(v.churn),
  })
  const grr = calc.grr({
    mrrInicial: parseNum(v.inicial),
    contracao: parseNum(v.contracao),
    churnMrr: parseNum(v.churn),
  })
  const qr = calc.quickRatio({
    novo: parseNum(v.novo),
    expansao: parseNum(v.expansao),
    contracao: parseNum(v.contracao),
    churnMrr: parseNum(v.churn),
  })

  return (
    <section className="calc-grid">
      <div className="card">
        <h3 className="card-title">Movimentos de MRR, NRR e GRR</h3>
        <p className="small muted">
          Todos os valores em reais, referentes ao mesmo mês.
        </p>
        <div className="field">
          <label>MRR no início do mês</label>
          <input type="text" value={v.inicial} onChange={set('inicial')} />
        </div>
        <div className="field-row">
          <div className="field">
            <label>Novo (clientes novos)</label>
            <input type="text" value={v.novo} onChange={set('novo')} />
          </div>
          <div className="field">
            <label>Expansão (upgrades)</label>
            <input type="text" value={v.expansao} onChange={set('expansao')} />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label>Reativação</label>
            <input type="text" value={v.reativacao} onChange={set('reativacao')} />
          </div>
          <div className="field">
            <label>Contração (downgrades)</label>
            <input type="text" value={v.contracao} onChange={set('contracao')} />
          </div>
        </div>
        <div className="field">
          <label>Churn de receita (cancelamentos)</label>
          <input type="text" value={v.churn} onChange={set('churn')} />
        </div>
      </div>

      <div className="calc-saida">
        <div className="calc-linha calc-destaque">
          <span className="calc-rotulo">MRR no fim do mês</span>
          <span className="calc-valor">{moeda(mov.final, 0)}</span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">Crescimento líquido</span>
          <span
            className="calc-valor"
            style={{ color: mov.novoLiquido >= 0 ? 'var(--ok)' : 'var(--danger)' }}
          >
            {moeda(mov.novoLiquido, 0)}
          </span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">NRR (retenção líquida)</span>
          <span
            className="calc-valor"
            style={{ color: `var(--${semaforo(nrr, { bom: 110, atencao: 95 })})` }}
          >
            {nrr ? pct(nrr) : '—'}
          </span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">GRR (retenção bruta)</span>
          <span
            className="calc-valor"
            style={{ color: `var(--${semaforo(grr, { bom: 90, atencao: 80 })})` }}
          >
            {grr ? pct(grr) : '—'}
          </span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">Quick Ratio</span>
          <span
            className="calc-valor"
            style={{ color: `var(--${semaforo(qr, { bom: 4, atencao: 1.5 })})` }}
          >
            {qr ? `${num(qr, 1)}x` : '—'}
          </span>
        </div>
        <p className="small muted" style={{ marginTop: 'var(--sp-3)', marginBottom: 0 }}>
          NRR acima de 100% significa crescer sem vender para ninguém novo. GRR alto
          com NRR baixo indica base satisfeita mas sem caminho de expansão; o
          contrário indica que poucos contratos grandes estão mascarando perdas.
        </p>
      </div>
    </section>
  )
}

function CalcViral() {
  const [v, setV] = useState({ convites: '3', conversao: '20', base: '1000', ciclos: '6' })
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  const k = calc.fatorK({
    convitesPorUsuario: parseNum(v.convites),
    conversaoConvitePct: parseNum(v.conversao),
  })
  const projecao = calc.projecaoViral({
    base: parseNum(v.base),
    k,
    ciclos: parseNum(v.ciclos),
  })

  return (
    <section className="calc-grid">
      <div className="card">
        <h3 className="card-title">Fator K e projeção viral</h3>
        <div className="field-row">
          <div className="field">
            <label>Convites enviados por usuário</label>
            <input type="text" value={v.convites} onChange={set('convites')} />
          </div>
          <div className="field">
            <label>Conversão do convite (%)</label>
            <input type="text" value={v.conversao} onChange={set('conversao')} />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label>Base atual de usuários</label>
            <input type="text" value={v.base} onChange={set('base')} />
          </div>
          <div className="field">
            <label>Ciclos virais a projetar</label>
            <input type="text" value={v.ciclos} onChange={set('ciclos')} />
          </div>
        </div>
      </div>

      <div className="calc-saida">
        <div className="calc-linha calc-destaque">
          <span className="calc-rotulo">Fator K</span>
          <span
            className="calc-valor"
            style={{ color: `var(--${semaforo(k, { bom: 0.4, atencao: 0.15 })})` }}
          >
            {k !== null ? num(k, 2) : '—'}
          </span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">Usuários após {v.ciclos} ciclos</span>
          <span className="calc-valor">{projecao ? num(Math.round(projecao)) : '—'}</span>
        </div>
        <div className="callout callout-info" style={{ marginTop: 'var(--sp-4)' }}>
          <div className="callout-title">Como ler o K</div>
          <p style={{ marginBottom: 0 }} className="small">
            K ≥ 1 significa crescimento viral autossustentado — raríssimo e quase
            sempre temporário. K entre 0,3 e 0,7 já reduz muito o CAC. E encurtar o{' '}
            <em>tempo</em> de ciclo costuma ser mais fácil (e igualmente poderoso)
            do que aumentar o K.
          </p>
        </div>
      </div>
    </section>
  )
}

function CalcSignificancia() {
  const [v, setV] = useState({
    visA: '5000',
    convA: '125',
    visB: '5000',
    convB: '155',
    confianca: 95,
  })
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  const r = calc.significanciaAB({
    visitantesA: parseNum(v.visA),
    conversoesA: parseNum(v.convA),
    visitantesB: parseNum(v.visB),
    conversoesB: parseNum(v.convB),
    confianca: Number(v.confianca),
  })

  return (
    <section className="calc-grid">
      <div className="card">
        <h3 className="card-title">Significância de um teste A/B já rodado</h3>
        <p className="small muted">
          Use depois de encerrar o teste na duração planejada — não para decidir se
          já pode parar.
        </p>
        <div className="field-row">
          <div className="field">
            <label>Visitantes A (controle)</label>
            <input type="text" value={v.visA} onChange={set('visA')} />
          </div>
          <div className="field">
            <label>Conversões A</label>
            <input type="text" value={v.convA} onChange={set('convA')} />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label>Visitantes B (variação)</label>
            <input type="text" value={v.visB} onChange={set('visB')} />
          </div>
          <div className="field">
            <label>Conversões B</label>
            <input type="text" value={v.convB} onChange={set('convB')} />
          </div>
        </div>
        <div className="field">
          <label>Nível de confiança exigido</label>
          <select value={v.confianca} onChange={set('confianca')}>
            <option value="90">90%</option>
            <option value="95">95% (padrão)</option>
            <option value="99">99%</option>
          </select>
        </div>
      </div>

      <div className="calc-saida">
        <div className="calc-linha">
          <span className="calc-rotulo">Conversão A</span>
          <span className="calc-valor">{r ? pct(r.conversaoA, 2) : '—'}</span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">Conversão B</span>
          <span className="calc-valor">{r ? pct(r.conversaoB, 2) : '—'}</span>
        </div>
        <div className="calc-linha calc-destaque">
          <span className="calc-rotulo">Diferença relativa</span>
          <span
            className="calc-valor"
            style={{
              color: r ? (r.lift >= 0 ? 'var(--ok)' : 'var(--danger)') : undefined,
            }}
          >
            {r && r.lift !== null ? `${r.lift >= 0 ? '+' : ''}${num(r.lift, 1)}%` : '—'}
          </span>
        </div>
        <div className="calc-linha">
          <span className="calc-rotulo">Confiança observada</span>
          <span className="calc-valor">{r ? pct(r.confiancaObservada, 1) : '—'}</span>
        </div>

        {r && (
          <div
            className={`callout callout-${r.significativo ? 'ok' : 'warn'}`}
            style={{ marginTop: 'var(--sp-4)' }}
          >
            <div className="callout-title">
              {r.significativo
                ? `Resultado significativo — vence a variação ${r.vencedor}`
                : 'Resultado inconclusivo'}
            </div>
            <p style={{ marginBottom: 0 }} className="small">
              {r.significativo
                ? `A diferença absoluta está entre ${num(r.icInferior, 2)} e ${num(
                    r.icSuperior,
                    2
                  )} pontos percentuais, com ${v.confianca}% de confiança.`
                : 'Não há evidência suficiente para declarar um vencedor. Isso não significa que as versões são iguais — significa que o teste não teve volume para distinguir. Um resultado inconclusivo bem documentado ainda é aprendizado.'}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
