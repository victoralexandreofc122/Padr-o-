import { Link } from 'react-router-dom'
import { ETAPAS, TOTAL_AULAS } from '../content/trilha.js'
import { AULAS_POR_ID } from '../content/aulas/index.js'
import { useProgresso } from '../lib/progresso.js'
import { IconCheckCirculo, IconRelogio } from '../components/Icons.jsx'

export default function Trilha() {
  const { pct, totalConcluidas, progressoEtapa, concluida, proximaAula } =
    useProgresso()

  const minutosTotais = Object.values(AULAS_POR_ID).reduce(
    (s, a) => s + (a.duracao || 0),
    0
  )

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Aprendizado guiado</div>
        <h1 className="page-title">Trilha de Growth Marketing</h1>
        <p className="page-sub">
          Seis etapas em ordem deliberada: você aprende a diagnosticar antes de
          adquirir, e a reter antes de escalar. Cada aula tem exemplos, erros comuns
          e o que fazer hoje no seu negócio.
        </p>
      </div>

      <div className="card" style={{ marginBottom: 'var(--sp-6)' }}>
        <div className="row-between" style={{ marginBottom: 'var(--sp-3)' }}>
          <div>
            <strong>
              {totalConcluidas} de {TOTAL_AULAS} aulas concluídas
            </strong>
            <div className="small muted">
              {Object.keys(AULAS_POR_ID).length} aulas publicadas ·{' '}
              {Math.round(minutosTotais / 60)}h de leitura estimada
            </div>
          </div>
          <div className="stat-valor" style={{ color: 'var(--brand)' }}>
            {pct}%
          </div>
        </div>
        <div className="progress progress-lg">
          <div className="progress-bar" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="stack-lg">
        {ETAPAS.map((etapa) => {
          const p = progressoEtapa(etapa.id)
          return (
            <section key={etapa.id}>
              <div className="row-between" style={{ marginBottom: 'var(--sp-3)' }}>
                <div className="row">
                  <div
                    className="etapa-num"
                    style={{
                      width: 38,
                      height: 38,
                      fontSize: 'var(--fs-md)',
                      background:
                        p.pct === 100 ? 'var(--brand)' : 'var(--surface-3)',
                      color: p.pct === 100 ? '#06210f' : 'var(--text-mute)',
                    }}
                  >
                    {etapa.numero}
                  </div>
                  <div>
                    <h2 style={{ fontSize: 'var(--fs-xl)', margin: 0 }}>
                      <Link
                        to={`/trilha/${etapa.id}`}
                        style={{ color: 'inherit' }}
                      >
                        {etapa.titulo}
                      </Link>
                    </h2>
                    <div className="small muted">{etapa.resumo}</div>
                  </div>
                </div>
                <span className="tag">
                  {p.feitas}/{p.total}
                </span>
              </div>

              <div className="stack-sm">
                {etapa.aulas.map((aulaId, i) => {
                  const aula = AULAS_POR_ID[aulaId]
                  const feita = concluida(aulaId)
                  const ehProxima = proximaAula === aulaId

                  if (!aula) {
                    return (
                      <div
                        key={aulaId}
                        className="card card-sm muted"
                        style={{ opacity: 0.55 }}
                      >
                        <span className="small">
                          {etapa.numero}.{i + 1} · Aula em produção
                        </span>
                      </div>
                    )
                  }

                  return (
                    <Link
                      key={aulaId}
                      to={`/aula/${aulaId}`}
                      className="card card-sm card-link"
                      style={
                        ehProxima
                          ? { borderColor: 'var(--brand)' }
                          : undefined
                      }
                    >
                      <div className="row-between">
                        <div className="row" style={{ gap: 'var(--sp-3)' }}>
                          {feita ? (
                            <IconCheckCirculo
                              style={{
                                width: 18,
                                height: 18,
                                color: 'var(--brand)',
                                flexShrink: 0,
                              }}
                            />
                          ) : (
                            <span
                              className="xs muted mono"
                              style={{ width: 18, textAlign: 'center', flexShrink: 0 }}
                            >
                              {etapa.numero}.{i + 1}
                            </span>
                          )}
                          <div>
                            <div style={{ fontWeight: 600 }}>{aula.titulo}</div>
                            <div className="xs muted">{aula.resumo}</div>
                          </div>
                        </div>
                        <span className="tag nowrap">
                          <IconRelogio style={{ width: 12, height: 12 }} />
                          {aula.duracao} min
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
