import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useDados } from '../lib/dados.js'
import { custoBaseInsumo, custoFixoPorHora, fixosMensais, resumoProduto } from '../lib/custos.js'
import { moedaFina } from '../lib/numero.js'
import { moeda, num, pct } from '../../src/lib/format.js'
import { Indicador } from '../components/Campos.jsx'

export default function Painel() {
  const { negocio } = useDados()

  const dados = useMemo(() => {
    if (!negocio) return null
    const produtos = (negocio.produtos || []).map((p) => ({ p, r: resumoProduto(p, negocio) }))
    const comMargem = produtos.filter((x) => Number.isFinite(x.r.margemPct))
    const ordenados = [...comMargem].sort((a, b) => b.r.margemPct - a.r.margemPct)

    const margemMedia = comMargem.length
      ? comMargem.reduce((s, x) => s + x.r.margemPct, 0) / comMargem.length
      : null

    const alertas = []

    ;(negocio.insumos || []).forEach((i) => {
      if (custoBaseInsumo(i) === null) {
        alertas.push({
          tom: 'var(--warn)',
          texto: `“${i.nome || 'Insumo sem nome'}” está sem preço de compra: todo produto que o usa está com o custo errado.`,
          para: '/insumos',
        })
      }
    })

    produtos.forEach(({ p, r }) => {
      if (r.calculo.erros.length) {
        alertas.push({ tom: 'var(--danger)', texto: `“${p.nome}”: ${r.calculo.erros[0]}`, para: `/produto/${p.id}` })
      } else if (Number.isFinite(r.margemPct) && r.margemPct < 0) {
        alertas.push({
          tom: 'var(--danger)',
          texto: `“${p.nome}” dá prejuízo de ${moedaFina(Math.abs(r.lucroUnidade))} por unidade no preço atual.`,
          para: `/produto/${p.id}`,
        })
      } else if (Number.isFinite(r.margemPct) && r.margemPct < 10) {
        alertas.push({
          tom: 'var(--warn)',
          texto: `“${p.nome}” fecha com margem de ${pct(r.margemPct, 1)} — qualquer aumento de custo vira prejuízo.`,
          para: `/produto/${p.id}`,
        })
      }
    })

    if (!(negocio.custosFixos || []).length) {
      alertas.push({
        tom: 'var(--warn)',
        texto: 'Nenhum custo fixo cadastrado: os preços estão cobrindo só o custo direto.',
        para: '/fixos',
      })
    }

    return {
      produtos,
      margemMedia,
      melhor: ordenados[0] || null,
      pior: ordenados[ordenados.length - 1] || null,
      alertas: alertas.slice(0, 8),
    }
  }, [negocio])

  if (!negocio || !dados) return null

  const fixos = fixosMensais(negocio)
  const porHora = custoFixoPorHora(negocio)

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">{negocio.nome}</div>
        <h1 className="page-title">Painel do negócio</h1>
        <p className="page-sub">
          O retrato de hoje: quanto custa produzir, quanto sobra em cada venda e o que
          está pedindo atenção.
        </p>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 'var(--sp-6)' }}>
        <Indicador
          rotulo="Produtos com ficha"
          valor={num((negocio.produtos || []).length)}
          dica={`${num((negocio.insumos || []).length)} insumos cadastrados`}
        />
        <Indicador
          rotulo="Margem média"
          valor={dados.margemMedia === null ? '—' : pct(dados.margemMedia, 1)}
          tom={dados.margemMedia !== null && dados.margemMedia < 15 ? 'warn' : 'ok'}
          dica="depois de custo, imposto e taxas"
        />
        <Indicador rotulo="Custo fixo mensal" valor={moeda(fixos)} dica={`rateio: ${rotuloMetodo(negocio)}`} />
        <Indicador
          rotulo="Custo fixo por hora"
          valor={porHora === null ? '—' : moeda(porHora)}
          dica="o que a estrutura cobra por hora produtiva"
        />
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title">Precisa de atenção</h2>
          {dados.alertas.length === 0 ? (
            <p className="muted" style={{ marginBottom: 0 }}>
              Nada pendente: todos os insumos têm preço e todos os produtos fecham com
              margem positiva.
            </p>
          ) : (
            <div>
              {dados.alertas.map((a, i) => (
                <div className="alerta-item" key={i}>
                  <span className="alerta-ponto" style={{ background: a.tom }} />
                  <div>
                    {a.texto} <Link to={a.para}>Resolver</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="card-title">Onde está o lucro</h2>
          {!dados.melhor ? (
            <p className="muted" style={{ marginBottom: 0 }}>
              Cadastre produtos com preço para ver o ranking.
            </p>
          ) : (
            <div className="stack">
              <Destaque
                rotulo="Melhor margem"
                item={dados.melhor}
                tom="var(--ok)"
              />
              {dados.pior && dados.pior.p.id !== dados.melhor.p.id && (
                <Destaque rotulo="Pior margem" item={dados.pior} tom="var(--danger)" />
              )}
              <Link className="btn btn-ghost btn-sm" to="/comparar">
                Comparar todos os produtos
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="callout callout-brand" style={{ marginTop: 'var(--sp-6)' }}>
        <div className="callout-title">Por onde começar</div>
        <p>
          1. Cadastre em <Link to="/insumos">Insumos</Link> como você compra cada coisa.
          2. Diga em <Link to="/pessoas">Mão de obra</Link> quanto vale a hora de quem
          produz. 3. Lance em <Link to="/fixos">Custos fixos</Link> o que você paga todo
          mês. 4. Monte a ficha em <Link to="/produtos">Produtos</Link> — o preço
          aparece sozinho.
        </p>
        <p style={{ marginBottom: 0 }}>
          Em <Link to="/ajuda">Como a conta é feita</Link> cada fórmula está explicada
          com exemplo.
        </p>
      </div>
    </div>
  )
}

function Destaque({ rotulo, item, tom }) {
  return (
    <div>
      <div className="stat-rotulo">{rotulo}</div>
      <div className="row-between">
        <Link to={`/produto/${item.p.id}`} style={{ fontWeight: 650 }}>
          {item.p.nome}
        </Link>
        <strong style={{ color: tom }}>{pct(item.r.margemPct, 1)}</strong>
      </div>
      <div className="muted xs">
        custo {moedaFina(item.r.custoUnitario)} · preço {moeda(item.r.preco)} · lucro{' '}
        {moedaFina(item.r.lucroUnidade)} por unidade
      </div>
    </div>
  )
}

function rotuloMetodo(negocio) {
  const m = negocio.config?.metodoRateio || 'hora'
  if (m === 'unidade') return 'por unidade produzida'
  if (m === 'percentual') return 'percentual sobre o custo direto'
  return 'por hora de produção'
}
