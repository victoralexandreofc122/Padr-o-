import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDados } from '../lib/dados.js'
import { resumoProduto } from '../lib/custos.js'
import { moedaFina } from '../lib/numero.js'
import { rotuloUnidade } from '../lib/unidades.js'
import { moeda, num, pct } from '../../src/lib/format.js'
import { baixarCSV } from '../../src/lib/csv.js'
import { Vazio } from '../components/Campos.jsx'
import { IconDownload } from '../../src/components/Icons.jsx'

const COLUNAS = [
  { id: 'nome', rotulo: 'Produto', tipo: 'texto' },
  { id: 'custoUnitario', rotulo: 'Custo un.', tipo: 'moedaFina' },
  { id: 'preco', rotulo: 'Preço', tipo: 'moeda' },
  { id: 'taxasValor', rotulo: 'Taxas', tipo: 'moedaFina' },
  { id: 'lucroUnidade', rotulo: 'Lucro un.', tipo: 'moedaFina', sinal: true },
  { id: 'margemPct', rotulo: 'Margem', tipo: 'pct', sinal: true },
  { id: 'markup', rotulo: 'Markup', tipo: 'vezes' },
  { id: 'lucroLote', rotulo: 'Lucro do lote', tipo: 'moeda', sinal: true },
  { id: 'lucroPorHora', rotulo: 'Lucro por hora', tipo: 'moeda', sinal: true },
]

export default function Comparar() {
  const { negocio } = useDados()
  const [ordem, setOrdem] = useState({ campo: 'margemPct', desc: true })

  const linhas = useMemo(() => {
    if (!negocio) return []
    return (negocio.produtos || []).map((p) => {
      const r = resumoProduto(p, negocio)
      return {
        id: p.id,
        nome: p.nome || '(sem nome)',
        categoria: p.categoria || '',
        rendimento: r.calculo.totais.rendimento,
        unidade: r.calculo.totais.unidadeRendimento,
        custoUnitario: r.custoUnitario,
        preco: r.preco,
        taxasValor: r.taxasValor,
        lucroUnidade: r.lucroUnidade,
        margemPct: r.margemPct,
        markup: r.markup,
        lucroLote: r.lucroLote,
        lucroPorHora: r.lucroPorHora,
      }
    })
  }, [negocio])

  const ordenadas = useMemo(() => {
    const copia = [...linhas]
    copia.sort((a, b) => {
      const va = a[ordem.campo]
      const vb = b[ordem.campo]
      if (typeof va === 'string' || typeof vb === 'string') {
        return String(va).localeCompare(String(vb), 'pt-BR') * (ordem.desc ? -1 : 1)
      }
      // Produto sem número calculado vai sempre para o fim da lista, dos dois
      // lados da ordenação: ele não é "o pior", é o que ainda falta preencher.
      const na = Number.isFinite(va)
      const nb = Number.isFinite(vb)
      if (!na && !nb) return 0
      if (!na) return 1
      if (!nb) return -1
      return (va - vb) * (ordem.desc ? -1 : 1)
    })
    return copia
  }, [linhas, ordem])

  if (!negocio) return null

  function exportar() {
    baixarCSV(
      `comparativo-${negocio.nome}`,
      [
        { titulo: 'Produto', chave: 'nome' },
        { titulo: 'Categoria', chave: 'categoria' },
        { titulo: 'Rendimento', chave: 'rendimento' },
        { titulo: 'Custo unitário', chave: 'custoUnitario' },
        { titulo: 'Preço', chave: 'preco' },
        { titulo: 'Taxas por unidade', chave: 'taxasValor' },
        { titulo: 'Lucro por unidade', chave: 'lucroUnidade' },
        { titulo: 'Margem (%)', chave: 'margemPct' },
        { titulo: 'Markup', chave: 'markup' },
        { titulo: 'Lucro do lote', chave: 'lucroLote' },
        { titulo: 'Lucro por hora', chave: 'lucroPorHora' },
      ],
      ordenadas.map((l) => ({
        ...l,
        custoUnitario: arredonda(l.custoUnitario, 4),
        preco: arredonda(l.preco, 2),
        taxasValor: arredonda(l.taxasValor, 4),
        lucroUnidade: arredonda(l.lucroUnidade, 4),
        margemPct: arredonda(l.margemPct, 2),
        markup: arredonda(l.markup, 2),
        lucroLote: arredonda(l.lucroLote, 2),
        lucroPorHora: arredonda(l.lucroPorHora, 2),
      }))
    )
  }

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Análise</div>
        <h1 className="page-title">Comparar produtos</h1>
        <p className="page-sub">
          Lado a lado, dá para ver o que a margem sozinha esconde: o produto de maior
          margem nem sempre é o que paga melhor a sua hora de trabalho. Clique no
          cabeçalho para reordenar.
        </p>
      </div>

      <div className="row-between" style={{ marginBottom: 'var(--sp-4)' }}>
        <p className="muted small" style={{ margin: 0 }}>
          {ordenadas.length} {ordenadas.length === 1 ? 'produto' : 'produtos'}
        </p>
        {ordenadas.length > 0 && (
          <button className="btn btn-ghost btn-sm" onClick={exportar}>
            <IconDownload width="15" height="15" /> Exportar CSV
          </button>
        )}
      </div>

      {ordenadas.length === 0 ? (
        <Vazio titulo="Nada para comparar ainda">
          Crie pelo menos dois produtos com preço definido.
        </Vazio>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {COLUNAS.map((c) => (
                  <th
                    key={c.id}
                    className={c.tipo === 'texto' ? undefined : 'num'}
                    style={{ cursor: 'pointer' }}
                    onClick={() =>
                      setOrdem((o) =>
                        o.campo === c.id ? { campo: c.id, desc: !o.desc } : { campo: c.id, desc: true }
                      )
                    }
                    title="Ordenar por esta coluna"
                  >
                    {c.rotulo}
                    {ordem.campo === c.id ? (ordem.desc ? ' ↓' : ' ↑') : ''}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ordenadas.map((l) => (
                <tr key={l.id}>
                  <td>
                    <Link to={`/produto/${l.id}`} style={{ fontWeight: 650 }}>
                      {l.nome}
                    </Link>
                    <div className="muted xs">
                      {l.rendimento ? `rende ${num(l.rendimento)} ${rotuloUnidade(l.unidade)}` : '—'}
                    </div>
                  </td>
                  {COLUNAS.slice(1).map((c) => (
                    <td key={c.id} className={'num ' + classeSinal(c, l[c.id])}>
                      {formatar(c, l[c.id])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function formatar(coluna, valor) {
  if (valor === null || valor === undefined || !Number.isFinite(valor)) return '—'
  if (coluna.tipo === 'moeda') return moeda(valor)
  if (coluna.tipo === 'moedaFina') return moedaFina(valor)
  if (coluna.tipo === 'pct') return pct(valor, 1)
  if (coluna.tipo === 'vezes') return `${num(valor, 2)}×`
  return String(valor)
}

function classeSinal(coluna, valor) {
  if (!coluna.sinal || !Number.isFinite(valor)) return ''
  return valor < 0 ? 'negativo' : 'positivo'
}

function arredonda(valor, casas) {
  if (valor === null || valor === undefined || !Number.isFinite(valor)) return ''
  const f = 10 ** casas
  return Math.round(valor * f) / f
}
