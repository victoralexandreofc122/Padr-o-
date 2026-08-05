import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { buscar, TOTAL_INDEXADO } from '../lib/busca.js'
import { IconBusca } from './Icons.jsx'

const SUGESTOES = [
  'retenção',
  'CAC',
  'aha moment',
  'north star',
  'teste A/B',
  'churn',
  'ICE',
  'onboarding',
]

export default function BuscaGlobal({ aoFechar }) {
  const [consulta, setConsulta] = useState('')
  const [ativo, setAtivo] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  const resultados = useMemo(() => buscar(consulta), [consulta])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    setAtivo(0)
  }, [consulta])

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      aoFechar()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setAtivo((i) => Math.min(i + 1, resultados.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setAtivo((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && resultados[ativo]) {
      e.preventDefault()
      navigate(resultados[ativo].destino)
      aoFechar()
    }
  }

  return (
    <div
      className="search-overlay no-print"
      onClick={(e) => e.target === e.currentTarget && aoFechar()}
      role="dialog"
      aria-modal="true"
      aria-label="Busca no conteúdo"
    >
      <div className="search-panel">
        <div className="search-input-wrap">
          <IconBusca />
          <input
            ref={inputRef}
            type="search"
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={`Buscar em ${TOTAL_INDEXADO} conteúdos: aulas, casos, KPIs, glossário…`}
            aria-label="Buscar"
          />
        </div>

        <div className="search-results">
          {consulta.length < 2 ? (
            <div style={{ padding: 'var(--sp-4)' }}>
              <div className="xs muted" style={{ marginBottom: 'var(--sp-3)' }}>
                SUGESTÕES
              </div>
              <div className="tag-row">
                {SUGESTOES.map((s) => (
                  <button key={s} className="pill" onClick={() => setConsulta(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : resultados.length === 0 ? (
            <div style={{ padding: 'var(--sp-5)' }} className="muted center">
              Nenhum resultado para <strong>{consulta}</strong>.
            </div>
          ) : (
            resultados.map((r, i) => (
              <button
                key={r.destino + i}
                className={'search-item' + (i === ativo ? ' is-active' : '')}
                style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', font: 'inherit', cursor: 'pointer' }}
                onMouseEnter={() => setAtivo(i)}
                onClick={() => {
                  navigate(r.destino)
                  aoFechar()
                }}
              >
                <div className="search-item-title">{r.titulo}</div>
                <div className="search-item-meta">
                  <span className="tag">{r.tipo}</span>
                  <span>{r.subtitulo}</span>
                </div>
              </button>
            ))
          )}
        </div>

        <div className="search-foot">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> navegar
          </span>
          <span>
            <kbd>Enter</kbd> abrir
          </span>
          <span>
            <kbd>Esc</kbd> fechar
          </span>
        </div>
      </div>
    </div>
  )
}
