import { Link, useParams } from 'react-router-dom'
import BlockRenderer from '../components/BlockRenderer.jsx'
import { PrintButton, PrintFoot, PrintHead } from '../components/Printable.jsx'
import { MATERIAIS_POR_ID } from '../content/materiais.js'
import { baixarCSVMatriz } from '../lib/csv.js'
import NaoEncontrado from './NaoEncontrado.jsx'
import { IconDownload } from '../components/Icons.jsx'

export default function Material() {
  const { materialId } = useParams()
  const material = MATERIAIS_POR_ID[materialId]

  if (!material) return <NaoEncontrado />

  return (
    <article className="reading">
      <nav className="crumbs no-print" data-printable="false">
        <Link to="/biblioteca">Biblioteca</Link>
        <span className="crumbs-sep">/</span>
        <span>{material.tipoRotulo}</span>
      </nav>

      <div data-printable="true">
        <PrintHead titulo={material.titulo} subtitulo={material.tipoRotulo} />

        <header className="page-head">
          <div className="row-between">
            <div style={{ flex: 1, minWidth: 250 }}>
              <div className="page-eyebrow">{material.tipoRotulo}</div>
              <h1 className="page-title">{material.titulo}</h1>
              <p className="page-sub">{material.resumo}</p>
            </div>
            <div className="row no-print" data-printable="false">
              {material.csv && (
                <button
                  className="btn btn-sm"
                  onClick={() => baixarCSVMatriz(material.csv.nome, material.csv.matriz)}
                >
                  <IconDownload style={{ width: 14, height: 14 }} />
                  Baixar CSV
                </button>
              )}
              <PrintButton titulo={`Growth OS — ${material.titulo}`} />
            </div>
          </div>
        </header>

        {material.csv && (
          <section className="card" style={{ marginBottom: 'var(--sp-5)' }}>
            <h3 className="card-title">Estrutura da planilha</h3>
            <div className="table-wrap" style={{ border: 'none' }}>
              <table>
                <thead>
                  <tr>
                    {material.csv.matriz[0].map((c, i) => (
                      <th key={i}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {material.csv.matriz.slice(1).map((linha, i) => (
                    <tr key={i}>
                      {linha.map((c, j) => (
                        <td key={j}>{c || <span className="muted">—</span>}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="small muted" style={{ marginTop: 'var(--sp-3)', marginBottom: 0 }}>
              O CSV usa ponto e vírgula como separador, o que faz o Excel em
              português abrir o arquivo já com as colunas separadas.
            </p>
          </section>
        )}

        <BlockRenderer blocos={material.blocos || []} />

        <PrintFoot texto={`Growth OS — ${material.titulo}`} />
      </div>

      <div className="no-print" data-printable="false" style={{ marginTop: 'var(--sp-6)' }}>
        <Link to="/biblioteca" className="btn btn-ghost">
          ← Voltar para a biblioteca
        </Link>
      </div>
    </article>
  )
}
