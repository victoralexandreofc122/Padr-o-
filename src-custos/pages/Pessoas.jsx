import { useDados, novaPessoa } from '../lib/dados.js'
import { custoHoraPessoa } from '../lib/custos.js'
import { moeda } from '../../src/lib/format.js'
import { BotaoApagar, CampoNum, CampoTexto, Vazio } from '../components/Campos.jsx'
import { IconMais } from '../../src/components/Icons.jsx'

export default function Pessoas() {
  const { negocio, adicionarItem, atualizarItem, removerItem } = useDados()
  if (!negocio) return null

  const lista = negocio.pessoas || []
  const editar = (id, patch) => atualizarItem('pessoas', id, patch)

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Cadastro</div>
        <h1 className="page-title">Mão de obra</h1>
        <p className="page-sub">
          Quanto custa uma hora de quem produz. Para quem é assalariado, o custo real
          não é o salário: some os encargos e divida pelas horas que a pessoa
          efetivamente trabalha no mês.
        </p>
      </div>

      <div className="row-between" style={{ marginBottom: 'var(--sp-4)' }}>
        <p className="muted small" style={{ margin: 0 }}>
          {lista.length} {lista.length === 1 ? 'pessoa cadastrada' : 'pessoas cadastradas'}
        </p>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => adicionarItem('pessoas', novaPessoa())}
        >
          <IconMais width="15" height="15" /> Nova pessoa
        </button>
      </div>

      {lista.length === 0 ? (
        <Vazio titulo="Ninguém cadastrado ainda">
          Cadastre também você mesmo. Trabalho do dono é custo do produto — se ele
          não entra na conta, o preço está financiando o próprio salário.
        </Vazio>
      ) : (
        <div className="table-wrap">
          <table className="tabela-edit">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Função</th>
                <th>Forma de cálculo</th>
                <th className="num">Salário / valor hora</th>
                <th className="num">Encargos</th>
                <th className="num">Horas no mês</th>
                <th className="num">Custo da hora</th>
                <th className="col-acao" />
              </tr>
            </thead>
            <tbody>
              {lista.map((p) => {
                const hora = custoHoraPessoa(p)
                const mensal = p.modo === 'mensal'
                return (
                  <tr key={p.id}>
                    <td style={{ minWidth: '10rem' }}>
                      <CampoTexto
                        valor={p.nome}
                        aoMudar={(v) => editar(p.id, { nome: v })}
                        placeholder="Ex.: Padeiro"
                        style={{ width: '100%' }}
                      />
                    </td>
                    <td>
                      <CampoTexto
                        valor={p.funcao}
                        aoMudar={(v) => editar(p.id, { funcao: v })}
                        placeholder="—"
                        style={{ width: '8rem' }}
                      />
                    </td>
                    <td>
                      <select
                        value={p.modo}
                        onChange={(e) => editar(p.id, { modo: e.target.value })}
                        style={{ width: '9.5rem' }}
                      >
                        <option value="hora">Valor por hora</option>
                        <option value="mensal">Salário mensal</option>
                      </select>
                    </td>
                    <td className="col-num">
                      {mensal ? (
                        <CampoNum
                          valor={p.salarioMensal}
                          aoMudar={(v) => editar(p.id, { salarioMensal: v })}
                          prefixo="R$"
                          largura="6rem"
                          placeholder="0,00"
                        />
                      ) : (
                        <CampoNum
                          valor={p.valorHora}
                          aoMudar={(v) => editar(p.id, { valorHora: v })}
                          prefixo="R$"
                          sufixo="/h"
                          largura="5rem"
                          placeholder="0,00"
                        />
                      )}
                    </td>
                    <td className="col-num">
                      {mensal ? (
                        <CampoNum
                          valor={p.encargosPct}
                          aoMudar={(v) => editar(p.id, { encargosPct: v })}
                          sufixo="%"
                          largura="3.5rem"
                        />
                      ) : (
                        <span className="muted">—</span>
                      )}
                    </td>
                    <td className="col-num">
                      {mensal ? (
                        <CampoNum
                          valor={p.horasMes}
                          aoMudar={(v) => editar(p.id, { horasMes: v })}
                          sufixo="h"
                          largura="4rem"
                        />
                      ) : (
                        <span className="muted">—</span>
                      )}
                    </td>
                    <td className="num forte">
                      {hora === null ? <span className="muted">—</span> : `${moeda(hora)}/h`}
                    </td>
                    <td className="col-acao">
                      <BotaoApagar aoConfirmar={() => removerItem('pessoas', p.id)} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="callout callout-brand" style={{ marginTop: 'var(--sp-5)' }}>
        <div className="callout-title">Encargos: por que 80%</div>
        <p style={{ marginBottom: 0 }}>
          Um CLT custa bem mais que o salário: INSS patronal, FGTS, férias com 1/3,
          13º, rescisão e o tempo pago sem produção. Somados, costumam ficar entre
          70% e 90% do salário. Se você já sabe o número da sua contabilidade, troque
          aqui. Para autônomo e MEI, use algo entre 10% e 20% para cobrir imposto e
          o mês que não se trabalha.
        </p>
      </div>
    </div>
  )
}
