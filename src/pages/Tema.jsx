import { Link, useParams } from 'react-router-dom'
import BlockRenderer, { extrairIndice } from '../components/BlockRenderer.jsx'
import { PrintButton, PrintFoot, PrintHead } from '../components/Printable.jsx'
import { getTema } from '../content/temas/index.js'
import { getAula } from '../content/aulas/index.js'
import { getCaso } from '../content/casos.js'
import NaoEncontrado from './NaoEncontrado.jsx'
import { IconRelogio } from '../components/Icons.jsx'

export default function Tema() {
  const { temaId } = useParams()
  const tema = getTema(temaId)

  if (!tema) return <NaoEncontrado />

  const indice = extrairIndice(tema.blocos)
  const aulas = (tema.relacionados?.aulas || []).map(getAula).filter(Boolean)
  const casos = (tema.relacionados?.casos || []).map(getCaso).filter(Boolean)

  return (
    <div className="with-sidebar">
      <aside className="sidebar no-print" data-printable="false">
        {indice.length > 0 && (
          <div className="sidebar-group">
            <p className="sidebar-group-title">Neste tema</p>
            {indice.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="sidebar-link">
                <span className="sidebar-dot" />
                <span>{item.texto}</span>
              </a>
            ))}
          </div>
        )}
      </aside>

      <article>
        <nav className="crumbs no-print" data-printable="false">
          <Link to="/temas">Temas</Link>
          <span className="crumbs-sep">/</span>
          <span>{tema.categoria}</span>
        </nav>

        <div data-printable="true">
          <PrintHead titulo={tema.titulo} subtitulo={tema.categoria} />

          <header className="page-head">
            <div className="row-between">
              <div style={{ flex: 1, minWidth: 260 }}>
                <div className="page-eyebrow">{tema.categoria}</div>
                <h1 className="page-title">{tema.titulo}</h1>
                <p className="page-sub">{tema.resumo}</p>
              </div>
              <div className="no-print" data-printable="false">
                <PrintButton titulo={`Growth OS — ${tema.titulo}`} />
              </div>
            </div>
            <div className="tag-row" style={{ marginTop: 'var(--sp-4)' }}>
              <span className="tag">
                <IconRelogio style={{ width: 12, height: 12 }} />
                {tema.duracao} min
              </span>
              {(tema.tags || []).map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </header>

          <BlockRenderer blocos={tema.blocos} />

          {tema.aplicarHoje?.length > 0 && (
            <section className="callout callout-ok avoid-break" style={{ marginTop: 'var(--sp-5)' }}>
              <div className="callout-title">Aplique hoje no seu negócio</div>
              <ol style={{ marginBottom: 0 }}>
                {tema.aplicarHoje.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ol>
            </section>
          )}

          <PrintFoot texto={`Growth OS — ${tema.titulo}`} />
        </div>

        {(aulas.length > 0 || casos.length > 0) && (
          <section className="no-print" data-printable="false" style={{ marginTop: 'var(--sp-6)' }}>
            <h3 className="section-title">Continue por aqui</h3>
            <div className="grid grid-2">
              {aulas.map((a) => (
                <Link key={a.id} to={`/aula/${a.id}`} className="card card-sm card-link">
                  <span className="tag tag-brand">Aula</span>
                  <div className="card-title" style={{ marginTop: 'var(--sp-2)', marginBottom: 2 }}>
                    {a.titulo}
                  </div>
                  <p className="card-text small">{a.resumo}</p>
                </Link>
              ))}
              {casos.map((c) => (
                <Link key={c.id} to={`/caso/${c.id}`} className="card card-sm card-link">
                  <span className="tag tag-accent">Caso</span>
                  <div className="card-title" style={{ marginTop: 'var(--sp-2)', marginBottom: 2 }}>
                    {c.empresa}
                  </div>
                  <p className="card-text small">{c.titulo}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  )
}
