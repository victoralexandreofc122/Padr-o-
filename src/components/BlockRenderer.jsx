/* ==========================================================================
   Growth OS — Renderizador de blocos de conteudo
   Todo o conteudo editorial e dado (arrays de blocos), nao JSX. Isso mantem
   o estilo uniforme entre dezenas de aulas, permite busca no texto e faz
   qualquer pagina imprimir bem com o mesmo CSS.
   ========================================================================== */

import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { slug } from '../lib/format.js'
import { IconCheck } from './Icons.jsx'

/**
 * Markdown inline minimo: **negrito**, *italico*, `codigo`, [texto](destino).
 * Destinos internos comecam com "/" e viram <Link>.
 */
export function TextoRico({ children }) {
  const texto = String(children ?? '')
  const partes = []
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g
  let ultimo = 0
  let m

  while ((m = regex.exec(texto)) !== null) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index))
    const token = m[0]

    if (token.startsWith('**')) {
      partes.push(<strong key={m.index}>{token.slice(2, -2)}</strong>)
    } else if (token.startsWith('`')) {
      partes.push(<code key={m.index}>{token.slice(1, -1)}</code>)
    } else if (token.startsWith('[')) {
      const [, rotulo, destino] = token.match(/\[([^\]]+)\]\(([^)]+)\)/)
      partes.push(
        destino.startsWith('/') ? (
          <Link key={m.index} to={destino}>
            {rotulo}
          </Link>
        ) : (
          <a key={m.index} href={destino} target="_blank" rel="noopener noreferrer">
            {rotulo}
          </a>
        )
      )
    } else {
      partes.push(<em key={m.index}>{token.slice(1, -1)}</em>)
    }
    ultimo = m.index + token.length
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo))

  return <>{partes.map((p, i) => (typeof p === 'string' ? <Fragment key={i}>{p}</Fragment> : p))}</>
}

function Bloco({ b }) {
  switch (b.t) {
    case 'h2':
      return <h2 id={b.id || slug(b.texto)}>{b.texto}</h2>

    case 'h3':
      return <h3 id={b.id || slug(b.texto)}>{b.texto}</h3>

    case 'h4':
      return <h4>{b.texto}</h4>

    case 'p':
      return (
        <p>
          <TextoRico>{b.texto}</TextoRico>
        </p>
      )

    case 'ul':
      return (
        <ul className="lista-marcada">
          {b.itens.map((item, i) => (
            <li key={i}>
              <TextoRico>{item}</TextoRico>
            </li>
          ))}
        </ul>
      )

    case 'ol':
      return (
        <ol className="lista-numerada">
          {b.itens.map((item, i) => (
            <li key={i}>
              <TextoRico>{item}</TextoRico>
            </li>
          ))}
        </ol>
      )

    case 'callout':
      return (
        <div className={`callout callout-${b.variante || 'info'}`}>
          {b.titulo && <div className="callout-title">{b.titulo}</div>}
          {b.texto && (
            <p>
              <TextoRico>{b.texto}</TextoRico>
            </p>
          )}
          {b.itens && (
            <ul>
              {b.itens.map((item, i) => (
                <li key={i}>
                  <TextoRico>{item}</TextoRico>
                </li>
              ))}
            </ul>
          )}
        </div>
      )

    case 'formula':
      return (
        <div className="formula">
          {b.nome && <div className="formula-nome">{b.nome}</div>}
          <div className="formula-corpo">{b.corpo}</div>
          {b.nota && <div className="formula-nota">{b.nota}</div>}
        </div>
      )

    case 'exemplo':
      return (
        <div className="exemplo">
          <div className="exemplo-rotulo">{b.rotulo || 'Exemplo prático'}</div>
          {b.titulo && <h4 style={{ marginTop: 0 }}>{b.titulo}</h4>}
          {b.texto && (
            <p>
              <TextoRico>{b.texto}</TextoRico>
            </p>
          )}
          {b.itens && (
            <ul>
              {b.itens.map((item, i) => (
                <li key={i}>
                  <TextoRico>{item}</TextoRico>
                </li>
              ))}
            </ul>
          )}
        </div>
      )

    case 'citacao':
      return (
        <blockquote className="citacao">
          <TextoRico>{b.texto}</TextoRico>
          {b.autor && <span className="citacao-autor">— {b.autor}</span>}
        </blockquote>
      )

    case 'tabela':
      return (
        <div className="table-wrap" style={{ marginBottom: 'var(--sp-4)' }}>
          <table>
            <thead>
              <tr>
                {b.colunas.map((c, i) => (
                  <th key={i} className={b.alinharNum?.includes(i) ? 'num' : undefined}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.linhas.map((linha, i) => (
                <tr key={i}>
                  {linha.map((celula, j) => (
                    <td key={j} className={b.alinharNum?.includes(j) ? 'num' : undefined}>
                      <TextoRico>{celula}</TextoRico>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {b.nota && <p className="fonte-nota">{b.nota}</p>}
        </div>
      )

    case 'checklist':
      return (
        <ul className="checklist">
          {b.itens.map((item, i) => (
            <li key={i}>
              <span className="checklist-box" />
              <span>
                <TextoRico>{item}</TextoRico>
              </span>
            </li>
          ))}
        </ul>
      )

    case 'comparacao':
      return (
        <div className="comparacao">
          <div className="comparacao-col bom">
            <div className="comparacao-titulo">
              <IconCheck style={{ width: 15, height: 15 }} />
              {b.bom.titulo || 'Faça assim'}
            </div>
            <ul>
              {b.bom.itens.map((item, i) => (
                <li key={i}>
                  <TextoRico>{item}</TextoRico>
                </li>
              ))}
            </ul>
          </div>
          <div className="comparacao-col ruim">
            <div className="comparacao-titulo">✕ {b.ruim.titulo || 'Evite'}</div>
            <ul>
              {b.ruim.itens.map((item, i) => (
                <li key={i}>
                  <TextoRico>{item}</TextoRico>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )

    case 'passos':
      return (
        <div className="passos">
          {b.itens.map((passo, i) => (
            <div className="passo" key={i}>
              <div>
                <div className="passo-titulo">{passo.titulo}</div>
                <p className="passo-texto">
                  <TextoRico>{passo.texto}</TextoRico>
                </p>
              </div>
            </div>
          ))}
        </div>
      )

    case 'divisor':
      return <hr />

    default:
      return null
  }
}

export default function BlockRenderer({ blocos = [], className = 'prosa' }) {
  return (
    <div className={className}>
      {blocos.map((b, i) => (
        <Bloco key={i} b={b} />
      ))}
    </div>
  )
}

/** Extrai os H2 para montar o indice da aula. */
export function extrairIndice(blocos = []) {
  return blocos
    .filter((b) => b.t === 'h2')
    .map((b) => ({ id: b.id || slug(b.texto), texto: b.texto }))
}

/** Texto puro de um array de blocos — usado pela busca global. */
export function blocosParaTexto(blocos = []) {
  const partes = []
  blocos.forEach((b) => {
    if (b.texto) partes.push(b.texto)
    if (b.titulo) partes.push(b.titulo)
    if (b.itens) {
      b.itens.forEach((i) =>
        partes.push(typeof i === 'string' ? i : `${i.titulo || ''} ${i.texto || ''}`)
      )
    }
    if (b.corpo) partes.push(b.corpo)
    if (b.linhas) b.linhas.forEach((l) => partes.push(l.join(' ')))
    if (b.bom) partes.push(b.bom.itens.join(' '))
    if (b.ruim) partes.push(b.ruim.itens.join(' '))
  })
  return partes.join(' ')
}
