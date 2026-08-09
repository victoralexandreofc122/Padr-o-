import { useMemo } from 'react'
import { useDados, novoCustoFixo } from '../lib/dados.js'
import { fixosMensais, pontoEquilibrio, resumoProduto } from '../lib/custos.js'
import { moeda, num } from '../../src/lib/format.js'
import { BotaoApagar, CampoNum, CampoTexto, Campo, Indicador, Vazio } from '../components/Campos.jsx'
import { IconMais } from '../../src/components/Icons.jsx'

const CATEGORIAS = [
  { id: 'estrutura', rotulo: 'Estrutura' },
  { id: 'administrativo', rotulo: 'Administrativo' },
  { id: 'comercial', rotulo: 'Comercial' },
  { id: 'outro', rotulo: 'Outro' },
]

const METODOS = [
  {
    id: 'hora',
    rotulo: 'Por hora de produção',
    explica:
      'Divide o custo fixo pelas horas produtivas do mês e cobra de cada produto as horas que ele consumiu. É o mais justo quando o gargalo do negócio é tempo.',
  },
  {
    id: 'unidade',
    rotulo: 'Por unidade produzida',
    explica:
      'Divide o custo fixo pelo volume do mês e cobra o mesmo valor de cada unidade. Simples, e bom quando a produção é repetitiva e parecida.',
  },
  {
    id: 'percentual',
    rotulo: 'Percentual sobre o custo direto',
    explica:
      'Acrescenta uma porcentagem fixa sobre o custo dos materiais e da mão de obra. Menos preciso, mas resolve enquanto você ainda não mediu horas nem volume.',
  },
]

export default function Fixos() {
  const { negocio, adicionarItem, atualizarItem, removerItem, atualizarConfig } = useDados()

  const lista = negocio?.custosFixos || []
  const total = fixosMensais(negocio)
  const config = negocio?.config || {}
  const metodo = config.metodoRateio || 'hora'

  // Margem de contribuição média: o que sobra de cada venda depois do custo
  // variável e das taxas. É ela — e não a margem final — que paga o aluguel.
  const equilibrio = useMemo(() => {
    if (!negocio) return null
    const produtos = (negocio.produtos || []).filter((p) => p.categoria !== 'Sub-receitas')
    const margens = produtos
      .map((p) => {
        const r = resumoProduto(p, negocio)
        const rend = r.calculo.totais.rendimento
        if (!r.preco || !rend || rend <= 0) return null
        const variavelUnit = r.calculo.totais.custoDireto / rend
        return r.preco - variavelUnit - (r.preco * r.taxasPct) / 100
      })
      .filter((m) => m !== null && Number.isFinite(m))

    if (!margens.length) return null
    const media = margens.reduce((s, m) => s + m, 0) / margens.length
    return { media, unidades: pontoEquilibrio({ fixosMes: total, margemContribuicaoUnit: media }) }
  }, [negocio, total])

  if (!negocio) return null

  const porHora = config.horasProdutivasMes > 0 ? total / config.horasProdutivasMes : null
  const porUnidade = config.unidadesMes > 0 ? total / config.unidadesMes : null

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Cadastro</div>
        <h1 className="page-title">Custos fixos e rateio</h1>
        <p className="page-sub">
          O que você paga todo mês mesmo sem vender nada. Esses custos não somem: ou
          entram no preço de cada produto, ou saem do seu lucro no fim do mês.
        </p>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 'var(--sp-5)' }}>
        <Indicador rotulo="Custo fixo mensal" valor={moeda(total)} tom="brand" />
        <Indicador
          rotulo="Por hora produtiva"
          valor={porHora === null ? '—' : moeda(porHora)}
          dica={`${num(config.horasProdutivasMes || 0)} h por mês`}
        />
        <Indicador
          rotulo="Por unidade produzida"
          valor={porUnidade === null ? '—' : moeda(porUnidade)}
          dica={config.unidadesMes ? `${num(config.unidadesMes)} unidades por mês` : 'informe o volume mensal'}
        />
        <Indicador
          rotulo="Ponto de equilíbrio"
          valor={equilibrio?.unidades ? `${num(equilibrio.unidades)} un` : '—'}
          dica={
            equilibrio
              ? `com margem de contribuição média de ${moeda(equilibrio.media)}`
              : 'precisa de produtos com preço definido'
          }
        />
      </div>

      <div className="card" style={{ marginBottom: 'var(--sp-5)' }}>
        <h2 className="card-title">Como ratear esse custo nos produtos</h2>
        <div className="pill-nav">
          {METODOS.map((m) => (
            <button
              key={m.id}
              className="pill"
              aria-pressed={metodo === m.id}
              onClick={() => atualizarConfig({ metodoRateio: m.id })}
            >
              {m.rotulo}
            </button>
          ))}
        </div>
        <p className="muted small">{METODOS.find((m) => m.id === metodo)?.explica}</p>

        <div className="field-row" style={{ marginTop: 'var(--sp-4)' }}>
          {metodo === 'hora' && (
            <Campo
              rotulo="Horas produtivas por mês"
              id="horas-mes"
              dica="Só as horas em que se produz de verdade. Contar as horas do mês inteiro dilui o custo fixo e engana o preço."
            >
              <CampoNum
                id="horas-mes"
                valor={config.horasProdutivasMes}
                aoMudar={(v) => atualizarConfig({ horasProdutivasMes: v })}
                sufixo="h/mês"
                largura="7rem"
                alinhar="left"
              />
            </Campo>
          )}

          {metodo === 'unidade' && (
            <Campo
              rotulo="Unidades produzidas por mês"
              id="unid-mes"
              dica="Volume médio dos últimos meses. Se errar para mais, o custo fixo por unidade fica baixo demais."
            >
              <CampoNum
                id="unid-mes"
                valor={config.unidadesMes}
                aoMudar={(v) => atualizarConfig({ unidadesMes: v })}
                sufixo="un/mês"
                largura="7rem"
                alinhar="left"
              />
            </Campo>
          )}

          {metodo === 'percentual' && (
            <Campo
              rotulo="Percentual sobre o custo direto"
              id="rateio-pct"
              dica="Um ponto de partida honesto: custo fixo do mês dividido pelo custo direto de tudo o que você produz no mês."
            >
              <CampoNum
                id="rateio-pct"
                valor={config.rateioPct}
                aoMudar={(v) => atualizarConfig({ rateioPct: v })}
                sufixo="%"
                largura="5rem"
                alinhar="left"
              />
            </Campo>
          )}
        </div>
      </div>

      <div className="row-between" style={{ marginBottom: 'var(--sp-4)' }}>
        <h2 className="section-title" style={{ margin: 0 }}>
          Lançamentos
        </h2>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => adicionarItem('custosFixos', novoCustoFixo())}
        >
          <IconMais width="15" height="15" /> Novo custo fixo
        </button>
      </div>

      {lista.length === 0 ? (
        <Vazio titulo="Nenhum custo fixo lançado">
          Aluguel, energia, água, internet, contador, software, seguro, pró-labore
          administrativo. Sem eles, o preço cobre o produto mas não cobre a empresa.
        </Vazio>
      ) : (
        <div className="table-wrap">
          <table className="tabela-edit">
            <thead>
              <tr>
                <th>Custo</th>
                <th>Categoria</th>
                <th className="num">Valor mensal</th>
                <th className="num">Peso</th>
                <th className="col-acao" />
              </tr>
            </thead>
            <tbody>
              {lista.map((c) => (
                <tr key={c.id}>
                  <td style={{ minWidth: '13rem' }}>
                    <CampoTexto
                      valor={c.nome}
                      aoMudar={(v) => atualizarItem('custosFixos', c.id, { nome: v })}
                      placeholder="Ex.: Aluguel"
                      style={{ width: '100%' }}
                    />
                  </td>
                  <td>
                    <select
                      value={c.categoria}
                      onChange={(e) => atualizarItem('custosFixos', c.id, { categoria: e.target.value })}
                      style={{ width: '10rem' }}
                    >
                      {CATEGORIAS.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.rotulo}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="col-num">
                    <CampoNum
                      valor={c.valorMensal}
                      aoMudar={(v) => atualizarItem('custosFixos', c.id, { valorMensal: v })}
                      prefixo="R$"
                      largura="6.5rem"
                      placeholder="0,00"
                    />
                  </td>
                  <td className="num muted">
                    {total > 0 ? `${num(((c.valorMensal || 0) / total) * 100, 1)}%` : '—'}
                  </td>
                  <td className="col-acao">
                    <BotaoApagar aoConfirmar={() => removerItem('custosFixos', c.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan={2}>Total</th>
                <th className="num">{moeda(total)}</th>
                <th colSpan={2} />
              </tr>
            </tfoot>
          </table>
        </div>
      )}

      {equilibrio?.unidades && (
        <div className="callout callout-warn" style={{ marginTop: 'var(--sp-5)' }}>
          <div className="callout-title">O que o ponto de equilíbrio diz</div>
          <p style={{ marginBottom: 0 }}>
            Com os preços atuais, você precisa vender cerca de{' '}
            <strong>{num(equilibrio.unidades)} unidades por mês</strong> só para pagar
            os {moeda(total)} de custo fixo. Da unidade seguinte em diante é que
            começa o lucro.
          </p>
        </div>
      )}
    </div>
  )
}
