import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useTema } from '../lib/tema.js'
import { useDados } from '../lib/dados.jsx'
import { useSessao } from '../lib/auth.jsx'
import { IconLua, IconMenu, IconSol, IconX } from './Icons.jsx'

export const NAV = [
  { to: '/', rotulo: 'Painel', fim: true },
  { to: '/produtos', rotulo: 'Produtos' },
  { to: '/insumos', rotulo: 'Insumos' },
  { to: '/pessoas', rotulo: 'Mão de obra' },
  { to: '/maquinas', rotulo: 'Máquinas' },
  { to: '/fixos', rotulo: 'Custos fixos' },
  { to: '/comparar', rotulo: 'Comparar' },
  { to: '/historico', rotulo: 'Histórico' },
]

function Marca() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
      <rect x="3.5" y="2.5" width="17" height="19" rx="3" stroke="#231a05" strokeWidth="2" />
      <path d="M7.5 7.5h9" stroke="#231a05" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"
        stroke="#231a05"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * O aviso de gravação.
 *
 * Quando os dados moravam no navegador, salvar era instantâneo e invisível.
 * Agora existe rede no caminho, e quem digita precisa saber que o número
 * chegou ao servidor — principalmente quando não chegou.
 */
function EstadoGravacao({ estado }) {
  if (estado === 'salvando') return <span className="gravacao">salvando…</span>
  if (estado === 'erro') {
    return (
      <span className="gravacao gravacao-erro" title="A última alteração não foi gravada">
        não salvou
      </span>
    )
  }
  return <span className="gravacao gravacao-ok">salvo</span>
}

export default function Layout({ children }) {
  const { tema, alternar } = useTema()
  const { negocio, negocios, selecionarNegocio, gravacao, papel } = useDados()
  const { usuario, sair } = useSessao()
  const [menuAberto, setMenuAberto] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    setMenuAberto(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  async function encerrar() {
    await sair()
    navigate('/entrar', { replace: true })
  }

  return (
    <div className="app">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="nav no-print">
        <div className="nav-inner">
          <Link to="/" className="nav-brand">
            <span className="nav-logo">
              <Marca />
            </span>
            Custos &amp; Preço
          </Link>

          <nav className="nav-links" aria-label="Navegação principal">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.fim}
                className={({ isActive }) => 'nav-link' + (isActive ? ' is-active' : '')}
              >
                {item.rotulo}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <EstadoGravacao estado={gravacao} />

            {negocios.length > 0 && (
              <>
                <label className="sr-only" htmlFor="seletor-negocio">
                  Negócio ativo
                </label>
                <select
                  id="seletor-negocio"
                  className="seletor-negocio"
                  value={negocio?.id || ''}
                  onChange={(e) => selecionarNegocio(e.target.value)}
                  title="Trocar de negócio"
                >
                  {negocios.map((ng) => (
                    <option key={ng.id} value={ng.id}>
                      {ng.nome}
                    </option>
                  ))}
                </select>
              </>
            )}

            <button
              className="icon-btn"
              onClick={alternar}
              aria-label={tema === 'claro' ? 'Ativar tema escuro' : 'Ativar tema claro'}
              title="Alternar tema"
            >
              {tema === 'claro' ? <IconLua /> : <IconSol />}
            </button>

            <button
              className="icon-btn nav-toggle"
              onClick={() => setMenuAberto((v) => !v)}
              aria-label="Abrir menu"
              aria-expanded={menuAberto}
            >
              {menuAberto ? <IconX /> : <IconMenu />}
            </button>
          </div>
        </div>
      </header>

      {menuAberto && (
        <div className="mobile-menu no-print">
          <nav className="stack-sm" aria-label="Navegação móvel">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.fim}
                className={({ isActive }) => (isActive ? 'is-active' : '')}
              >
                {item.rotulo}
              </NavLink>
            ))}
            <NavLink to="/negocios">Negócios</NavLink>
            <NavLink to="/equipe">Equipe</NavLink>
            <NavLink to="/dados">Meus dados</NavLink>
            <NavLink to="/ajuda">Como a conta é feita</NavLink>
          </nav>
        </div>
      )}

      {papel === 'leitor' && (
        <div className="faixa-aviso no-print">
          Você tem acesso de leitura a este negócio: dá para ver tudo e exportar, mas
          não para alterar.
        </div>
      )}

      <main className="app-main app-main--wide" id="conteudo">
        {children}
      </main>

      <footer className="footer no-print">
        <div className="footer-inner">
          <div>
            <strong style={{ color: 'var(--text-soft)' }}>Custos &amp; Preço</strong> — o
            custo real de cada produto e o preço que sustenta o negócio.
            <br />
            {usuario?.email} ·{' '}
            <button className="link-botao" onClick={encerrar}>
              sair
            </button>
          </div>
          <nav className="footer-links" aria-label="Links do rodapé">
            <Link to="/negocios">Negócios</Link>
            <Link to="/equipe">Equipe</Link>
            <Link to="/ajuda">Como a conta é feita</Link>
            <Link to="/dados">Meus dados</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
