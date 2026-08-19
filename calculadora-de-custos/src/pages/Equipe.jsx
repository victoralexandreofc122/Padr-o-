import { useCallback, useEffect, useState } from 'react'
import { useDados } from '../lib/dados.jsx'
import { useSessao } from '../lib/auth.jsx'
import * as api from '../lib/api.js'
import { data } from '../lib/formato.js'
import { BotaoApagar, Vazio } from '../components/Campos.jsx'

const PAPEIS = [
  { id: 'dono', rotulo: 'Dono', explica: 'Faz tudo, inclusive convidar, mudar papéis e apagar o negócio.' },
  { id: 'editor', rotulo: 'Editor', explica: 'Cadastra insumos, monta fichas e define preços. Não mexe em acesso.' },
  { id: 'leitor', rotulo: 'Leitor', explica: 'Vê tudo e exporta, mas não altera nada. Serve para o contador.' },
]

export default function Equipe() {
  const { negocio, papel } = useDados()
  const { usuario } = useSessao()

  const [membros, setMembros] = useState([])
  const [convites, setConvites] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [email, setEmail] = useState('')
  const [papelNovo, setPapelNovo] = useState('editor')
  const [aviso, setAviso] = useState(null)
  const [enviando, setEnviando] = useState(false)

  const souDono = papel === 'dono'

  const recarregar = useCallback(async () => {
    if (!negocio) return
    setCarregando(true)
    try {
      const [m, c] = await Promise.all([
        api.listarEquipe(negocio.id),
        souDono ? api.listarConvites(negocio.id) : Promise.resolve([]),
      ])
      setMembros(m)
      setConvites(c)
    } catch (e) {
      setAviso({ ok: false, mensagem: e.message })
    } finally {
      setCarregando(false)
    }
  }, [negocio?.id, souDono])

  useEffect(() => {
    recarregar()
  }, [recarregar])

  if (!negocio) return null

  async function convidar(e) {
    e.preventDefault()
    setAviso(null)
    setEnviando(true)
    const r = await api.convidar({ negocioId: negocio.id, email, papel: papelNovo })
    setEnviando(false)
    setAviso(r)
    if (r.ok) {
      setEmail('')
      recarregar()
    }
  }

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">{negocio.nome}</div>
        <h1 className="page-title">Equipe</h1>
        <p className="page-sub">
          Quem tem acesso a este negócio. Cada pessoa entra com a própria conta e vê os
          mesmos números — não há arquivo circulando nem planilha desencontrada.
        </p>
      </div>

      {souDono && (
        <div className="card" style={{ marginBottom: 'var(--sp-5)' }}>
          <h2 className="card-title">Convidar alguém</h2>
          <form onSubmit={convidar} className="row" style={{ alignItems: 'flex-end' }}>
            <div className="field" style={{ flex: '1 1 16rem', marginBottom: 0 }}>
              <label htmlFor="email-convite">E-mail</label>
              <input
                id="email-convite"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="socio@exemplo.com"
              />
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="papel-convite">Papel</label>
              <select
                id="papel-convite"
                value={papelNovo}
                onChange={(e) => setPapelNovo(e.target.value)}
                style={{ width: '10rem' }}
              >
                {PAPEIS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.rotulo}
                  </option>
                ))}
              </select>
            </div>
            <button className="btn btn-primary" disabled={enviando}>
              {enviando ? 'Enviando…' : 'Convidar'}
            </button>
          </form>

          <p className="field-hint">
            {PAPEIS.find((p) => p.id === papelNovo)?.explica}
          </p>

          {aviso && (
            <div
              className={'callout ' + (aviso.ok ? 'callout-ok' : 'callout-danger')}
              style={{ marginTop: 'var(--sp-4)', marginBottom: 0 }}
            >
              <p style={{ marginBottom: 0 }}>{aviso.mensagem}</p>
            </div>
          )}
        </div>
      )}

      <h2 className="section-title">Com acesso</h2>
      {carregando ? (
        <p className="muted">Carregando…</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Pessoa</th>
                <th>Papel</th>
                <th>Desde</th>
                {souDono && <th className="col-acao" />}
              </tr>
            </thead>
            <tbody>
              {membros.map((m) => {
                const souEu = m.usuarioId === usuario?.id
                return (
                  <tr key={m.usuarioId}>
                    <td>
                      <strong>{m.nome || m.email}</strong>
                      {souEu && <span className="tag tag-brand" style={{ marginLeft: 8 }}>você</span>}
                      <div className="muted xs">{m.email}</div>
                    </td>
                    <td>
                      {souDono && !souEu ? (
                        <select
                          value={m.papel}
                          onChange={async (e) => {
                            await api.mudarPapel(negocio.id, m.usuarioId, e.target.value)
                            recarregar()
                          }}
                          style={{ width: '9rem', margin: 0 }}
                        >
                          {PAPEIS.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.rotulo}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="tag">{PAPEIS.find((p) => p.id === m.papel)?.rotulo}</span>
                      )}
                    </td>
                    <td className="muted small nowrap">{data(m.desde)}</td>
                    {souDono && (
                      <td className="col-acao">
                        {!souEu && (
                          <BotaoApagar
                            rotulo="Remover"
                            aoConfirmar={async () => {
                              await api.removerMembro(negocio.id, m.usuarioId)
                              recarregar()
                            }}
                            titulo={`Tirar o acesso de ${m.email}`}
                          />
                        )}
                      </td>
                    )}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {souDono && (
        <>
          <h2 className="section-title" style={{ marginTop: 'var(--sp-6)' }}>
            Convites aguardando
          </h2>
          {convites.length === 0 ? (
            <Vazio titulo="Nenhum convite pendente">
              Quem foi convidado e já definiu a senha aparece na lista de cima.
            </Vazio>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>E-mail</th>
                    <th>Papel</th>
                    <th>Enviado em</th>
                    <th className="col-acao" />
                  </tr>
                </thead>
                <tbody>
                  {convites.map((c) => (
                    <tr key={c.id}>
                      <td>{c.email}</td>
                      <td>
                        <span className="tag">{PAPEIS.find((p) => p.id === c.papel)?.rotulo}</span>
                      </td>
                      <td className="muted small nowrap">{data(c.criadoEm, { comHora: true })}</td>
                      <td className="col-acao">
                        <BotaoApagar
                          rotulo="Cancelar"
                          aoConfirmar={async () => {
                            await api.cancelarConvite(c.id)
                            recarregar()
                          }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <div className="callout callout-brand" style={{ marginTop: 'var(--sp-6)' }}>
        <div className="callout-title">O que cada papel pode fazer</div>
        <ul style={{ marginBottom: 0 }}>
          {PAPEIS.map((p) => (
            <li key={p.id}>
              <strong>{p.rotulo}:</strong> {p.explica}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
