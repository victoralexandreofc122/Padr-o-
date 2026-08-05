import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CASOS, ETAPAS_FUNIL, MODELOS_NEGOCIO } from '../content/casos.js'

export default function Casos() {
  const [etapa, setEtapa] = useState('todas')
  const [modelo, setModelo] = useState('todos')
  const [busca, setBusca] = useState('')

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return CASOS.filter((c) => {
      if (etapa !== 'todas' && c.etapaFunil !== etapa) return false
      if (modelo !== 'todos' && !(c.modelos || []).includes(modelo)) return false
      if (q) {
        const alvo = `${c.empresa} ${c.titulo} ${c.resumo} ${(c.tags || []).join(' ')} ${c.setor}`.toLowerCase()
        if (!alvo.includes(q)) return false
      }
      return true
    })
  }, [etapa, modelo, busca])

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Aprender com quem já fez</div>
        <h1 className="page-title">Casos de sucesso</h1>
        <p className="page-sub">
          {CASOS.length} casos destrinchados até o princípio replicável. Cada um
          declara a origem dos números — e, quando não existe número público
          confiável, diz isso em vez de inventar.
        </p>
      </div>

      <div className="card" style={{ marginBottom: 'var(--sp-5)' }}>
        <div className="field" style={{ marginBottom: 'var(--sp-4)' }}>
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por empresa, setor ou tática…"
            aria-label="Buscar casos"
          />
        </div>

        <div className="field" style={{ marginBottom: 'var(--sp-4)' }}>
          <label>Etapa do funil</label>
          <div className="pill-nav" style={{ marginBottom: 0 }}>
            <button
              className="pill"
              aria-pressed={etapa === 'todas'}
              onClick={() => setEtapa('todas')}
            >
              Todas
            </button>
            {ETAPAS_FUNIL.map((e) => (
              <button
                key={e.id}
                className="pill"
                aria-pressed={etapa === e.id}
                onClick={() => setEtapa(e.id)}
              >
                {e.nome}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label>Modelo de negócio</label>
          <div className="pill-nav" style={{ marginBottom: 0 }}>
            <button
              className="pill"
              aria-pressed={modelo === 'todos'}
              onClick={() => setModelo('todos')}
            >
              Todos
            </button>
            {MODELOS_NEGOCIO.map((m) => (
              <button
                key={m.id}
                className="pill"
                aria-pressed={modelo === m.id}
                onClick={() => setModelo(m.id)}
              >
                {m.nome}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="small muted" style={{ marginBottom: 'var(--sp-4)' }}>
        {filtrados.length} {filtrados.length === 1 ? 'caso' : 'casos'}
      </p>

      {filtrados.length === 0 ? (
        <div className="empty">
          <h3>Nenhum caso com esses filtros</h3>
          <p>Tente ampliar os critérios ou limpar a busca.</p>
        </div>
      ) : (
        <div className="grid grid-2">
          {filtrados.map((caso) => (
            <Link key={caso.id} to={`/caso/${caso.id}`} className="card card-link">
              <div className="row-between" style={{ marginBottom: 'var(--sp-2)' }}>
                <span className="tag tag-brand">
                  {ETAPAS_FUNIL.find((e) => e.id === caso.etapaFunil)?.nome}
                </span>
                <span className="tag">{caso.epoca}</span>
              </div>
              <div
                className="card-title"
                style={{ fontSize: 'var(--fs-xl)', marginBottom: 2 }}
              >
                {caso.empresa}
              </div>
              <div
                className="small"
                style={{ color: 'var(--text-soft)', marginBottom: 'var(--sp-3)' }}
              >
                {caso.titulo}
              </div>
              <p className="card-text">{caso.resumo}</p>
              <div className="tag-row" style={{ marginTop: 'var(--sp-3)' }}>
                {(caso.tags || []).slice(0, 3).map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
