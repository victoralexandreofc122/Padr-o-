import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  DIMENSOES,
  PERFIL_CAMPOS,
  TOTAL_PERGUNTAS,
  calcularDiagnostico,
  montarPlano90,
} from '../content/diagnostico.js'
import { AULAS_POR_ID } from '../content/aulas/index.js'
import { TEMAS_POR_ID } from '../content/temas/index.js'
import { CASOS_POR_ID } from '../content/casos.js'
import { MATERIAIS_POR_ID } from '../content/materiais.js'
import { nivelMaturidade, semaforo } from '../lib/scoring.js'
import { KEYS, useStored } from '../lib/storage.js'
import { data } from '../lib/format.js'
import Radar from '../components/charts/Radar.jsx'
import Bars from '../components/charts/Bars.jsx'
import { PrintButton, PrintFoot, PrintHead } from '../components/Printable.jsx'
import { IconAlerta, IconSeta } from '../components/Icons.jsx'

const VAZIO = { perfil: {}, respostas: {}, atualizadoEm: null }

export default function Diagnostico() {
  const [dados, setDados] = useStored(KEYS.diagnostico, VAZIO)
  const [empresa, setEmpresa] = useStored(KEYS.empresa, {})
  const estado = dados || VAZIO
  const [aba, setAba] = useState('questionario')

  const resultado = useMemo(
    () => calcularDiagnostico(estado.respostas || {}),
    [estado.respostas]
  )

  const nivel =
    resultado.scoreGlobal != null ? nivelMaturidade(resultado.scoreGlobal) : null

  function responder(dimId, pergId, nota) {
    const respostas = { ...(estado.respostas || {}), [`${dimId}.${pergId}`]: nota }
    const parcial = calcularDiagnostico(respostas)
    setDados({
      ...estado,
      respostas,
      atualizadoEm: new Date().toISOString(),
      // Guarda o score no próprio registro para a Home ler sem recalcular.
      scoreGlobal: parcial.scoreGlobal,
    })
  }

  function atualizarPerfil(campo, valor) {
    const perfil = { ...(estado.perfil || {}), [campo]: valor }
    setDados({ ...estado, perfil })
    setEmpresa({ ...(empresa || {}), [campo]: valor })
  }

  function limpar() {
    if (
      !window.confirm(
        'Isso apaga todas as respostas do diagnóstico. O restante dos seus dados não é afetado. Continuar?'
      )
    )
      return
    setDados(VAZIO)
    setAba('questionario')
  }

  const pctPreenchido = Math.round((resultado.respondidas / TOTAL_PERGUNTAS) * 100)

  return (
    <div>
      <div className="page-head no-print" data-printable="false">
        <div className="page-eyebrow">Execução</div>
        <h1 className="page-title">Diagnóstico de Growth</h1>
        <p className="page-sub">
          9 dimensões, {TOTAL_PERGUNTAS} perguntas com descritores concretos. Ao
          final você recebe o score de maturidade, o gargalo real do seu negócio e
          um plano de ação priorizado de 30/60/90 dias.
        </p>
      </div>

      <div className="pill-nav no-print" data-printable="false">
        <button
          className="pill"
          aria-pressed={aba === 'questionario'}
          onClick={() => setAba('questionario')}
        >
          Questionário ({resultado.respondidas}/{TOTAL_PERGUNTAS})
        </button>
        <button
          className="pill"
          aria-pressed={aba === 'resultado'}
          onClick={() => setAba('resultado')}
          disabled={resultado.respondidas === 0}
        >
          Resultado
        </button>
        <button
          className="pill"
          aria-pressed={aba === 'plano'}
          onClick={() => setAba('plano')}
          disabled={resultado.acoes.length === 0}
        >
          Plano de ação ({resultado.acoes.length})
        </button>
      </div>

      {/* ------------------------------------------------- Barra de progresso */}
      <div
        className="card no-print"
        data-printable="false"
        style={{ marginBottom: 'var(--sp-5)' }}
      >
        <div className="row-between" style={{ marginBottom: 'var(--sp-3)' }}>
          <div>
            <strong>{pctPreenchido}% preenchido</strong>
            <div className="small muted">
              {estado.atualizadoEm
                ? `Última atualização em ${data(estado.atualizadoEm, { comHora: true })}`
                : 'Suas respostas são salvas automaticamente neste navegador.'}
            </div>
          </div>
          <div className="row">
            {resultado.respondidas > 0 && (
              <button className="btn btn-danger btn-sm" onClick={limpar}>
                Limpar respostas
              </button>
            )}
          </div>
        </div>
        <div className="progress progress-lg">
          <div className="progress-bar" style={{ width: `${pctPreenchido}%` }} />
        </div>
      </div>

      {/* ================================================== QUESTIONÁRIO */}
      {aba === 'questionario' && (
        <div>
          <section className="card" style={{ marginBottom: 'var(--sp-5)' }}>
            <h3 className="card-title">Perfil do negócio</h3>
            <p className="small muted" style={{ marginBottom: 'var(--sp-4)' }}>
              Usado para contextualizar as recomendações e sugerir o painel de KPIs
              adequado ao seu modelo.
            </p>
            <div className="field-row">
              {PERFIL_CAMPOS.map((campo) => (
                <div className="field" key={campo.id}>
                  <label htmlFor={`perfil-${campo.id}`}>{campo.rotulo}</label>
                  <select
                    id={`perfil-${campo.id}`}
                    value={estado.perfil?.[campo.id] || ''}
                    onChange={(e) => atualizarPerfil(campo.id, e.target.value)}
                  >
                    <option value="">Selecione…</option>
                    {campo.opcoes.map((o) => (
                      <option key={o.valor} value={o.valor}>
                        {o.rotulo}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </section>

          <div className="callout callout-warn">
            <div className="callout-title">Responda com honestidade brutal</div>
            <p style={{ marginBottom: 0 }}>
              Este diagnóstico só é útil se refletir a realidade, não a intenção. Na
              dúvida entre duas opções, escolha sempre a menor — a maioria das
              empresas se avalia acima do que consegue comprovar com dados.
            </p>
          </div>

          {DIMENSOES.map((dim) => {
            const respondidasDim = dim.perguntas.filter(
              (p) => estado.respostas?.[`${dim.id}.${p.id}`] !== undefined
            ).length

            return (
              <section className="diag-dimensao" key={dim.id}>
                <div className="row-between" style={{ marginBottom: 'var(--sp-2)' }}>
                  <h3 style={{ margin: 0, fontSize: 'var(--fs-lg)' }}>{dim.nome}</h3>
                  <span
                    className={
                      'tag' + (respondidasDim === dim.perguntas.length ? ' tag-brand' : '')
                    }
                  >
                    {respondidasDim}/{dim.perguntas.length}
                  </span>
                </div>
                <p className="small muted" style={{ marginBottom: 'var(--sp-4)' }}>
                  {dim.descricao} · peso {dim.peso.toFixed(1)}
                </p>

                {dim.perguntas.map((p) => {
                  const chave = `${dim.id}.${p.id}`
                  const atual = estado.respostas?.[chave]
                  return (
                    <div className="diag-pergunta" key={p.id}>
                      <div className="diag-pergunta-texto">{p.texto}</div>
                      <div className="escala">
                        {p.escala.map((descritor, nota) => (
                          <button
                            key={nota}
                            className={
                              'escala-opcao' + (atual === nota ? ' escolhida' : '')
                            }
                            onClick={() => responder(dim.id, p.id, nota)}
                            aria-pressed={atual === nota}
                          >
                            <span className="escala-nota">{nota}</span>
                            {descritor}
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </section>
            )
          })}

          <div className="row" style={{ marginTop: 'var(--sp-5)' }}>
            <button
              className="btn btn-primary btn-lg"
              onClick={() => {
                setAba('resultado')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              disabled={resultado.respondidas === 0}
            >
              Ver resultado
              <IconSeta style={{ width: 16, height: 16 }} />
            </button>
            {!resultado.completo && resultado.respondidas > 0 && (
              <span className="small muted">
                Faltam {TOTAL_PERGUNTAS - resultado.respondidas} perguntas — o
                resultado parcial já é calculado.
              </span>
            )}
          </div>
        </div>
      )}

      {/* ================================================== RESULTADO */}
      {aba === 'resultado' && resultado.scoreGlobal !== null && (
        <div data-printable="true">
          <PrintHead
            titulo="Diagnóstico de Growth"
            subtitulo={`Score global ${Math.round(resultado.scoreGlobal)}/100 · ${
              nivel?.nome || ''
            }`}
          />

          <div className="row-between no-print" data-printable="false" style={{ marginBottom: 'var(--sp-4)' }}>
            <span />
            <PrintButton
              titulo="Growth OS — Diagnóstico de Growth"
              rotulo="Baixar relatório em PDF"
              className="btn btn-accent"
            />
          </div>

          {!resultado.completo && (
            <div className="callout callout-warn no-print" data-printable="false">
              <div className="callout-title">Resultado parcial</div>
              <p style={{ marginBottom: 0 }}>
                {resultado.respondidas} de {TOTAL_PERGUNTAS} perguntas respondidas. O
                score considera apenas o que foi respondido — complete o
                questionário para um diagnóstico confiável.
              </p>
            </div>
          )}

          <section className="score-hero avoid-break">
            <div>
              <div className={`score-num ${nivel?.cor || ''}`}>
                {Math.round(resultado.scoreGlobal)}
                <span
                  style={{
                    fontSize: 'var(--fs-lg)',
                    color: 'var(--text-mute)',
                    fontWeight: 600,
                  }}
                >
                  /100
                </span>
              </div>
              <div
                style={{
                  fontSize: 'var(--fs-xl)',
                  fontWeight: 700,
                  marginTop: 'var(--sp-2)',
                }}
              >
                {nivel?.nome}
              </div>
              <p className="soft" style={{ marginTop: 'var(--sp-3)', marginBottom: 0 }}>
                {nivel?.resumo}
              </p>
            </div>
            <Radar
              dados={resultado.dimensoes
                .filter((d) => d.score !== null)
                .map((d) => ({ rotulo: d.nomeCurto, valor: d.score }))}
            />
          </section>

          {resultado.gargalo && (
            <section className="callout callout-danger avoid-break">
              <div className="callout-title">
                <IconAlerta
                  style={{ width: 14, height: 14, verticalAlign: 'middle' }}
                />{' '}
                Seu gargalo principal: {resultado.gargalo.nome}
              </div>
              <p>
                Score de <strong>{Math.round(resultado.gargalo.score)}/100</strong>{' '}
                nesta dimensão, que tem peso {resultado.gargalo.peso.toFixed(1)} no
                cálculo. {resultado.gargalo.descricao}
              </p>
              <p style={{ marginBottom: 0 }}>
                O gargalo não é simplesmente a nota mais baixa: é a combinação de
                fraqueza com importância. Uma retenção fraca custa mais caro do que
                uma indicação fraca — por isso ela pesa mais.
              </p>
            </section>
          )}

          <section className="card avoid-break" style={{ marginBottom: 'var(--sp-5)' }}>
            <h3 className="card-title">Score por dimensão</h3>
            <Bars
              dados={resultado.dimensoes
                .filter((d) => d.score !== null)
                .sort((a, b) => a.score - b.score)
                .map((d) => ({
                  rotulo: d.nome,
                  valor: d.score,
                  cor: semaforo(d.score, { bom: 70, atencao: 45 }),
                }))}
            />
            <p className="small muted" style={{ marginTop: 'var(--sp-4)', marginBottom: 0 }}>
              Ordenado da menor para a maior nota. Verde ≥ 70 · amarelo 45–69 ·
              vermelho &lt; 45.
            </p>
          </section>

          <section className="card avoid-break">
            <h3 className="card-title">Leitura das dimensões</h3>
            <div className="table-wrap" style={{ border: 'none' }}>
              <table>
                <thead>
                  <tr>
                    <th>Dimensão</th>
                    <th className="num">Score</th>
                    <th className="num">Peso</th>
                    <th>O que essa dimensão mede</th>
                  </tr>
                </thead>
                <tbody>
                  {resultado.dimensoes.map((d) => (
                    <tr key={d.id}>
                      <td>
                        <strong>{d.nome}</strong>
                      </td>
                      <td className="num">
                        {d.score === null ? '—' : Math.round(d.score)}
                      </td>
                      <td className="num">{d.peso.toFixed(1)}</td>
                      <td className="small">{d.descricao}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="row no-print" data-printable="false" style={{ marginTop: 'var(--sp-5)' }}>
            <button
              className="btn btn-primary"
              onClick={() => {
                setAba('plano')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              Ver plano de ação
              <IconSeta style={{ width: 16, height: 16 }} />
            </button>
            <button className="btn btn-ghost" onClick={() => setAba('questionario')}>
              Revisar respostas
            </button>
          </div>

          <PrintFoot texto="Growth OS — Diagnóstico de Growth" />
        </div>
      )}

      {/* ================================================== PLANO */}
      {aba === 'plano' && (
        <div data-printable="true">
          <PrintHead
            titulo="Plano de ação de Growth"
            subtitulo={`${resultado.acoes.length} ações priorizadas · 30/60/90 dias`}
          />

          <div className="row-between no-print" data-printable="false" style={{ marginBottom: 'var(--sp-4)' }}>
            <span />
            <PrintButton
              titulo="Growth OS — Plano de ação 30/60/90"
              rotulo="Baixar plano em PDF"
              className="btn btn-accent"
            />
          </div>

          <div className="callout callout-brand">
            <div className="callout-title">Como este plano foi montado</div>
            <p style={{ marginBottom: 0 }}>
              Toda pergunta respondida com nota 0, 1 ou 2 virou uma ação. A ordem é
              dada por <strong>(4 − nota) × peso da dimensão</strong> — ou seja,
              fraquezas em dimensões críticas vêm primeiro. Cada ação aponta para o
              conteúdo que ensina a executá-la.
            </p>
          </div>

          {montarPlano90(resultado.acoes).map((fase, i) => (
            <section
              className="plano-fase avoid-break"
              key={fase.fase}
              style={{ marginBottom: 'var(--sp-5)' }}
            >
              <div className="plano-fase-titulo">{fase.fase}</div>
              <div className="plano-fase-foco">Foco: {fase.foco}</div>
              <p className="soft small">{fase.descricao}</p>

              {fase.acoes.length === 0 ? (
                <p className="muted small" style={{ marginBottom: 0 }}>
                  Nenhuma ação crítica restante para esta fase — bom sinal.
                </p>
              ) : (
                fase.acoes.map((acao, j) => {
                  const prioridade = i === 0 ? 'alta' : i === 1 ? 'media' : 'baixa'
                  return (
                    <div className="acao-item" key={acao.id}>
                      <div className={`acao-prio ${prioridade}`}>{j + 1}</div>
                      <div>
                        <div className="acao-titulo">{acao.dimensao}</div>
                        <p className="acao-texto">{acao.recomendacao}</p>
                        <div className="acao-links no-print" data-printable="false">
                          {acao.aula && AULAS_POR_ID[acao.aula] && (
                            <Link to={`/aula/${acao.aula}`} className="tag tag-brand">
                              Aula: {AULAS_POR_ID[acao.aula].titulo}
                            </Link>
                          )}
                          {acao.tema && TEMAS_POR_ID[acao.tema] && (
                            <Link to={`/tema/${acao.tema}`} className="tag tag-purple">
                              Tema: {TEMAS_POR_ID[acao.tema].titulo}
                            </Link>
                          )}
                          {acao.caso && CASOS_POR_ID[acao.caso] && (
                            <Link to={`/caso/${acao.caso}`} className="tag tag-accent">
                              Caso: {CASOS_POR_ID[acao.caso].empresa}
                            </Link>
                          )}
                          {acao.material && MATERIAIS_POR_ID[acao.material] && (
                            <Link
                              to={`/material/${acao.material}`}
                              className="tag tag-warn"
                            >
                              Material: {MATERIAIS_POR_ID[acao.material].titulo}
                            </Link>
                          )}
                          {acao.exercicio && (
                            <Link to="/exercicios" className="tag">
                              Exercício prático
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
            </section>
          ))}

          {resultado.acoes.length > 14 && (
            <div className="callout callout-info">
              <div className="callout-title">
                Mais {resultado.acoes.length - 14} ações no backlog
              </div>
              <p style={{ marginBottom: 0 }}>
                O plano de 90 dias mostra as 14 ações mais urgentes de propósito —
                uma lista de 30 itens não é um plano, é uma lista de desejos. Refaça
                o diagnóstico em 90 dias para gerar a próxima leva.
              </p>
            </div>
          )}

          <div
            className="card no-print"
            data-printable="false"
            style={{ marginTop: 'var(--sp-5)' }}
          >
            <h3 className="card-title">Próximo passo</h3>
            <p className="card-text" style={{ marginBottom: 'var(--sp-4)' }}>
              Transforme as ações acima em experimentos com hipótese, critério de
              sucesso e priorização.
            </p>
            <Link className="btn btn-primary" to="/hipoteses">
              Criar hipóteses no backlog
              <IconSeta style={{ width: 16, height: 16 }} />
            </Link>
          </div>

          <PrintFoot texto="Growth OS — Plano de ação 30/60/90" />
        </div>
      )}
    </div>
  )
}
