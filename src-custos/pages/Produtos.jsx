import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDados, novoProduto } from '../lib/dados.js'
import { resumoProduto } from '../lib/custos.js'
import { moedaFina } from '../lib/numero.js'
import { rotuloUnidade } from '../lib/unidades.js'
import { moeda, normalizar, num, pct } from '../../src/lib/format.js'
import { Vazio } from '../components/Campos.jsx'
import { IconMais } from '../../src/components/Icons.jsx'

export default function Produtos() {
  const { negocio, adicionarItem } = useDados()
  const navigate = useNavigate()
  const [busca, setBusca] = useState('')

  const linhas = useMemo(() => {
    if (!negocio) return []
    const termo = normalizar(busca)
    return (negocio.produtos || [])
      .filter((p) => !termo || normalizar(`${p.nome} ${p.categoria || ''}`).includes(termo))
      .map((p) => ({ produto: p, resumo: resumoProduto(p, negocio) }))
  }, [negocio, busca])

  if (!negocio) return null

  function criar() {
    const p = novoProduto({ nome: 'Novo produto' })
    adicionarItem('produtos', p)
    navigate(`/produto/${p.id}`)
  }

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Produção</div>
        <h1 className="page-title">Produtos e fichas técnicas</h1>
        <p className="page-sub">
          Cada ficha diz o que entra no lote, quanto ele rende e quanto sai dele. O
          custo se atualiza sozinho toda vez que um insumo muda de preço.
        </p>
      </div>

      <div className="row-between" style={{ marginBottom: 'var(--sp-4)' }}>
        <input
          type="search"
          placeholder="Buscar produto…"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          style={{ maxWidth: '16rem', margin: 0 }}
        />
        <button className="btn btn-primary btn-sm" onClick={criar}>
          <IconMais width="15" height="15" /> Novo produto
        </button>
      </div>

      {linhas.length === 0 ? (
        <Vazio titulo="Nenhum produto ainda">
          Crie a primeira ficha técnica. Comece pelo produto que você mais vende — é
          o que mais mexe no resultado do mês.
        </Vazio>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Produto</th>
                <th className="num">Rende</th>
                <th className="num">Custo do lote</th>
                <th className="num">Custo unitário</th>
                <th className="num">Preço</th>
                <th className="num">Lucro un.</th>
                <th className="num">Margem</th>
              </tr>
            </thead>
            <tbody>
              {linhas.map(({ produto, resumo }) => {
                const t = resumo.calculo.totais
                const problema = resumo.calculo.erros.length > 0
                return (
                  <tr key={produto.id}>
                    <td>
                      <Link to={`/produto/${produto.id}`} style={{ fontWeight: 650 }}>
                        {produto.nome || '(sem nome)'}
                      </Link>
                      <div className="muted xs">
                        {produto.categoria || (produto.tipo === 'servico' ? 'Serviço' : 'Produto')}
                        {problema && <span className="msg-erro">{resumo.calculo.erros[0]}</span>}
                      </div>
                    </td>
                    <td className="num">
                      {t.rendimento ? `${num(t.rendimento)} ${rotuloUnidade(t.unidadeRendimento)}` : '—'}
                    </td>
                    <td className="num">{moeda(t.custoTotal)}</td>
                    <td className="num forte">{moedaFina(t.custoUnitario)}</td>
                    <td className="num">{moeda(resumo.preco)}</td>
                    <td className={'num ' + (resumo.lucroUnidade < 0 ? 'negativo' : 'positivo')}>
                      {moedaFina(resumo.lucroUnidade)}
                    </td>
                    <td className={'num ' + (resumo.margemPct < 0 ? 'negativo' : '')}>
                      {resumo.margemPct === null ? '—' : pct(resumo.margemPct, 1)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
