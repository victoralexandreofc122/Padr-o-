import { Link } from 'react-router-dom'
import BlockRenderer from '../components/BlockRenderer.jsx'
import { PrintButton, PrintFoot, PrintHead } from '../components/Printable.jsx'
import { EXERCICIOS } from '../content/exercicios/index.js'
import { AULAS_POR_ID } from '../content/aulas/index.js'
import { KEYS, useStored } from '../lib/storage.js'
import { IconCheck, IconRelogio } from '../components/Icons.jsx'

export default function Exercicios() {
  const [respostas, setRespostas] = useStored(KEYS.exercicios, {})

  function atualizar(exercicioId, campoId, valor) {
    setRespostas({
      ...(respostas || {}),
      [exercicioId]: {
        ...((respostas || {})[exercicioId] || {}),
        [campoId]: valor,
        _atualizadoEm: new Date().toISOString(),
      },
    })
  }

  const preenchidos = EXERCICIOS.filter((e) => {
    const r = (respostas || {})[e.id]
    return r && e.campos.some((c) => (r[c.id] || '').trim().length > 0)
  }).length

  return (
    <div>
      <div className="page-head no-print" data-printable="false">
        <div className="page-eyebrow">Prática</div>
        <h1 className="page-title">Exercícios</h1>
        <p className="page-sub">
          Aplicados ao seu negócio, não a um caso fictício. As respostas são salvas
          automaticamente neste navegador e podem ser impressas em PDF para
          apresentar ao time.
        </p>
      </div>

      <div
        className="card no-print"
        data-printable="false"
        style={{ marginBottom: 'var(--sp-6)' }}
      >
        <div className="row-between">
          <div>
            <strong>
              {preenchidos} de {EXERCICIOS.length} exercícios iniciados
            </strong>
            <div className="small muted">
              Cada exercício traz modelo de resposta e checklist de qualidade.
            </div>
          </div>
          <PrintButton
            titulo="Growth OS — Exercícios preenchidos"
            rotulo="Baixar tudo em PDF"
            className="btn btn-ghost"
          />
        </div>
      </div>

      <div data-printable="true">
        <PrintHead
          titulo="Exercícios de Growth"
          subtitulo="Respostas preenchidas"
        />

        <div className="stack-lg">
          {EXERCICIOS.map((ex) => {
            const r = (respostas || {})[ex.id] || {}
            const temResposta = ex.campos.some((c) => (r[c.id] || '').trim())

            return (
              <section className="exercise-item" id={ex.id} key={ex.id}>
                <div className="row-between" style={{ marginBottom: 'var(--sp-3)' }}>
                  <div className="tag-row">
                    <span className="tag tag-purple">{ex.etapaNome}</span>
                    <span className="tag">
                      <IconRelogio style={{ width: 12, height: 12 }} />
                      {ex.tempo} min
                    </span>
                    <span className="tag">{ex.dificuldade}</span>
                  </div>
                  {temResposta && (
                    <span className="salvo-badge no-print">
                      <IconCheck style={{ width: 13, height: 13 }} /> salvo
                    </span>
                  )}
                </div>

                <h2 style={{ fontSize: 'var(--fs-xl)' }}>{ex.titulo}</h2>
                <p className="soft">{ex.contexto}</p>

                <div className="callout callout-brand">
                  <div className="callout-title">Enunciado</div>
                  <p style={{ marginBottom: 0 }}>{ex.enunciado}</p>
                </div>

                {ex.campos.map((campo) => (
                  <div className="exercise-campo" key={campo.id}>
                    <label htmlFor={`${ex.id}-${campo.id}`}>{campo.rotulo}</label>
                    <textarea
                      id={`${ex.id}-${campo.id}`}
                      rows={campo.linhas || 3}
                      value={r[campo.id] || ''}
                      onChange={(e) => atualizar(ex.id, campo.id, e.target.value)}
                      placeholder={campo.dica || ''}
                    />
                    {campo.dica && <div className="field-hint">{campo.dica}</div>}
                  </div>
                ))}

                {ex.modeloResposta && (
                  <details className="modelo-resposta no-print" data-printable="false">
                    <summary>
                      Ver modelo de resposta (tente responder antes de abrir)
                    </summary>
                    <div className="modelo-resposta-corpo">
                      <BlockRenderer blocos={ex.modeloResposta} className="" />
                    </div>
                  </details>
                )}

                {ex.checklistQualidade && (
                  <div style={{ marginTop: 'var(--sp-4)' }}>
                    <h4>Checklist de qualidade da sua resposta</h4>
                    <ul className="checklist">
                      {ex.checklistQualidade.map((c, i) => (
                        <li key={i}>
                          <span className="checklist-box" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {ex.aulasRelacionadas?.length > 0 && (
                  <div
                    className="row no-print"
                    data-printable="false"
                    style={{ marginTop: 'var(--sp-3)' }}
                  >
                    <span className="xs muted">Aulas relacionadas:</span>
                    {ex.aulasRelacionadas.map((id) =>
                      AULAS_POR_ID[id] ? (
                        <Link key={id} to={`/aula/${id}`} className="tag tag-brand">
                          {AULAS_POR_ID[id].titulo}
                        </Link>
                      ) : null
                    )}
                  </div>
                )}
              </section>
            )
          })}
        </div>

        <PrintFoot texto="Growth OS — Exercícios" />
      </div>
    </div>
  )
}
