import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useSessao } from '../lib/auth.jsx'

/**
 * Para onde levam o link do convite e o de recuperacao de senha.
 *
 * Nos dois casos o Supabase ja abriu uma sessao valida quando a pessoa chega
 * aqui — o link e a prova de que ela tem acesso ao e-mail. O que falta e
 * escolher a senha.
 */
export default function DefinirSenha() {
  const { usuario, carregando, definirSenha } = useSessao()
  const navigate = useNavigate()

  const [nome, setNome] = useState('')
  const [senha, setSenha] = useState('')
  const [repetir, setRepetir] = useState('')
  const [erro, setErro] = useState(null)
  const [enviando, setEnviando] = useState(false)

  if (carregando) {
    return (
      <div className="tela-centro">
        <p className="muted">Validando o link…</p>
      </div>
    )
  }

  // Link expirado ou já usado: o Supabase não abre sessão, e não há o que fazer
  // nesta tela além de mandar de volta para o login.
  if (!usuario) {
    return (
      <div className="tela-centro">
        <div className="cartao-entrada">
          <h1 className="page-title" style={{ fontSize: 'var(--fs-xl)' }}>
            Link inválido ou vencido
          </h1>
          <p className="muted small">
            Links de convite e de recuperação valem por tempo limitado e só podem ser
            usados uma vez. Peça um novo convite, ou use “esqueci minha senha” na tela
            de login.
          </p>
          <button className="btn btn-primary btn-block" onClick={() => navigate('/entrar')}>
            Ir para o login
          </button>
        </div>
      </div>
    )
  }

  async function aoEnviar(e) {
    e.preventDefault()
    setErro(null)

    if (senha.length < 8) {
      setErro('A senha precisa ter pelo menos 8 caracteres.')
      return
    }
    if (senha !== repetir) {
      setErro('As duas senhas não são iguais.')
      return
    }

    setEnviando(true)
    const r = await definirSenha(senha, nome.trim() || null)
    setEnviando(false)
    if (!r.ok) setErro(r.mensagem)
    else navigate('/', { replace: true })
  }

  return (
    <div className="tela-centro">
      <div className="cartao-entrada">
        <h1 className="page-title" style={{ fontSize: 'var(--fs-xl)' }}>
          Defina sua senha
        </h1>
        <p className="muted small">
          Você entrou como <strong>{usuario.email}</strong>. Escolha uma senha para as
          próximas vezes.
        </p>

        <form onSubmit={aoEnviar} className="stack-sm">
          <div className="field">
            <label htmlFor="nome">Como quer ser chamado</label>
            <input
              id="nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="opcional — aparece para a equipe"
            />
          </div>

          <div className="field">
            <label htmlFor="senha">Senha</label>
            <input
              id="senha"
              type="password"
              autoComplete="new-password"
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="mínimo de 8 caracteres"
            />
          </div>

          <div className="field">
            <label htmlFor="repetir">Repita a senha</label>
            <input
              id="repetir"
              type="password"
              autoComplete="new-password"
              required
              value={repetir}
              onChange={(e) => setRepetir(e.target.value)}
            />
          </div>

          {erro && (
            <div className="callout callout-danger" style={{ margin: 0 }}>
              <p style={{ marginBottom: 0 }}>{erro}</p>
            </div>
          )}

          <button className="btn btn-primary btn-block" disabled={enviando}>
            {enviando ? 'Salvando…' : 'Salvar e entrar'}
          </button>
        </form>
      </div>
    </div>
  )
}
