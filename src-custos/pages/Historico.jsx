import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDados } from '../lib/dados.js'
import { custoBaseInsumo } from '../lib/custos.js'
import { moedaFina } from '../lib/numero.js'
import { baseDe, rotuloUnidade } from '../lib/unidades.js'
import { data, moeda, num, pct } from '../../src/lib/format.js'
import { baixarCSV } from '../../src/lib/csv.js'
import { BotaoApagar, Vazio } from '../components/Campos.jsx'
import { IconDownload } from '../../src/components/Icons.jsx'

const ABAS = [
  { id: 'calculos', rotulo: 'Cálculos registrados' },
  { id: 'insumos', rotulo: 'Preço dos insumos' },
]

export default function Historico() {
  const { negocio } = useDados()
  const [aba, setAba] = useState('calculos')
  if (!negocio) return null

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Registro</div>
        <h1 className="page-title">Histórico</h1>
        <p className="page-sub">
          O custo de hoje só quer dizer alguma coisa comparado ao de antes. Aqui ficam
          os cálculos que você registrou e a variação de preço de cada insumo.
        </p>
      </div>

      <div className="pill-nav">
        {ABAS.map((a) => (
          <button key={a.id} className="pill" aria-pressed={aba === a.id} onClick={() => setAba(a.id)}>
            {a.rotulo}
          </button>
        ))}
      </div>

      {aba === 'calculos' ? <AbaCalculos negocio={negocio} /> : <AbaInsumos negocio={negocio} />}
    </div>
  )
}

/* ------------------------------------------------------------- cálculos */

function AbaCalculos({ negocio }) {
  const { atualizarNegocio } = useDados()
  const [produtoFiltro, setProdutoFiltro] = useState('todos')

  const registros = useMemo(() => {
    const lista = [...(negocio.historico || [])].reverse()
    return produtoFiltro === 'todos' ? lista : lista.filter((s) => s.produtoId === produtoFiltro)
  }, [negocio, produtoFiltro])

  // Compara cada registro com o anterior do mesmo produto, do mais antigo para
  // o mais novo — é essa diferença que mostra o custo subindo.
  const variacoes = useMemo(() => {
    const anterior = new Map()
    const mapa = new Map()
    ;[...(negocio.historico || [])].forEach((s) => {
      const ant = anterior.get(s.produtoId)
      if (ant && Number.isFinite(ant.custoUnitario) && ant.custoUnitario > 0 && Number.isFinite(s.custoUnitario)) {
        mapa.set(s.id, ((s.custoUnitario - ant.custoUnitario) / ant.custoUnitario) * 100)
      }
      anterior.set(s.produtoId, s)
    })
    return mapa
  }, [negocio])

  function exportar() {
    baixarCSV(
      `historico-calculos-${negocio.nome}`,
      [
        { titulo: 'Data', chave: 'dataBr' },
        { titulo: 'Produto', chave: 'produtoNome' },
        { titulo: 'Custo unitário', chave: 'custoUnitario' },
        { titulo: 'Custo do lote', chave: 'custoLote' },
        { titulo: 'Rateio de fixos', chave: 'rateioFixos' },
        { titulo: 'Preço', chave: 'preco' },
        { titulo: 'Lucro por unidade', chave: 'lucroUnidade' },
        { titulo: 'Margem (%)', chave: 'margemPct' },
      ],
      registros.map((s) => ({ ...s, dataBr: data(s.data, { comHora: true }) }))
    )
  }

  if (!(negocio.historico || []).length) {
    return (
      <Vazio titulo="Nenhum cálculo registrado">
        Abra um produto e use “Registrar este cálculo”. Vale a pena registrar toda vez
        que um insumo importante mudar de preço.
      </Vazio>
    )
  }

  return (
    <div>
      <div className="row-between" style={{ marginBottom: 'var(--sp-4)' }}>
        <select
          value={produtoFiltro}
          onChange={(e) => setProdutoFiltro(e.target.value)}
          style={{ margin: 0, maxWidth: '16rem' }}
        >
          <option value="todos">Todos os produtos</option>
          {(negocio.produtos || []).map((p) => (
            <option key={p.id} value={p.id}>
              {p.nome}
            </option>
          ))}
        </select>
        <div className="row">
          <button className="btn btn-ghost btn-sm" onClick={exportar}>
            <IconDownload width="15" height="15" /> CSV
          </button>
          <BotaoApagar
            rotulo="Limpar histórico"
            aoConfirmar={() => atualizarNegocio((ng) => ({ ...ng, historico: [] }))}
          />
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Quando</th>
              <th>Produto</th>
              <th className="num">Custo unitário</th>
              <th className="num">Variação</th>
              <th className="num">Preço</th>
              <th className="num">Lucro un.</th>
              <th className="num">Margem</th>
            </tr>
          </thead>
          <tbody>
            {registros.map((s) => {
              const variacao = variacoes.get(s.id)
              return (
                <tr key={s.id}>
                  <td className="nowrap">{data(s.data, { comHora: true })}</td>
                  <td>
                    <Link to={`/produto/${s.produtoId}`}>{s.produtoNome}</Link>
                  </td>
                  <td className="num forte">{moedaFina(s.custoUnitario)}</td>
                  <td className={'num ' + (variacao > 0 ? 'negativo' : variacao < 0 ? 'positivo' : '')}>
                    {variacao === undefined ? '—' : `${variacao > 0 ? '+' : ''}${num(variacao, 1)}%`}
                  </td>
                  <td className="num">{moeda(s.preco)}</td>
                  <td className={'num ' + (s.lucroUnidade < 0 ? 'negativo' : '')}>
                    {moedaFina(s.lucroUnidade)}
                  </td>
                  <td className="num">{s.margemPct === null ? '—' : pct(s.margemPct, 1)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- insumos */

function AbaInsumos({ negocio }) {
  const insumos = (negocio.insumos || []).filter((i) => (i.historicoPreco || []).length > 0)

  if (!insumos.length) {
    return (
      <Vazio titulo="Nenhuma variação registrada">
        Toda vez que você mudar o preço de compra de um insumo, o valor anterior fica
        guardado aqui automaticamente.
      </Vazio>
    )
  }

  return (
    <div className="stack">
      {insumos.map((insumo) => {
        const historico = insumo.historicoPreco
        const primeiro = historico[0]
        const atual = custoBaseInsumo(insumo)
        const variacao =
          primeiro?.custoBase > 0 && Number.isFinite(atual)
            ? ((atual - primeiro.custoBase) / primeiro.custoBase) * 100
            : null
        const maximo = Math.max(...historico.map((h) => h.custoBase || 0), atual || 0)

        return (
          <div className="card" key={insumo.id}>
            <div className="row-between">
              <div>
                <h3 className="card-title" style={{ marginBottom: 2 }}>
                  {insumo.nome || '(sem nome)'}
                </h3>
                <p className="muted xs" style={{ margin: 0 }}>
                  {historico.length} {historico.length === 1 ? 'registro' : 'registros'} desde{' '}
                  {data(primeiro.data)}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="forte">
                  {moedaFina(atual)}
                  <span className="muted small"> /{rotuloUnidade(baseDe(insumo.compra?.unidade))}</span>
                </div>
                {variacao !== null && (
                  <div className={'xs ' + (variacao > 0 ? 'negativo' : 'positivo')}>
                    {variacao > 0 ? '+' : ''}
                    {num(variacao, 1)}% desde o primeiro registro
                  </div>
                )}
              </div>
            </div>

            <div className="sparkline" style={{ marginTop: 'var(--sp-4)' }}>
              {historico.map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${maximo > 0 ? Math.max(6, ((h.custoBase || 0) / maximo) * 100) : 6}%` }}
                  title={`${data(h.data)}: ${moedaFina(h.custoBase)}`}
                />
              ))}
            </div>

            <p className="muted xs" style={{ marginTop: 'var(--sp-3)', marginBottom: 0 }}>
              Última compra registrada: {moeda(historico[historico.length - 1].preco)} por{' '}
              {num(historico[historico.length - 1].quantidade || 0)}{' '}
              {rotuloUnidade(historico[historico.length - 1].unidade)}.
            </p>
          </div>
        )
      })}
    </div>
  )
}
