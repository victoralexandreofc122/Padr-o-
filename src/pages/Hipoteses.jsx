import { useMemo, useState } from 'react'
import {
  CRITERIOS_PXL,
  IMPACTO_RICE,
  calcularICE,
  calcularPXL,
  calcularRICE,
  faixaPrioridade,
  scoreNormalizado,
} from '../lib/scoring.js'
import { amostraAB, duracaoTeste } from '../lib/calc.js'
import {
  CANAIS_EXPERIMENTO,
  ETAPAS_EXPERIMENTO,
  ROTULO_ESFORCO,
  ideiasPara,
} from '../content/experimentos.js'
import { KEYS, useStored } from '../lib/storage.js'
import { baixarCSV } from '../lib/csv.js'
import { data, id as gerarId, num, parseNum } from '../lib/format.js'
import { PrintButton, PrintFoot, PrintHead } from '../components/Printable.jsx'
import { IconDownload, IconLampada, IconLixeira, IconMais } from '../components/Icons.jsx'

const NOVA = {
  evidencia: '',
  mudanca: '',
  publico: '',
  efeito: '',
  metrica: '',
  valorAtual: '',
  valorMeta: '',
  prazo: '',
  etapa: 'aquisicao',
  canal: '',
  metodo: 'ice',
  ice: { impacto: 5, confianca: 5, facilidade: 5 },
  rice: { alcance: 1000, impacto: 1, confianca: 80, esforco: 2 },
  pxl: {},
  status: 'backlog',
  resultado: '',
  aprendizado: '',
}

const STATUS = [
  { id: 'backlog', rotulo: 'Backlog' },
  { id: 'rodando', rotulo: 'Rodando' },
  { id: 'vencedor', rotulo: 'Vencedor' },
  { id: 'perdedor', rotulo: 'Perdedor' },
  { id: 'inconclusivo', rotulo: 'Inconclusivo' },
]

export default function Hipoteses() {
  const [hipoteses, setHipoteses] = useStored(KEYS.hipoteses, [])
  const [aba, setAba] = useState('criar')
  const [rascunho, setRascunho] = useState(NOVA)
  const [filtroStatus, setFiltroStatus] = useState('todos')

  const lista = hipoteses || []

  /* ------------------------------------------------------------ Criação */

  function campo(nome, valor) {
    setRascunho((r) => ({ ...r, [nome]: valor }))
  }

  function subcampo(grupo, nome, valor) {
    setRascunho((r) => ({ ...r, [grupo]: { ...r[grupo], [nome]: valor } }))
  }

  const scoreRascunho = scoreNormalizado(rascunho)
  const faixa = faixaPrioridade(scoreRascunho)

  const podeSalvar =
    rascunho.evidencia.trim() && rascunho.mudanca.trim() && rascunho.metrica.trim()

  function salvar() {
    if (!podeSalvar) return
    const nova = {
      ...rascunho,
      id: gerarId('hip'),
      criadoEm: new Date().toISOString(),
      score: scoreRascunho,
    }
    setHipoteses([nova, ...lista])
    setRascunho(NOVA)
    setAba('backlog')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function atualizarHipotese(hipId, mudancas) {
    setHipoteses(
      lista.map((h) => {
        if (h.id !== hipId) return h
        const atualizada = { ...h, ...mudancas }
        return { ...atualizada, score: scoreNormalizado(atualizada) }
      })
    )
  }

  function remover(hipId) {
    if (!window.confirm('Remover esta hipótese do backlog?')) return
    setHipoteses(lista.filter((h) => h.id !== hipId))
  }

  /* --------------------------------------------------------- Calculadora */

  const [calc, setCalc] = useState({
    baseline: '2,5',
    efeito: '15',
    confianca: 95,
    poder: 80,
    trafego: '500',
  })

  const amostra = amostraAB({
    baselinePct: parseNum(calc.baseline),
    efeitoRelPct: parseNum(calc.efeito),
    confianca: Number(calc.confianca),
    poder: Number(calc.poder),
  })

  const duracao = duracaoTeste({
    amostraPorVariacao: amostra,
    trafegoDiario: parseNum(calc.trafego),
    variacoes: 2,
  })

  /* ----------------------------------------------------------- Backlog */

  const ordenadas = useMemo(() => {
    const filtradas =
      filtroStatus === 'todos'
        ? lista
        : lista.filter((h) => h.status === filtroStatus)
    return filtradas
      .slice()
      .sort((a, b) => (b.score ?? -1) - (a.score ?? -1))
  }, [lista, filtroStatus])

  function exportarCSV() {
    baixarCSV(
      'backlog-de-experimentos',
      [
        { titulo: 'Hipótese', valor: (h) => montarFrase(h, false) },
        { titulo: 'Etapa', valor: (h) => rotuloEtapa(h.etapa) },
        { titulo: 'Canal', valor: (h) => rotuloCanal(h.canal) },
        { titulo: 'Métrica', chave: 'metrica' },
        { titulo: 'Valor atual', chave: 'valorAtual' },
        { titulo: 'Meta', chave: 'valorMeta' },
        { titulo: 'Prazo', chave: 'prazo' },
        { titulo: 'Método', valor: (h) => (h.metodo || '').toUpperCase() },
        { titulo: 'Score (0-100)', chave: 'score' },
        { titulo: 'Status', valor: (h) => rotuloStatus(h.status) },
        { titulo: 'Criado em', valor: (h) => data(h.criadoEm) },
        { titulo: 'Resultado', chave: 'resultado' },
        { titulo: 'Aprendizado', chave: 'aprendizado' },
      ],
      ordenadas
    )
  }

  const ideias = ideiasPara({ etapa: rascunho.etapa, canal: rascunho.canal || null })

  return (
    <div>
      <div className="page-head no-print" data-printable="false">
        <div className="page-eyebrow">Execução</div>
        <h1 className="page-title">Criador de hipóteses</h1>
        <p className="page-sub">
          Transforme ideias soltas em hipóteses testáveis, priorize com ICE, RICE ou
          PXL e gerencie o backlog do começo ao aprendizado documentado.
        </p>
      </div>

      <div className="pill-nav no-print" data-printable="false">
        <button className="pill" aria-pressed={aba === 'criar'} onClick={() => setAba('criar')}>
          Criar hipótese
        </button>
        <button className="pill" aria-pressed={aba === 'backlog'} onClick={() => setAba('backlog')}>
          Backlog ({lista.length})
        </button>
        <button
          className="pill"
          aria-pressed={aba === 'amostra'}
          onClick={() => setAba('amostra')}
        >
          Calculadora de amostra
        </button>
      </div>

      {/* ================================================== CRIAR */}
      {aba === 'criar' && (
        <div className="calc-grid">
          <div>
            <section className="card" style={{ marginBottom: 'var(--sp-5)' }}>
              <h3 className="card-title">1. A hipótese</h3>
              <div className="field">
                <label htmlFor="evidencia">
                  Evidência — o que você observou nos dados ou na pesquisa?
                </label>
                <textarea
                  id="evidencia"
                  rows={2}
                  value={rascunho.evidencia}
                  onChange={(e) => campo('evidencia', e.target.value)}
                  placeholder="Ex.: 62% dos visitantes abandonam no formulário de 9 campos"
                />
                <div className="field-hint">
                  Sem evidência, isso é opinião. Se você não tem nenhuma, o próximo
                  passo é pesquisa, não teste.
                </div>
              </div>

              <div className="field">
                <label htmlFor="mudanca">Mudança — o que exatamente vai mudar?</label>
                <textarea
                  id="mudanca"
                  rows={2}
                  value={rascunho.mudanca}
                  onChange={(e) => campo('mudanca', e.target.value)}
                  placeholder="Ex.: reduzir o formulário para 3 campos"
                />
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="publico">Público afetado</label>
                  <input
                    id="publico"
                    type="text"
                    value={rascunho.publico}
                    onChange={(e) => campo('publico', e.target.value)}
                    placeholder="Ex.: visitantes vindos de busca paga"
                  />
                </div>
                <div className="field">
                  <label htmlFor="efeito">Efeito esperado</label>
                  <input
                    id="efeito"
                    type="text"
                    value={rascunho.efeito}
                    onChange={(e) => campo('efeito', e.target.value)}
                    placeholder="Ex.: aumentar"
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="metrica">Métrica principal (uma só)</label>
                <input
                  id="metrica"
                  type="text"
                  value={rascunho.metrica}
                  onChange={(e) => campo('metrica', e.target.value)}
                  placeholder="Ex.: conversão de visitante em lead"
                />
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="atual">Valor atual</label>
                  <input
                    id="atual"
                    type="text"
                    value={rascunho.valorAtual}
                    onChange={(e) => campo('valorAtual', e.target.value)}
                    placeholder="2,1%"
                  />
                </div>
                <div className="field">
                  <label htmlFor="meta">Meta</label>
                  <input
                    id="meta"
                    type="text"
                    value={rascunho.valorMeta}
                    onChange={(e) => campo('valorMeta', e.target.value)}
                    placeholder="2,8%"
                  />
                </div>
                <div className="field">
                  <label htmlFor="prazo">Prazo</label>
                  <input
                    id="prazo"
                    type="text"
                    value={rascunho.prazo}
                    onChange={(e) => campo('prazo', e.target.value)}
                    placeholder="3 semanas"
                  />
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="etapa">Etapa do funil</label>
                  <select
                    id="etapa"
                    value={rascunho.etapa}
                    onChange={(e) => campo('etapa', e.target.value)}
                  >
                    {ETAPAS_EXPERIMENTO.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.nome}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="canal">Canal (opcional)</label>
                  <select
                    id="canal"
                    value={rascunho.canal}
                    onChange={(e) => campo('canal', e.target.value)}
                  >
                    <option value="">Todos / produto</option>
                    {CANAIS_EXPERIMENTO.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nome}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* --------------------------------------- Priorização */}
            <section className="card" style={{ marginBottom: 'var(--sp-5)' }}>
              <h3 className="card-title">2. Priorização</h3>
              <div className="pill-nav">
                {['ice', 'rice', 'pxl'].map((m) => (
                  <button
                    key={m}
                    className="pill"
                    aria-pressed={rascunho.metodo === m}
                    onClick={() => campo('metodo', m)}
                  >
                    {m.toUpperCase()}
                  </button>
                ))}
              </div>

              {rascunho.metodo === 'ice' && (
                <>
                  <p className="small muted">
                    Média de Impacto, Confiança e Facilidade (1 a 10). Rápido e
                    subjetivo — bom para backlogs curtos.
                  </p>
                  {[
                    ['impacto', 'Impacto — quanto move a métrica se der certo?'],
                    ['confianca', 'Confiança — qual a chance de dar certo?'],
                    ['facilidade', 'Facilidade — quão fácil é implementar?'],
                  ].map(([chave, rotulo]) => (
                    <div className="field" key={chave}>
                      <label>
                        {rotulo} <strong>{rascunho.ice[chave]}</strong>
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={rascunho.ice[chave]}
                        onChange={(e) => subcampo('ice', chave, Number(e.target.value))}
                        style={{ width: '100%', padding: 0, border: 'none', background: 'transparent' }}
                      />
                    </div>
                  ))}
                </>
              )}

              {rascunho.metodo === 'rice' && (
                <>
                  <p className="small muted">
                    (Alcance × Impacto × Confiança) ÷ Esforço. Mais rigoroso, exige
                    estimativa de alcance real.
                  </p>
                  <div className="field">
                    <label htmlFor="alcance">Alcance — pessoas afetadas por mês</label>
                    <input
                      id="alcance"
                      type="number"
                      value={rascunho.rice.alcance}
                      onChange={(e) => subcampo('rice', 'alcance', Number(e.target.value))}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="impacto-rice">Impacto</label>
                    <select
                      id="impacto-rice"
                      value={rascunho.rice.impacto}
                      onChange={(e) => subcampo('rice', 'impacto', Number(e.target.value))}
                    >
                      {IMPACTO_RICE.map((o) => (
                        <option key={o.valor} value={o.valor}>
                          {o.rotulo}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="conf-rice">Confiança (%)</label>
                      <input
                        id="conf-rice"
                        type="number"
                        min="1"
                        max="100"
                        value={rascunho.rice.confianca}
                        onChange={(e) => subcampo('rice', 'confianca', Number(e.target.value))}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="esforco-rice">Esforço (pessoa-semanas)</label>
                      <input
                        id="esforco-rice"
                        type="number"
                        min="0.5"
                        step="0.5"
                        value={rascunho.rice.esforco}
                        onChange={(e) => subcampo('rice', 'esforco', Number(e.target.value))}
                      />
                    </div>
                  </div>
                  <div className="calc-linha">
                    <span className="calc-rotulo">Score RICE bruto</span>
                    <span className="calc-valor">
                      {calcularRICE(rascunho.rice) ?? '—'}
                    </span>
                  </div>
                </>
              )}

              {rascunho.metodo === 'pxl' && (
                <>
                  <p className="small muted">
                    Perguntas binárias verificáveis (ConversionXL). Troca o achismo
                    por critérios objetivos.
                  </p>
                  <ul className="checklist checklist-interativa">
                    {CRITERIOS_PXL.map((c) => {
                      const marcado = !!rascunho.pxl[c.id]
                      return (
                        <li
                          key={c.id}
                          className={marcado ? 'feito' : ''}
                          onClick={() => subcampo('pxl', c.id, !marcado)}
                        >
                          <span className={'checklist-box' + (marcado ? ' marcado' : '')}>
                            {marcado && '✓'}
                          </span>
                          <span className="checklist-label">
                            {c.pergunta}{' '}
                            {c.peso > 1 && <span className="tag">peso {c.peso}</span>}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                  <div className="calc-linha">
                    <span className="calc-rotulo">Pontos PXL</span>
                    <span className="calc-valor">
                      {calcularPXL(rascunho.pxl).total} / {calcularPXL(rascunho.pxl).maximo}
                    </span>
                  </div>
                </>
              )}
            </section>

            <button
              className="btn btn-primary btn-lg btn-block"
              onClick={salvar}
              disabled={!podeSalvar}
            >
              <IconMais style={{ width: 16, height: 16 }} />
              {podeSalvar
                ? 'Adicionar ao backlog'
                : 'Preencha evidência, mudança e métrica'}
            </button>
          </div>

          {/* --------------------------------------- Painel lateral */}
          <div>
            <section className="card" style={{ marginBottom: 'var(--sp-4)' }}>
              <h3 className="card-title">Sua hipótese</h3>
              <div className="hipotese-preview">{montarFrase(rascunho, true)}</div>

              <div className="calc-linha" style={{ marginTop: 'var(--sp-4)' }}>
                <span className="calc-rotulo">
                  Score {(rascunho.metodo || '').toUpperCase()} normalizado
                </span>
                <span
                  className="calc-valor"
                  style={{ color: `var(--${faixa.cor === 'none' ? 'text-mute' : faixa.cor})` }}
                >
                  {scoreRascunho ?? '—'}
                </span>
              </div>
              <div className="small" style={{ color: `var(--${faixa.cor === 'none' ? 'text-mute' : faixa.cor})` }}>
                {faixa.rotulo}
              </div>
            </section>

            <section className="card">
              <div className="row" style={{ marginBottom: 'var(--sp-3)' }}>
                <IconLampada style={{ width: 17, height: 17, color: 'var(--warn)' }} />
                <h3 className="card-title" style={{ margin: 0 }}>
                  Ideias para esta etapa
                </h3>
              </div>
              <p className="small muted">
                {ideias.length} sugestões. Clique para usar como ponto de partida da
                mudança.
              </p>
              <div style={{ maxHeight: 420, overflowY: 'auto' }}>
                {ideias.map((ideia, i) => (
                  <div className="ideia-item" key={i}>
                    <span className="ideia-texto">{ideia.texto}</span>
                    <div className="stack-sm" style={{ alignItems: 'flex-end' }}>
                      <span className="tag nowrap">{ROTULO_ESFORCO[ideia.esforco]}</span>
                      <button
                        className="btn btn-sm btn-ghost"
                        onClick={() => campo('mudanca', ideia.texto)}
                      >
                        usar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ================================================== BACKLOG */}
      {aba === 'backlog' && (
        <div>
          <div className="row-between no-print" data-printable="false" style={{ marginBottom: 'var(--sp-4)' }}>
            <div className="pill-nav" style={{ marginBottom: 0 }}>
              <button
                className="pill"
                aria-pressed={filtroStatus === 'todos'}
                onClick={() => setFiltroStatus('todos')}
              >
                Todos ({lista.length})
              </button>
              {STATUS.map((s) => {
                const n = lista.filter((h) => h.status === s.id).length
                return (
                  <button
                    key={s.id}
                    className="pill"
                    aria-pressed={filtroStatus === s.id}
                    onClick={() => setFiltroStatus(s.id)}
                  >
                    {s.rotulo} ({n})
                  </button>
                )
              })}
            </div>
            <div className="row">
              <button className="btn btn-sm" onClick={exportarCSV} disabled={!lista.length}>
                <IconDownload style={{ width: 14, height: 14 }} />
                Exportar CSV
              </button>
              <PrintButton titulo="Growth OS — Backlog de experimentos" />
            </div>
          </div>

          {ordenadas.length === 0 ? (
            <div className="empty">
              <h3>Backlog vazio</h3>
              <p>
                Crie sua primeira hipótese — ou comece pelo{' '}
                <a href="#/diagnostico">diagnóstico</a>, que gera ações prontas para
                virarem experimentos.
              </p>
              <button
                className="btn btn-primary"
                style={{ marginTop: 'var(--sp-4)' }}
                onClick={() => setAba('criar')}
              >
                Criar hipótese
              </button>
            </div>
          ) : (
            <div data-printable="true">
              <PrintHead
                titulo="Backlog de experimentos"
                subtitulo={`${ordenadas.length} hipóteses, ordenadas por score`}
              />
              <div className="stack">
                {ordenadas.map((h) => (
                  <CardHipotese
                    key={h.id}
                    hipotese={h}
                    onAtualizar={(m) => atualizarHipotese(h.id, m)}
                    onRemover={() => remover(h.id)}
                  />
                ))}
              </div>
              <PrintFoot texto="Growth OS — Backlog de experimentos" />
            </div>
          )}
        </div>
      )}

      {/* ================================================== AMOSTRA */}
      {aba === 'amostra' && (
        <div className="calc-grid">
          <section className="card">
            <h3 className="card-title">Tamanho de amostra para teste A/B</h3>
            <p className="small muted" style={{ marginBottom: 'var(--sp-4)' }}>
              Calcule antes de rodar. Definir a duração depois de ver o resultado é a
              maior fonte de falsos vencedores.
            </p>

            <div className="field">
              <label htmlFor="baseline">Conversão atual (%)</label>
              <input
                id="baseline"
                type="text"
                value={calc.baseline}
                onChange={(e) => setCalc({ ...calc, baseline: e.target.value })}
              />
              <div className="field-hint">A taxa da versão de controle hoje.</div>
            </div>

            <div className="field">
              <label htmlFor="efeito-calc">Aumento relativo que quer detectar (%)</label>
              <input
                id="efeito-calc"
                type="text"
                value={calc.efeito}
                onChange={(e) => setCalc({ ...calc, efeito: e.target.value })}
              />
              <div className="field-hint">
                15 significa sair de 2,5% para 2,875%. Quanto menor o efeito, maior a
                amostra necessária — e cresce muito rápido.
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="confianca">Confiança</label>
                <select
                  id="confianca"
                  value={calc.confianca}
                  onChange={(e) => setCalc({ ...calc, confianca: e.target.value })}
                >
                  <option value="90">90%</option>
                  <option value="95">95% (padrão)</option>
                  <option value="99">99%</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="poder">Poder estatístico</label>
                <select
                  id="poder"
                  value={calc.poder}
                  onChange={(e) => setCalc({ ...calc, poder: e.target.value })}
                >
                  <option value="80">80% (padrão)</option>
                  <option value="90">90%</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="trafego">Visitantes por dia (total, para as 2 versões)</label>
              <input
                id="trafego"
                type="text"
                value={calc.trafego}
                onChange={(e) => setCalc({ ...calc, trafego: e.target.value })}
              />
            </div>
          </section>

          <section className="calc-saida">
            <h3 className="card-title">Resultado</h3>

            <div className="calc-linha calc-destaque">
              <span className="calc-rotulo">Amostra por variação</span>
              <span className="calc-valor">{amostra ? num(amostra) : '—'}</span>
            </div>
            <div className="calc-linha">
              <span className="calc-rotulo">Amostra total (2 variações)</span>
              <span className="calc-valor">{amostra ? num(amostra * 2) : '—'}</span>
            </div>
            <div className="calc-linha">
              <span className="calc-rotulo">Duração estimada</span>
              <span className="calc-valor">
                {duracao ? `${num(duracao.dias)} dias` : '—'}
              </span>
            </div>
            <div className="calc-linha">
              <span className="calc-rotulo">Recomendado (semanas inteiras)</span>
              <span className="calc-valor">
                {duracao ? `${num(duracao.diasArredondados)} dias` : '—'}
              </span>
            </div>

            {duracao && duracao.dias > 60 && (
              <div className="callout callout-danger" style={{ marginTop: 'var(--sp-4)' }}>
                <div className="callout-title">Teste inviável nesse formato</div>
                <p style={{ marginBottom: 0 }}>
                  Mais de 60 dias é tempo demais: o mercado muda no meio do caminho.
                  Aumente o efeito mínimo que quer detectar (teste mudanças maiores),
                  escolha uma métrica mais frequente ou parta para pesquisa
                  qualitativa.
                </p>
              </div>
            )}

            {duracao && duracao.dias <= 14 && amostra && (
              <div className="callout callout-ok" style={{ marginTop: 'var(--sp-4)' }}>
                <div className="callout-title">Viável</div>
                <p style={{ marginBottom: 0 }}>
                  Rode por pelo menos 14 dias mesmo que a amostra seja atingida antes
                  — dois ciclos semanais completos evitam o viés de dia da semana.
                </p>
              </div>
            )}

            <div className="callout callout-info" style={{ marginTop: 'var(--sp-4)' }}>
              <div className="callout-title">Como ler</div>
              <p style={{ marginBottom: 0 }}>
                Confiança de 95% significa aceitar 5% de chance de apontar um
                vencedor que não existe. Poder de 80% significa aceitar 20% de chance
                de não detectar um efeito que existe de verdade.
              </p>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

/* ========================================================================== */

function CardHipotese({ hipotese, onAtualizar, onRemover }) {
  const [aberto, setAberto] = useState(false)
  const faixa = faixaPrioridade(hipotese.score)

  return (
    <div className="hip-card avoid-break">
      <div className="hip-score">
        <div
          className="hip-score-num"
          style={{ color: `var(--${faixa.cor === 'none' ? 'text-mute' : faixa.cor})` }}
        >
          {hipotese.score ?? '—'}
        </div>
        <div className="hip-score-rot">{(hipotese.metodo || '').toUpperCase()}</div>
      </div>

      <div>
        <div className="hip-titulo">{montarFrase(hipotese, false)}</div>
        <div className="hip-meta">
          <span className={`status-badge status-${hipotese.status}`}>
            {rotuloStatus(hipotese.status)}
          </span>
          <span className="tag">{rotuloEtapa(hipotese.etapa)}</span>
          {hipotese.canal && <span className="tag">{rotuloCanal(hipotese.canal)}</span>}
          {hipotese.metrica && <span className="tag">{hipotese.metrica}</span>}
          <span className="xs muted">{data(hipotese.criadoEm)}</span>
        </div>

        {aberto && (
          <div className="no-print" data-printable="false" style={{ marginTop: 'var(--sp-4)' }}>
            <div className="field">
              <label>Status</label>
              <select
                value={hipotese.status}
                onChange={(e) => onAtualizar({ status: e.target.value })}
              >
                {STATUS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.rotulo}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Resultado observado</label>
              <textarea
                rows={2}
                value={hipotese.resultado || ''}
                onChange={(e) => onAtualizar({ resultado: e.target.value })}
                placeholder="Ex.: conversão foi de 2,1% para 2,4% (+14%), com 96% de confiança"
              />
            </div>
            <div className="field">
              <label>Aprendizado em uma frase</label>
              <textarea
                rows={2}
                value={hipotese.aprendizado || ''}
                onChange={(e) => onAtualizar({ aprendizado: e.target.value })}
                placeholder="O que sabemos agora que não sabíamos antes?"
              />
              <div className="field-hint">
                Este é o campo que sobrevive ao tempo. Um teste sem aprendizado
                registrado não deveria contar como concluído.
              </div>
            </div>
          </div>
        )}

        {!aberto && hipotese.aprendizado && (
          <p className="small soft" style={{ marginTop: 'var(--sp-2)', marginBottom: 0 }}>
            <strong>Aprendizado:</strong> {hipotese.aprendizado}
          </p>
        )}
      </div>

      <div className="stack-sm no-print" data-printable="false">
        <button className="btn btn-sm btn-ghost" onClick={() => setAberto((v) => !v)}>
          {aberto ? 'Fechar' : 'Editar'}
        </button>
        <button className="btn btn-sm btn-danger" onClick={onRemover} aria-label="Remover">
          <IconLixeira style={{ width: 13, height: 13 }} />
        </button>
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- helpers */

function montarFrase(h, comMarcacao) {
  const parte = (valor, placeholder) => {
    if (!comMarcacao) return valor || `[${placeholder}]`
    return valor ? (
      <span className="preenchido">{valor}</span>
    ) : (
      <span className="vazio">[{placeholder}]</span>
    )
  }

  if (!comMarcacao) {
    return `Porque observamos ${h.evidencia || '[evidência]'}, acreditamos que ${
      h.mudanca || '[mudança]'
    }${h.publico ? ` para ${h.publico}` : ''} vai ${h.efeito || 'melhorar'} ${
      h.metrica || '[métrica]'
    }. Saberemos que funcionou se ${h.metrica || '[métrica]'} for de ${
      h.valorAtual || '[X]'
    } para ${h.valorMeta || '[Y]'} em ${h.prazo || '[prazo]'}.`
  }

  return (
    <>
      Porque observamos {parte(h.evidencia, 'evidência')}, acreditamos que{' '}
      {parte(h.mudanca, 'mudança')}
      {h.publico ? <> para {parte(h.publico, 'público')}</> : ' '} vai{' '}
      {parte(h.efeito, 'efeito')} {parte(h.metrica, 'métrica')}. Saberemos que
      funcionou se {parte(h.metrica, 'métrica')} for de {parte(h.valorAtual, 'X')}{' '}
      para {parte(h.valorMeta, 'Y')} em {parte(h.prazo, 'prazo')}.
    </>
  )
}

function rotuloStatus(id) {
  return STATUS.find((s) => s.id === id)?.rotulo || id
}
function rotuloEtapa(id) {
  return ETAPAS_EXPERIMENTO.find((e) => e.id === id)?.nome || id
}
function rotuloCanal(id) {
  return CANAIS_EXPERIMENTO.find((c) => c.id === id)?.nome || id || ''
}
