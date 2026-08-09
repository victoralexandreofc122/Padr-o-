import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTema } from '../lib/tema.js'
import { useDados } from '../lib/dados.js'
import { IconLua, IconMenu, IconSol, IconX } from '../../src/components/Icons.jsx'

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

export default function Layout({ children }) {
  const { tema, alternar } = useTema()
  const { negocio, negocios, selecionarNegocio } = useDados()
  const [menuAberto, setMenuAberto] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuAberto(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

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
            <NavLink to="/negocios" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Negócios
            </NavLink>
            <NavLink to="/dados" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Meus dados
            </NavLink>
            <NavLink to="/ajuda" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Como a conta é feita
            </NavLink>
          </nav>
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
            Seus dados ficam salvos apenas neste navegador. Faça backup em “Meus dados”.
          </div>
          <nav className="footer-links" aria-label="Links do rodapé">
            <Link to="/negocios">Negócios</Link>
            <Link to="/ajuda">Como a conta é feita</Link>
            <Link to="/dados">Meus dados</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
