import { useDados, novaMaquina } from '../lib/dados.js'
import { custoHoraMaquina } from '../lib/custos.js'
import { moeda } from '../../src/lib/format.js'
import { BotaoApagar, CampoNum, CampoTexto, Vazio } from '../components/Campos.jsx'
import { IconMais } from '../../src/components/Icons.jsx'

export default function Maquinas() {
  const { negocio, adicionarItem, atualizarItem, removerItem, atualizarConfig } = useDados()
  if (!negocio) return null

  const lista = negocio.maquinas || []
  const kwh = negocio.config?.kwh

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Cadastro</div>
        <h1 className="page-title">Máquinas e energia</h1>
        <p className="page-sub">
          Cada equipamento vira um custo por hora de uso: a potência multiplicada pelo
          preço do kWh, mais o que ele consome de manutenção, gás ou combustível.
          Na ficha técnica você lança só o tempo que ele ficou ligado.
        </p>
      </div>

      <div className="card" style={{ marginBottom: 'var(--sp-5)' }}>
        <div className="row-between">
          <div>
            <label htmlFor="kwh" style={{ marginBottom: 4 }}>
              Preço do kWh na sua conta de luz
            </label>
            <div className="field-hint" style={{ margin: 0 }}>
              Divida o valor total da fatura pelo consumo em kWh — o resultado já
              inclui impostos e bandeira, e é o número que interessa aqui.
            </div>
          </div>
          <CampoNum
            id="kwh"
            valor={kwh}
            aoMudar={(v) => atualizarConfig({ kwh: v })}
            prefixo="R$"
            sufixo="/kWh"
            largura="6rem"
          />
        </div>
      </div>

      <div className="row-between" style={{ marginBottom: 'var(--sp-4)' }}>
        <p className="muted small" style={{ margin: 0 }}>
          {lista.length} {lista.length === 1 ? 'equipamento' : 'equipamentos'}
        </p>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => adicionarItem('maquinas', novaMaquina())}
        >
          <IconMais width="15" height="15" /> Novo equipamento
        </button>
      </div>

      {lista.length === 0 ? (
        <Vazio titulo="Nenhum equipamento cadastrado">
          Forno, masseira, fritadeira, chapa, veículo, notebook: qualquer coisa que
          gaste energia ou se desgaste enquanto o produto é feito.
        </Vazio>
      ) : (
        <div className="table-wrap">
          <table className="tabela-edit">
            <thead>
              <tr>
                <th>Equipamento</th>
                <th className="num">Potência</th>
                <th className="num">Energia por hora</th>
                <th className="num">Manutenção / combustível</th>
                <th className="num">Custo da hora</th>
                <th className="col-acao" />
              </tr>
            </thead>
            <tbody>
              {lista.map((m) => {
                const energia = (m.potenciaKw ?? 0) * (kwh ?? 0)
                const total = custoHoraMaquina(m, negocio.config)
                return (
                  <tr key={m.id}>
                    <td style={{ minWidth: '12rem' }}>
                      <CampoTexto
                        valor={m.nome}
                        aoMudar={(v) => atualizarItem('maquinas', m.id, { nome: v })}
                        placeholder="Ex.: Forno turbo"
                        style={{ width: '100%' }}
                      />
                    </td>
                    <td className="col-num">
                      <CampoNum
                        valor={m.potenciaKw}
                        aoMudar={(v) => atualizarItem('maquinas', m.id, { potenciaKw: v })}
                        sufixo="kW"
                        largura="4.5rem"
                        placeholder="0"
                      />
                    </td>
                    <td className="num muted">{moeda(energia)}</td>
                    <td className="col-num">
                      <CampoNum
                        valor={m.manutencaoHora}
                        aoMudar={(v) => atualizarItem('maquinas', m.id, { manutencaoHora: v })}
                        prefixo="R$"
                        sufixo="/h"
                        largura="5rem"
                        placeholder="0,00"
                      />
                    </td>
                    <td className="num forte">
                      {total === null ? <span className="muted">—</span> : `${moeda(total)}/h`}
                    </td>
                    <td className="col-acao">
                      <BotaoApagar aoConfirmar={() => removerItem('maquinas', m.id)} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="callout callout-brand" style={{ marginTop: 'var(--sp-5)' }}>
        <div className="callout-title">Equipamento a gás, veículo e depreciação</div>
        <p style={{ marginBottom: 0 }}>
          Deixe a potência em 0 e lance o gasto por hora em “manutenção”: um botijão
          de R$ 120 que dura 30 horas de chapa custa R$ 4 por hora. Serve também para
          depreciação — um forno de R$ 12.000 que dura 6 anos, usado 1.200 horas por
          ano, se desgasta a R$ 1,67 por hora.
        </p>
      </div>
    </div>
  )
}
