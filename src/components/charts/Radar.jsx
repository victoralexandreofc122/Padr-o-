/**
 * Radar em SVG puro — usado no diagnóstico para mostrar as 9 dimensões.
 * dados: [{ rotulo, valor (0-100) }]
 */
export default function Radar({ dados = [], tamanho = 340, referencia = null }) {
  if (!dados.length) return null

  const cx = tamanho / 2
  const cy = tamanho / 2
  const raio = tamanho / 2 - 62
  const n = dados.length
  const aneis = [20, 40, 60, 80, 100]

  const ponto = (indice, valorPct) => {
    // -90° para o primeiro eixo apontar para cima
    const ang = (Math.PI * 2 * indice) / n - Math.PI / 2
    const r = (raio * valorPct) / 100
    return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)]
  }

  const caminho = (valores) =>
    valores
      .map((v, i) => {
        const [x, y] = ponto(i, v)
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ') + ' Z'

  return (
    <div className="chart">
      <svg
        viewBox={`0 0 ${tamanho} ${tamanho}`}
        role="img"
        aria-label={`Radar com ${n} dimensões: ${dados
          .map((d) => `${d.rotulo} ${Math.round(d.valor)}%`)
          .join(', ')}`}
      >
        {/* Teia de fundo */}
        {aneis.map((anel) => (
          <polygon
            key={anel}
            className="radar-web"
            points={dados
              .map((_, i) => ponto(i, anel).map((v) => v.toFixed(1)).join(','))
              .join(' ')}
          />
        ))}

        {/* Raios */}
        {dados.map((_, i) => {
          const [x, y] = ponto(i, 100)
          return (
            <line key={i} className="radar-spoke" x1={cx} y1={cy} x2={x} y2={y} />
          )
        })}

        {/* Linha de referência opcional (ex.: média do mercado ou meta) */}
        {referencia !== null && (
          <path className="radar-ref" d={caminho(dados.map(() => referencia))} />
        )}

        {/* Área dos dados */}
        <path className="radar-area" d={caminho(dados.map((d) => d.valor))} />

        {/* Pontos */}
        {dados.map((d, i) => {
          const [x, y] = ponto(i, d.valor)
          return <circle key={i} className="radar-point" cx={x} cy={y} r="3.5" />
        })}

        {/* Rótulos */}
        {dados.map((d, i) => {
          const [x, y] = ponto(i, 118)
          const ancora = x < cx - 6 ? 'end' : x > cx + 6 ? 'start' : 'middle'
          const palavras = d.rotulo.split(' ')
          // Quebra rótulos longos em duas linhas para não vazar do quadro
          const linhas =
            d.rotulo.length > 13 && palavras.length > 1
              ? [
                  palavras.slice(0, Math.ceil(palavras.length / 2)).join(' '),
                  palavras.slice(Math.ceil(palavras.length / 2)).join(' '),
                ]
              : [d.rotulo]
          return (
            <text
              key={i}
              className="chart-label"
              x={x}
              y={y - (linhas.length - 1) * 6}
              textAnchor={ancora}
              dominantBaseline="middle"
            >
              {linhas.map((linha, j) => (
                <tspan key={j} x={x} dy={j === 0 ? 0 : 12}>
                  {linha}
                </tspan>
              ))}
            </text>
          )
        })}
      </svg>
    </div>
  )
}
