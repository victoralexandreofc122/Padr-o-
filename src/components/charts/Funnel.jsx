import { num, pct } from '../../lib/format.js'

/**
 * Funil em HTML/CSS (não SVG): responsivo, acessível e imprime bem.
 * etapas: saída de analisarFunil() — [{ nome, valor, taxaEtapa, taxaTotal, quedaPct }]
 */
export default function Funnel({ etapas = [], destacarGargalo = true }) {
  if (!etapas.length) return null

  const topo = etapas[0].valor || 1
  const gargalo =
    destacarGargalo && etapas.length > 1
      ? etapas.slice(1).reduce((pior, e) => (e.quedaPct > pior.quedaPct ? e : pior))
      : null

  const cores = [
    'var(--series-1)',
    'var(--series-2)',
    'var(--series-4)',
    'var(--series-3)',
    'var(--series-6)',
    'var(--series-5)',
  ]

  return (
    <div>
      {etapas.map((etapa, i) => {
        const largura = Math.max(1.5, (etapa.valor / topo) * 100)
        const ehGargalo = gargalo && gargalo.nome === etapa.nome
        return (
          <div className="funnel-step" key={etapa.nome + i}>
            <div>
              <div className="funnel-name">{etapa.nome}</div>
              {i > 0 && (
                <div className="xs muted">
                  {pct(etapa.taxaEtapa, 1)} da etapa anterior
                </div>
              )}
            </div>

            <div className="funnel-bar-track">
              <div
                className="funnel-bar-fill"
                style={{
                  width: `${largura}%`,
                  background: ehGargalo ? 'var(--danger)' : cores[i % cores.length],
                }}
              />
            </div>

            <div className="funnel-figs">
              <div style={{ fontWeight: 700 }}>{num(etapa.valor)}</div>
              {i > 0 && etapa.perdaAbs > 0 && (
                <div className="funnel-drop">
                  −{num(etapa.perdaAbs)}
                  {ehGargalo && ' · gargalo'}
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
