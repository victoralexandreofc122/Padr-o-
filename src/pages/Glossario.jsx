import { useMemo, useState } from 'react'
import { CATEGORIAS_GLOSSARIO, GLOSSARIO } from '../content/glossario.js'
import { normalizar } from '../lib/format.js'

export default function Glossario() {
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('todas')

  const filtrados = useMemo(() => {
    const q = normalizar(busca).trim()
    return GLOSSARIO.filter((g) => {
      if (categoria !== 'todas' && g.categoria !== categoria) return false
      if (q) {
        const alvo = normalizar(
          `${g.termo} ${g.sigla || ''} ${g.definicao} ${(g.sinonimos || []).join(' ')}`
        )
        if (!alvo.includes(q)) return false
      }
      return true
    }).sort((a, b) => a.termo.localeCompare(b.termo, 'pt-BR'))
  }, [busca, categoria])

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Referência</div>
        <h1 className="page-title">Glossário</h1>
        <p className="page-sub">
          {GLOSSARIO.length} termos de growth marketing explicados em português,
          sem jargão desnecessário.
        </p>
      </div>

      <div className="field" style={{ marginBottom: 'var(--sp-4)' }}>
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar termo ou sigla…"
          aria-label="Buscar no glossário"
        />
      </div>

      <div className="pill-nav">
        <button
          className="pill"
          aria-pressed={categoria === 'todas'}
          onClick={() => setCategoria('todas')}
        >
          Todas ({GLOSSARIO.length})
        </button>
        {CATEGORIAS_GLOSSARIO.map((c) => (
          <button
            key={c}
            className="pill"
            aria-pressed={categoria === c}
            onClick={() => setCategoria(c)}
          >
            {c} ({GLOSSARIO.filter((g) => g.categoria === c).length})
          </button>
        ))}
      </div>

      <p className="small muted" style={{ marginBottom: 'var(--sp-4)' }}>
        {filtrados.length} {filtrados.length === 1 ? 'termo' : 'termos'}
      </p>

      {filtrados.length === 0 ? (
        <div className="empty">
          <h3>Nenhum termo encontrado</h3>
          <p>Tente outra palavra ou limpe os filtros.</p>
        </div>
      ) : (
        <div className="grid grid-2">
          {filtrados.map((g) => (
            <div className="card card-sm" id={g.id} key={g.id}>
              <div className="row-between" style={{ marginBottom: 'var(--sp-2)' }}>
                <h3 className="card-title" style={{ margin: 0, fontSize: 'var(--fs-md)' }}>
                  {g.termo}
                  {g.sigla && g.sigla !== g.termo && (
                    <span className="muted"> ({g.sigla})</span>
                  )}
                </h3>
                <span className="tag">{g.categoria}</span>
              </div>
              <p className="card-text small">{g.definicao}</p>
              {g.sinonimos?.length > 0 && (
                <p className="xs muted" style={{ marginTop: 'var(--sp-2)', marginBottom: 0 }}>
                  Também conhecido como: {g.sinonimos.join(', ')}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
