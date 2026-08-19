import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDados } from '../lib/dados.jsx'
import { EM_BRANCO, MODELOS } from '../content/modelos/index.js'
import { data } from '../lib/formato.js'
import { BotaoApagar, CampoTexto } from '../components/Campos.jsx'

const PAPEIS = { dono: 'Dono', editor: 'Editor', leitor: 'Leitor' }

export default function Negocios() {
  const {
    negocios,
    negocio,
    criarNegocioDoModelo,
    removerNegocio,
    duplicarNegocio,
    selecionarNegocio,
    renomearNegocio,
  } = useDados()
  const navigate = useNavigate()

  const [ocupado, setOcupado] = useState(null)
  const [erro, setErro] = useState(null)

  // Criar um negócio a partir de modelo grava dezenas de linhas no banco, e
  // isso leva um instante: sem o estado de ocupado, um clique impaciente a mais
  // criaria dois negócios iguais.
  async function comEspera(rotulo, acao) {
    setOcupado(rotulo)
    setErro(null)
    try {
      await acao()
    } catch (e) {
      setErro(e.message)
    } finally {
      setOcupado(null)
    }
  }

  function criar(modelo) {
    comEspera(modelo.segmento, async () => {
      await criarNegocioDoModelo(modelo)
      navigate('/')
    })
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
                  <th>Seu acesso</th>
                  <th>Criado em</th>
                  <th className="col-acao" />
                </tr>
              </thead>
              <tbody>
                {negocios.map((ng) => (
                  <tr key={ng.id}>
                    <td style={{ minWidth: '13rem' }}>
                      {ng.papel === 'leitor' ? (
                        <strong>{ng.nome}</strong>
                      ) : (
                        <CampoTexto
                          valor={ng.nome}
                          aoMudar={(v) => renomearNegocio(ng.id, v)}
                          style={{ width: '100%', fontWeight: 650 }}
                        />
                      )}
                      {ng.id === negocio?.id && (
                        <span className="tag tag-brand" style={{ marginTop: 4 }}>
                          ativo
                        </span>
                      )}
                    </td>
                    <td>
                      <span className="tag">{PAPEIS[ng.papel] || ng.papel}</span>
                    </td>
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
                        <button
                          className="btn btn-ghost btn-sm"
                          disabled={ocupado === ng.id}
                          onClick={() => comEspera(ng.id, () => duplicarNegocio(ng.id))}
                        >
                          {ocupado === ng.id ? 'Duplicando…' : 'Duplicar'}
                        </button>
                        {ng.papel === 'dono' ? (
                          <BotaoApagar
                            rotulo="Apagar"
                            aoConfirmar={() => comEspera(ng.id, () => removerNegocio(ng.id))}
                            titulo={`Apagar ${ng.nome} e tudo que está dentro dele`}
                          />
                        ) : (
                          <span className="muted xs">só o dono apaga</span>
                        )}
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
            <button
              className="btn btn-primary btn-sm"
              disabled={Boolean(ocupado)}
              onClick={() => criar(m)}
            >
              {ocupado === m.segmento ? 'Criando…' : 'Criar com este modelo'}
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
          <button
            className="btn btn-ghost btn-sm"
            disabled={Boolean(ocupado)}
            onClick={() => criar(EM_BRANCO)}
          >
            {ocupado === EM_BRANCO.segmento ? 'Criando…' : 'Começar do zero'}
          </button>
        </div>
      </div>

      {erro && (
        <div className="callout callout-danger" style={{ marginTop: 'var(--sp-5)' }}>
          <div className="callout-title">Não deu</div>
          <p style={{ marginBottom: 0 }}>{erro}</p>
        </div>
      )}

      <p className="muted small" style={{ marginTop: 'var(--sp-5)' }}>
        Já usava a calculadora antes do login?{' '}
        <Link to="/importar">Traga os dados do navegador para a sua conta</Link>.
      </p>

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
