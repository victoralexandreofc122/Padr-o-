import { Link } from 'react-router-dom'
import { QUIZZES } from '../content/quizzes/index.js'
import { ETAPAS_POR_ID } from '../content/trilha.js'
import { KEYS, useStored } from '../lib/storage.js'
import { data } from '../lib/format.js'
import { IconProva, IconTrofeu } from '../components/Icons.jsx'

export default function Testes() {
  const [resultados] = useStored(KEYS.quizzes, {})

  const feitos = Object.values(resultados || {}).filter((r) => r?.aprovado).length

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Avaliação</div>
        <h1 className="page-title">Testes</h1>
        <p className="page-sub">
          Descubra o que realmente fixou. Todas as alternativas trazem explicação —
          inclusive as erradas, que é onde está a maior parte do aprendizado.
        </p>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 'var(--sp-6)' }}>
        <div className="stat-tile">
          <div className="stat-valor">{QUIZZES.length}</div>
          <div className="stat-rotulo">Testes disponíveis</div>
        </div>
        <div className="stat-tile">
          <div className="stat-valor" style={{ color: 'var(--brand)' }}>
            {feitos}
          </div>
          <div className="stat-rotulo">Testes aprovados</div>
        </div>
        <div className="stat-tile">
          <div className="stat-valor">
            {QUIZZES.reduce((s, q) => s + q.questoes.length, 0)}
          </div>
          <div className="stat-rotulo">Questões no total</div>
        </div>
        <div className="stat-tile">
          <div className="stat-valor">
            {Math.round(
              (Object.values(resultados || {}).reduce((s, r) => s + (r?.nota || 0), 0) /
                Math.max(1, Object.keys(resultados || {}).length)) || 0
            )}
            %
          </div>
          <div className="stat-rotulo">
            {Object.keys(resultados || {}).length
              ? 'Sua nota média'
              : 'Nenhum teste feito ainda'}
          </div>
        </div>
      </div>

      <div className="stack">
        {QUIZZES.map((quiz) => {
          const r = resultados?.[quiz.id]
          const etapa = ETAPAS_POR_ID[quiz.etapa]
          return (
            <Link key={quiz.id} to={`/teste/${quiz.id}`} className="card card-link">
              <div className="row-between">
                <div className="row" style={{ gap: 'var(--sp-4)', flex: 1 }}>
                  <div
                    className="modulo-icone"
                    style={{
                      margin: 0,
                      background: r?.aprovado ? 'var(--brand-soft)' : 'var(--surface-3)',
                      color: r?.aprovado ? 'var(--brand-text)' : 'var(--text-mute)',
                    }}
                  >
                    {r?.aprovado ? <IconTrofeu /> : <IconProva />}
                  </div>
                  <div>
                    <div className="xs muted">
                      {etapa
                        ? `Etapa ${etapa.numero} · ${etapa.titulo}`
                        : `Exame final · nota de corte ${quiz.notaCorte}%`}
                    </div>
                    <div className="card-title" style={{ marginBottom: 2 }}>
                      {quiz.titulo}
                    </div>
                    <p className="card-text">{quiz.descricao}</p>
                  </div>
                </div>

                <div style={{ textAlign: 'right', minWidth: 120 }}>
                  {r ? (
                    <>
                      <div
                        className="stat-valor"
                        style={{
                          fontSize: 'var(--fs-xl)',
                          color: r.aprovado ? 'var(--ok)' : 'var(--warn)',
                        }}
                      >
                        {r.nota}%
                      </div>
                      <div className="xs muted">
                        {r.aprovado ? 'Aprovado' : 'Refazer'} · {data(r.em)}
                      </div>
                      <div className="xs muted">
                        {r.tentativas}{' '}
                        {r.tentativas === 1 ? 'tentativa' : 'tentativas'}
                      </div>
                    </>
                  ) : (
                    <span className="tag">{quiz.questoes.length} questões</span>
                  )}
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      <div className="callout callout-info" style={{ marginTop: 'var(--sp-6)' }}>
        <div className="callout-title">Como aproveitar melhor</div>
        <p style={{ marginBottom: 0 }}>
          Leia a explicação de todas as alternativas, inclusive quando acertar — elas
          trazem o raciocínio por trás da resposta, que é o que se transfere para o
          seu negócio. Refazer o teste depois de revisar as aulas vale mais do que
          tentar adivinhar na primeira passagem.
        </p>
      </div>
    </div>
  )
}
