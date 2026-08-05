import { Link, useParams } from 'react-router-dom'
import { ETAPAS_POR_ID } from '../content/trilha.js'
import { AULAS_POR_ID } from '../content/aulas/index.js'
import { quizDaEtapa } from '../content/quizzes/index.js'
import { exerciciosDaEtapa } from '../content/exercicios/index.js'
import { useProgresso } from '../lib/progresso.js'
import NaoEncontrado from './NaoEncontrado.jsx'
import { IconCheckCirculo, IconProva, IconCaneta } from '../components/Icons.jsx'

export default function Etapa() {
  const { etapaId } = useParams()
  const etapa = ETAPAS_POR_ID[etapaId]
  const { concluida, progressoEtapa } = useProgresso()

  if (!etapa) return <NaoEncontrado />

  const p = progressoEtapa(etapa.id)
  const quiz = quizDaEtapa(etapa.id)
  const exercicios = exerciciosDaEtapa(etapa.id)

  return (
    <div>
      <nav className="crumbs">
        <Link to="/trilha">Trilha</Link>
        <span className="crumbs-sep">/</span>
        <span>Etapa {etapa.numero}</span>
      </nav>

      <div className="page-head">
        <div className="page-eyebrow">Etapa {etapa.numero} de 6</div>
        <h1 className="page-title">{etapa.titulo}</h1>
        <p className="page-sub">{etapa.resumo}</p>
      </div>

      <div className="callout callout-brand">
        <div className="callout-title">O que você sai sabendo</div>
        <p style={{ marginBottom: 0 }}>{etapa.objetivo}</p>
      </div>

      <div className="card" style={{ marginBottom: 'var(--sp-6)' }}>
        <div className="row-between" style={{ marginBottom: 'var(--sp-3)' }}>
          <strong>
            {p.feitas} de {p.total} aulas concluídas
          </strong>
          <span className="tag tag-brand">{p.pct}%</span>
        </div>
        <div className="progress">
          <div className="progress-bar" style={{ width: `${p.pct}%` }} />
        </div>
      </div>

      <h2 className="section-title">Aulas</h2>
      <div className="stack-sm" style={{ marginBottom: 'var(--sp-6)' }}>
        {etapa.aulas.map((aulaId, i) => {
          const aula = AULAS_POR_ID[aulaId]
          if (!aula) {
            return (
              <div key={aulaId} className="card card-sm" style={{ opacity: 0.55 }}>
                <span className="small muted">
                  {etapa.numero}.{i + 1} · Aula em produção
                </span>
              </div>
            )
          }
          return (
            <Link key={aulaId} to={`/aula/${aulaId}`} className="card card-link">
              <div className="row-between">
                <div className="row" style={{ gap: 'var(--sp-3)', flex: 1 }}>
                  {concluida(aulaId) ? (
                    <IconCheckCirculo
                      style={{ width: 20, height: 20, color: 'var(--brand)', flexShrink: 0 }}
                    />
                  ) : (
                    <span className="muted mono" style={{ width: 20, flexShrink: 0 }}>
                      {etapa.numero}.{i + 1}
                    </span>
                  )}
                  <div>
                    <div className="card-title" style={{ marginBottom: 2 }}>
                      {aula.titulo}
                    </div>
                    <p className="card-text">{aula.resumo}</p>
                  </div>
                </div>
                <span className="tag nowrap">{aula.duracao} min</span>
              </div>
            </Link>
          )
        })}
      </div>

      <div className="grid grid-2">
        {quiz && (
          <Link to={`/teste/${quiz.id}`} className="card card-link">
            <div className="row" style={{ marginBottom: 'var(--sp-2)' }}>
              <IconProva style={{ width: 18, height: 18, color: 'var(--accent)' }} />
              <span className="card-title" style={{ margin: 0 }}>
                Teste desta etapa
              </span>
            </div>
            <p className="card-text">
              {quiz.questoes.length} questões · nota de corte {quiz.notaCorte}%.
              Explicação em todas as alternativas.
            </p>
          </Link>
        )}

        {exercicios.length > 0 && (
          <Link to="/exercicios" className="card card-link">
            <div className="row" style={{ marginBottom: 'var(--sp-2)' }}>
              <IconCaneta style={{ width: 18, height: 18, color: 'var(--purple)' }} />
              <span className="card-title" style={{ margin: 0 }}>
                Exercícios práticos
              </span>
            </div>
            <p className="card-text">
              {exercicios.length}{' '}
              {exercicios.length === 1 ? 'exercício' : 'exercícios'} para aplicar no
              seu negócio, com modelo de resposta.
            </p>
          </Link>
        )}
      </div>
    </div>
  )
}
