import { Link, useParams } from 'react-router-dom'
import { getCaso, ETAPAS_FUNIL, MODELOS_NEGOCIO } from '../content/casos.js'
import { PrintButton, PrintFoot, PrintHead } from '../components/Printable.jsx'
import NaoEncontrado from './NaoEncontrado.jsx'

const BLOCOS = [
  { chave: 'contexto', rotulo: 'Contexto' },
  { chave: 'problema', rotulo: 'O problema' },
  { chave: 'hipotese', rotulo: 'A hipótese' },
]

export default function Caso() {
  const { casoId } = useParams()
  const caso = getCaso(casoId)

  if (!caso) return <NaoEncontrado />

  return (
    <article className="reading">
      <nav className="crumbs no-print" data-printable="false">
        <Link to="/casos">Casos</Link>
        <span className="crumbs-sep">/</span>
        <span>{caso.setor}</span>
      </nav>

      <div data-printable="true">
        <PrintHead
          titulo={`${caso.empresa} — ${caso.titulo}`}
          subtitulo={`${caso.setor} · ${caso.pais} · ${caso.epoca}`}
        />

        <header className="case-hero">
          <div className="row-between" style={{ marginBottom: 'var(--sp-3)' }}>
            <div className="tag-row">
              <span className="tag tag-brand">
                {ETAPAS_FUNIL.find((e) => e.id === caso.etapaFunil)?.nome}
              </span>
              {(caso.modelos || []).map((m) => (
                <span key={m} className="tag">
                  {MODELOS_NEGOCIO.find((x) => x.id === m)?.nome || m}
                </span>
              ))}
            </div>
            <div className="no-print" data-printable="false">
              <PrintButton titulo={`Growth OS — ${caso.empresa}`} />
            </div>
          </div>

          <h1 className="case-empresa">{caso.empresa}</h1>
          <p className="page-sub" style={{ marginBottom: 'var(--sp-3)' }}>
            {caso.titulo}
          </p>
          <div className="small muted">
            {caso.setor} · {caso.pais} · {caso.epoca}
          </div>
        </header>

        {BLOCOS.map(({ chave, rotulo }) =>
          caso[chave] ? (
            <section className="case-block" key={chave}>
              <div className="case-block-rotulo">{rotulo}</div>
              <p>{caso[chave]}</p>
            </section>
          ) : null
        )}

        {caso.acoes?.length > 0 && (
          <section className="case-block">
            <div className="case-block-rotulo">O que fizeram</div>
            <ul className="lista-marcada">
              {caso.acoes.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="case-block">
          <div className="case-block-rotulo">Resultado</div>
          <p>{caso.resultado}</p>
          {caso.numeros?.length > 0 && (
            <div className="case-numeros">
              {caso.numeros.map((n, i) => (
                <div key={i} className="case-numero">
                  <div className="case-numero-valor">{n.valor}</div>
                  <div className="case-numero-rotulo">{n.rotulo}</div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="callout callout-brand avoid-break">
          <div className="callout-title">O princípio replicável</div>
          <p style={{ marginBottom: 0, fontSize: 'var(--fs-md)' }}>{caso.principio}</p>
        </section>

        {caso.aplicar?.length > 0 && (
          <section className="callout callout-ok avoid-break">
            <div className="callout-title">Como aplicar no seu negócio</div>
            <ul style={{ marginBottom: 0 }}>
              {caso.aplicar.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </section>
        )}

        {caso.fonte && (
          <p className="fonte-nota">
            <strong>Fonte:</strong> {caso.fonte}
          </p>
        )}

        <PrintFoot texto={`Growth OS — Caso ${caso.empresa}`} />
      </div>

      <div className="no-print" data-printable="false" style={{ marginTop: 'var(--sp-6)' }}>
        <Link to="/casos" className="btn btn-ghost">
          ← Voltar para todos os casos
        </Link>
      </div>
    </article>
  )
}
