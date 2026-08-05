/**
 * Barras horizontais simples — usado para os scores por dimensão.
 * dados: [{ rotulo, valor (0-max), cor? }]
 */
export default function Bars({ dados = [], max = 100, sufixo = '' }) {
  if (!dados.length) return null

  return (
    <div>
      {dados.map((d, i) => {
        const largura = Math.max(0, Math.min(100, (d.valor / max) * 100))
        return (
          <div className="dim-linha" key={d.rotulo + i}>
            <div className="dim-nome">{d.rotulo}</div>
            <div className="progress progress-lg">
              <div
                className="progress-bar"
                style={{
                  width: `${largura}%`,
                  background: d.cor ? `var(--${d.cor})` : 'var(--brand)',
                }}
              />
            </div>
            <div
              className="dim-score"
              style={{ color: d.cor ? `var(--${d.cor})` : 'var(--text)' }}
            >
              {Math.round(d.valor)}
              {sufixo}
            </div>
          </div>
        )
      })}
    </div>
  )
}
