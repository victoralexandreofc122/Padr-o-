import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TEMAS, CATEGORIAS_TEMA } from '../content/temas/index.js'
import { IconRelogio } from '../components/Icons.jsx'

export default function Temas() {
  const [categoria, setCategoria] = useState('todas')

  const filtrados =
    categoria === 'todas' ? TEMAS : TEMAS.filter((t) => t.categoria === categoria)

  const categoriasComTema = CATEGORIAS_TEMA.filter((c) =>
    TEMAS.some((t) => t.categoria === c)
  )

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Aprofundamento</div>
        <h1 className="page-title">Temas específicos</h1>
        <p className="page-sub">
          Conteúdos que atravessam a trilha: o que muda em cada modelo de negócio e
          como funcionam as disciplinas que sustentam growth na prática.
        </p>
      </div>

      <div className="pill-nav">
        <button
          className="pill"
          aria-pressed={categoria === 'todas'}
          onClick={() => setCategoria('todas')}
        >
          Todos ({TEMAS.length})
        </button>
        {categoriasComTema.map((c) => (
          <button
            key={c}
            className="pill"
            aria-pressed={categoria === c}
            onClick={() => setCategoria(c)}
          >
            {c} ({TEMAS.filter((t) => t.categoria === c).length})
          </button>
        ))}
      </div>

      {filtrados.length === 0 ? (
        <div className="empty">
          <h3>Nenhum tema nesta categoria ainda</h3>
          <p>Novos temas são adicionados continuamente.</p>
        </div>
      ) : (
        <div className="grid grid-2">
          {filtrados.map((tema) => (
            <Link key={tema.id} to={`/tema/${tema.id}`} className="card card-link">
              <div className="row-between" style={{ marginBottom: 'var(--sp-2)' }}>
                <span className="tag tag-purple">{tema.categoria}</span>
                <span className="tag nowrap">
                  <IconRelogio style={{ width: 12, height: 12 }} />
                  {tema.duracao} min
                </span>
              </div>
              <div className="card-title">{tema.titulo}</div>
              <p className="card-text">{tema.resumo}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
