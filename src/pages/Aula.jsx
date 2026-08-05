import { Link, useParams } from 'react-router-dom'
import BlockRenderer, { extrairIndice } from '../components/BlockRenderer.jsx'
import { PrintButton, PrintFoot, PrintHead } from '../components/Printable.jsx'
import { getAula, AULAS_POR_ID } from '../content/aulas/index.js'
import { ETAPAS_POR_ID, etapaDaAula, vizinhasDaAula } from '../content/trilha.js'
import { getCaso } from '../content/casos.js'
import { getTema } from '../content/temas/index.js'
import { useProgresso } from '../lib/progresso.js'
import { KEYS, useStored } from '../lib/storage.js'
import NaoEncontrado from './NaoEncontrado.jsx'
import {
  IconCheck,
  IconCheckCirculo,
  IconRelogio,
  IconSeta,
  IconSetaEsq,
} from '../components/Icons.jsx'

export default function Aula() {
  const { aulaId } = useParams()
  const aula = getAula(aulaId)
  const { concluida, alternar } = useProgresso()
  const [notas, setNotas] = useStored(KEYS.notas, {})

  if (!aula) return <NaoEncontrado />

  const etapa = ETAPAS_POR_ID[aula.etapa] || etapaDaAula(aulaId)
  const { anterior, proxima, posicao, total } = vizinhasDaAula(aulaId)
  const indice = extrairIndice(aula.blocos)
  const feita = concluida(aulaId)

  const casos = (aula.relacionados?.casos || []).map(getCaso).filter(Boolean)
  const temas = (aula.relacionados?.temas || []).map(getTema).filter(Boolean)

  return (
    <div className="with-sidebar">
      {/* -------------------------------------------------- Sidebar */}
      <aside className="sidebar no-print" data-printable="false">
        {etapa && (
          <div className="sidebar-group">
            <p className="sidebar-group-title">
              Etapa {etapa.numero} · {etapa.titulo}
            </p>
            {etapa.aulas.map((id, i) => {
              const a = AULAS_POR_ID[id]
              if (!a) return null
              return (
                <Link
                  key={id}
                  to={`/aula/${id}`}
                  className={'sidebar-link' + (id === aulaId ? ' is-active' : '')}
                >
                  {concluida(id) ? (
                    <IconCheck className="sidebar-check" />
                  ) : (
                    <span className="sidebar-dot" />
                  )}
                  <span>
                    {etapa.numero}.{i + 1} {a.titulo}
                  </span>
                </Link>
              )
            })}
          </div>
        )}

        {indice.length > 0 && (
          <div className="sidebar-group">
            <p className="sidebar-group-title">Nesta aula</p>
            {indice.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="sidebar-link">
                <span className="sidebar-dot" />
                <span>{item.texto}</span>
              </a>
            ))}
          </div>
        )}
      </aside>

      {/* -------------------------------------------------- Conteúdo */}
      <article>
        <nav className="crumbs no-print" data-printable="false">
          <Link to="/trilha">Trilha</Link>
          <span className="crumbs-sep">/</span>
          {etapa && (
            <>
              <Link to={`/trilha/${etapa.id}`}>{etapa.titulo}</Link>
              <span className="crumbs-sep">/</span>
            </>
          )}
          <span>
            Aula {posicao} de {total}
          </span>
        </nav>

        <div data-printable="true">
          <PrintHead
            titulo={aula.titulo}
            subtitulo={etapa ? `Etapa ${etapa.numero} — ${etapa.titulo}` : 'Trilha'}
          />

          <header className="page-head">
            <div className="row-between">
              <div style={{ flex: 1, minWidth: 260 }}>
                <div className="page-eyebrow">
                  {etapa ? `Etapa ${etapa.numero} · ${etapa.titulo}` : 'Aula'}
                </div>
                <h1 className="page-title">{aula.titulo}</h1>
                <p className="page-sub">{aula.resumo}</p>
              </div>
              <div className="no-print" data-printable="false">
                <PrintButton titulo={`Growth OS — ${aula.titulo}`} />
              </div>
            </div>

            <div className="tag-row" style={{ marginTop: 'var(--sp-4)' }}>
              <span className="tag">
                <IconRelogio style={{ width: 12, height: 12 }} />
                {aula.duracao} min
              </span>
              {(aula.tags || []).map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </header>

          {aula.objetivos?.length > 0 && (
            <div className="callout callout-brand">
              <div className="callout-title">Objetivos desta aula</div>
              <ul style={{ marginBottom: 0 }}>
                {aula.objetivos.map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </div>
          )}

          <BlockRenderer blocos={aula.blocos} />

          {aula.resumoFinal?.length > 0 && (
            <section className="card avoid-break" style={{ marginTop: 'var(--sp-6)' }}>
              <h3 className="card-title">Resumo da aula</h3>
              <ul className="checklist" style={{ marginBottom: 0 }}>
                {aula.resumoFinal.map((r, i) => (
                  <li key={i}>
                    <IconCheck
                      style={{
                        width: 16,
                        height: 16,
                        color: 'var(--brand)',
                        flexShrink: 0,
                        marginTop: 4,
                      }}
                    />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {aula.aplicarHoje?.length > 0 && (
            <section
              className="callout callout-ok avoid-break"
              style={{ marginTop: 'var(--sp-5)' }}
            >
              <div className="callout-title">Aplique hoje no seu negócio</div>
              <ol style={{ marginBottom: 0 }}>
                {aula.aplicarHoje.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ol>
            </section>
          )}

          <PrintFoot texto={`Growth OS — ${aula.titulo}`} />
        </div>

        {/* ---------------------------------------------- Anotações */}
        <section className="card no-print" data-printable="false" style={{ marginTop: 'var(--sp-6)' }}>
          <h3 className="card-title">Minhas anotações</h3>
          <p className="small muted">
            Salvo automaticamente neste navegador e incluído no backup em Meus dados.
          </p>
          <textarea
            value={notas?.[aulaId] || ''}
            onChange={(e) =>
              setNotas({ ...(notas || {}), [aulaId]: e.target.value })
            }
            placeholder="Como isso se aplica ao meu negócio? O que vou testar primeiro?"
            rows={4}
          />
        </section>

        {/* ---------------------------------------------- Relacionados */}
        {(casos.length > 0 || temas.length > 0) && (
          <section className="no-print" data-printable="false" style={{ marginTop: 'var(--sp-6)' }}>
            <h3 className="section-title">Para se aprofundar</h3>
            <div className="grid grid-2">
              {casos.map((c) => (
                <Link key={c.id} to={`/caso/${c.id}`} className="card card-sm card-link">
                  <span className="tag tag-accent">Caso</span>
                  <div className="card-title" style={{ marginTop: 'var(--sp-2)', marginBottom: 2 }}>
                    {c.empresa}
                  </div>
                  <p className="card-text small">{c.titulo}</p>
                </Link>
              ))}
              {temas.map((t) => (
                <Link key={t.id} to={`/tema/${t.id}`} className="card card-sm card-link">
                  <span className="tag tag-purple">Tema</span>
                  <div className="card-title" style={{ marginTop: 'var(--sp-2)', marginBottom: 2 }}>
                    {t.titulo}
                  </div>
                  <p className="card-text small">{t.resumo}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ---------------------------------------------- Conclusão + navegação */}
        <div
          className="no-print"
          data-printable="false"
          style={{ marginTop: 'var(--sp-6)' }}
        >
          <button
            className={feita ? 'btn btn-block' : 'btn btn-primary btn-block'}
            onClick={() => alternar(aulaId)}
          >
            <IconCheckCirculo style={{ width: 17, height: 17 }} />
            {feita ? 'Aula concluída — desmarcar' : 'Marcar aula como concluída'}
          </button>

          <div className="aula-nav">
            {anterior && AULAS_POR_ID[anterior] ? (
              <Link to={`/aula/${anterior}`} className="aula-nav-link">
                <div className="aula-nav-rotulo">
                  <IconSetaEsq style={{ width: 12, height: 12 }} /> Anterior
                </div>
                <div className="aula-nav-titulo">
                  {AULAS_POR_ID[anterior].titulo}
                </div>
              </Link>
            ) : (
              <span />
            )}

            {proxima && AULAS_POR_ID[proxima] ? (
              <Link to={`/aula/${proxima}`} className="aula-nav-link prox">
                <div className="aula-nav-rotulo">
                  Próxima <IconSeta style={{ width: 12, height: 12 }} />
                </div>
                <div className="aula-nav-titulo">{AULAS_POR_ID[proxima].titulo}</div>
              </Link>
            ) : (
              <Link to="/trilha" className="aula-nav-link prox">
                <div className="aula-nav-rotulo">Fim desta etapa</div>
                <div className="aula-nav-titulo">Voltar para a trilha</div>
              </Link>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}
