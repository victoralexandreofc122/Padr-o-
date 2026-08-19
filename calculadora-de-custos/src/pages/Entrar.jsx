import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useSessao } from '../lib/auth.jsx'

export default function Entrar() {
  const { usuario, carregando, entrar, pedirRecuperacao } = useSessao()
  const navigate = useNavigate()
  const location = useLocation()

  const [modo, setModo] = useState('entrar') // entrar | recuperar
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState(null)
  const [aviso, setAviso] = useState(null)
  const [enviando, setEnviando] = useState(false)

  if (carregando) {
    return (
      <div className="tela-centro">
        <p className="muted">Verificando sua sessão…</p>
      </div>
    )
  }
  if (usuario) return <Navigate to={location.state?.de || '/'} replace />

  async function aoEnviar(e) {
    e.preventDefault()
    setErro(null)
    setAviso(null)
    setEnviando(true)

    if (modo === 'recuperar') {
      const r = await pedirRecuperacao(email)
      setEnviando(false)
      // A resposta é a mesma existindo ou não a conta: dizer "esse e-mail não
      // existe" entregaria de graça quem tem cadastro aqui.
      if (!r.ok) setErro(r.mensagem)
      else setAviso('Se houver conta com esse e-mail, o link de redefinição já está a caminho.')
      return
    }

    const r = await entrar(email, senha)
    setEnviando(false)
    if (!r.ok) setErro(r.mensagem)
    else navigate(location.state?.de || '/', { replace: true })
  }

  return (
    <div className="tela-centro">
      <div className="cartao-entrada">
        <div className="entrada-marca">
          <span className="nav-logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
              <rect x="3.5" y="2.5" width="17" height="19" rx="3" stroke="#231a05" strokeWidth="2" />
              <path d="M7.5 7.5h9" stroke="#231a05" strokeWidth="2" strokeLinecap="round" />
              <path
                d="M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"
                stroke="#231a05"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          Custos &amp; Preço
        </div>

        <h1 className="page-title" style={{ fontSize: 'var(--fs-xl)' }}>
          {modo === 'entrar' ? 'Entrar na sua conta' : 'Recuperar a senha'}
        </h1>
        <p className="muted small">
          {modo === 'entrar'
            ? 'Seus negócios, insumos e fichas técnicas ficam na conta — e aparecem igual em qualquer aparelho.'
            : 'Informe o e-mail da conta. Você recebe um link para definir uma senha nova.'}
        </p>

        <form onSubmit={aoEnviar} className="stack-sm">
          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
            />
          </div>

          {modo === 'entrar' && (
            <div className="field">
              <label htmlFor="senha">Senha</label>
              <input
                id="senha"
                type="password"
                autoComplete="current-password"
                required
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="••••••••"
              />
            </div>
          )}

          {erro && (
            <div className="callout callout-danger" style={{ margin: 0 }}>
              <p style={{ marginBottom: 0 }}>{erro}</p>
            </div>
          )}
          {aviso && (
            <div className="callout callout-ok" style={{ margin: 0 }}>
              <p style={{ marginBottom: 0 }}>{aviso}</p>
            </div>
          )}

          <button className="btn btn-primary btn-block" disabled={enviando}>
            {enviando ? 'Aguarde…' : modo === 'entrar' ? 'Entrar' : 'Enviar link'}
          </button>
        </form>

        <div className="divider" />

        <button
          className="link-botao"
          onClick={() => {
            setModo(modo === 'entrar' ? 'recuperar' : 'entrar')
            setErro(null)
            setAviso(null)
          }}
        >
          {modo === 'entrar' ? 'Esqueci minha senha' : 'Voltar para o login'}
        </button>

        <p className="muted xs" style={{ marginTop: 'var(--sp-4)', marginBottom: 0 }}>
          O cadastro é por convite: quem administra um negócio convida pelo e-mail, e
          o acesso começa quando você define a senha.
        </p>
      </div>
    </div>
  )
}
