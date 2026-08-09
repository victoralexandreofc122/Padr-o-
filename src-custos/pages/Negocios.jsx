import { useNavigate } from 'react-router-dom'
import { useDados } from '../lib/dados.js'
import { criarDoModelo, EM_BRANCO, MODELOS } from '../content/modelos/index.js'
import { fixosMensais } from '../lib/custos.js'
import { data, moeda, num } from '../../src/lib/format.js'
import { BotaoApagar, CampoTexto } from '../components/Campos.jsx'

export default function Negocios() {
  const { negocios, negocio, adicionarNegocio, removerNegocio, duplicarNegocio, selecionarNegocio, salvar } =
    useDados()
  const navigate = useNavigate()

  function criar(modelo) {
    adicionarNegocio(criarDoModelo(modelo))
    navigate('/')
  }

  function renomear(id, nome) {
    salvar((atual) => ({
      ...atual,
      negocios: atual.negocios.map((ng) => (ng.id === id ? { ...ng, nome } : ng)),
    }))
  }

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Seus negócios</div>
        <h1 className="page-title">
          {negocios.length ? 'Negócios' : 'Bem-vindo ao Custos & Preço'}
        </h1>
        <p className="page-sub">
          {negocios.length
            ? 'Cada negócio tem os próprios insumos, equipe, custos fixos e fichas técnicas. Nada se mistura entre eles.'
            : 'Comece escolhendo um modelo parecido com o seu negócio: ele já vem com insumos, equipe e fichas técnicas de exemplo, prontos para você trocar pelos seus números.'}
        </p>
      </div>

      {negocios.length > 0 && (
        <>
          <h2 className="section-title">Cadastrados</h2>
          <div className="table-wrap" style={{ marginBottom: 'var(--sp-6)' }}>
            <table className="tabela-edit">
              <thead>
                <tr>
                  <th>Negócio</th>
                  <th className="num">Insumos</th>
                  <th className="num">Produtos</th>
                  <th className="num">Custo fixo</th>
                  <th>Criado em</th>
                  <th className="col-acao" />
                </tr>
              </thead>
              <tbody>
                {negocios.map((ng) => (
                  <tr key={ng.id}>
                    <td style={{ minWidth: '13rem' }}>
                      <CampoTexto
                        valor={ng.nome}
                        aoMudar={(v) => renomear(ng.id, v)}
                        style={{ width: '100%', fontWeight: 650 }}
                      />
                      {ng.id === negocio?.id && (
                        <span className="tag tag-brand" style={{ marginTop: 4 }}>
                          ativo
                        </span>
                      )}
                    </td>
                    <td className="num">{num((ng.insumos || []).length)}</td>
                    <td className="num">{num((ng.produtos || []).length)}</td>
                    <td className="num">{moeda(fixosMensais(ng))}</td>
                    <td className="nowrap muted small">{data(ng.criadoEm)}</td>
                    <td className="col-acao">
                      <div className="row" style={{ gap: 'var(--sp-2)', flexWrap: 'nowrap' }}>
                        {ng.id !== negocio?.id && (
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => {
                              selecionarNegocio(ng.id)
                              navigate('/')
                            }}
                          >
                            Abrir
                          </button>
                        )}
                        <button className="btn btn-ghost btn-sm" onClick={() => duplicarNegocio(ng.id)}>
                          Duplicar
                        </button>
                        <BotaoApagar
                          rotulo="Apagar"
                          aoConfirmar={() => removerNegocio(ng.id)}
                          titulo={`Apagar ${ng.nome} e tudo que está dentro dele`}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <h2 className="section-title">Criar um negócio</h2>
      <div className="grid grid-3">
        {MODELOS.map((m) => (
          <div className="modelo-card" key={m.segmento}>
            <h3>{m.nome}</h3>
            <p className="muted small" style={{ margin: 0, flex: 1 }}>
              {m.descricao}
            </p>
            <p className="xs muted" style={{ margin: 0 }}>
              {m.insumos.length} insumos · {m.produtos.length} fichas ·{' '}
              {m.custosFixos.length} custos fixos
            </p>
            <button className="btn btn-primary btn-sm" onClick={() => criar(m)}>
              Criar com este modelo
            </button>
          </div>
        ))}

        <div className="modelo-card">
          <h3>Em branco</h3>
          <p className="muted small" style={{ margin: 0, flex: 1 }}>
            {EM_BRANCO.descricao} Escolha esta opção se você já sabe exatamente o que
            vai cadastrar.
          </p>
          <p className="xs muted" style={{ margin: 0 }}>
            nada cadastrado
          </p>
          <button className="btn btn-ghost btn-sm" onClick={() => criar(EM_BRANCO)}>
            Começar do zero
          </button>
        </div>
      </div>

      <div className="callout callout-brand" style={{ marginTop: 'var(--sp-6)' }}>
        <div className="callout-title">Os modelos são só um ponto de partida</div>
        <p style={{ marginBottom: 0 }}>
          Os preços que vêm neles são exemplos plausíveis, não pesquisa de mercado.
          Troque pelos seus — o valor da ferramenta está em usar os números da sua
          nota fiscal, não os do exemplo.
        </p>
      </div>
    </div>
  )
}
