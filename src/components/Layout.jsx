import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTema } from '../lib/tema.js'

// A busca precisa do índice de todo o conteúdo; carregar sob demanda evita
// baixar aulas, temas e casos antes de o usuário abrir a busca.
const BuscaGlobal = lazy(() => import('./BuscaGlobal.jsx'))
import {
  IconBusca,
  IconLogo,
  IconLua,
  IconMenu,
  IconSol,
  IconX,
} from './Icons.jsx'

export const NAV = [
  { to: '/trilha', rotulo: 'Trilha' },
  { to: '/temas', rotulo: 'Temas' },
  { to: '/aulas-testes', rotulo: 'Testes' },
  { to: '/exercicios', rotulo: 'Exercícios' },
  { to: '/casos', rotulo: 'Casos' },
  { to: '/diagnostico', rotulo: 'Diagnóstico' },
  { to: '/hipoteses', rotulo: 'Hipóteses' },
  { to: '/kpis', rotulo: 'KPIs' },
  { to: '/biblioteca', rotulo: 'Biblioteca' },
]

export default function Layout({ children }) {
  const { tema, alternar } = useTema()
  const [menuAberto, setMenuAberto] = useState(false)
  const [buscaAberta, setBuscaAberta] = useState(false)
  const location = useLocation()

  // Fecha menus e sobe a pagina a cada navegacao.
  useEffect(() => {
    setMenuAberto(false)
    setBuscaAberta(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  // Ctrl/Cmd + K abre a busca.
  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setBuscaAberta((v) => !v)
      }
      if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) {
        e.preventDefault()
        setBuscaAberta(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="app">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="nav no-print">
        <div className="nav-inner">
          <Link to="/" className="nav-brand">
            <span className="nav-logo">
              <IconLogo />
            </span>
            Growth OS
          </Link>

          <nav className="nav-links" aria-label="Navegação principal">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  'nav-link' + (isActive ? ' is-active' : '')
                }
              >
                {item.rotulo}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={() => setBuscaAberta(true)}
              aria-label="Buscar (Ctrl+K)"
              title="Buscar (Ctrl+K)"
            >
              <IconBusca />
            </button>
            <button
              className="icon-btn"
              onClick={alternar}
              aria-label={
                tema === 'claro' ? 'Ativar tema escuro' : 'Ativar tema claro'
              }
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
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Início
            </NavLink>
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? 'is-active' : '')}
              >
                {item.rotulo}
              </NavLink>
            ))}
            <NavLink to="/glossario" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Glossário
            </NavLink>
            <NavLink to="/meus-dados" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Meus dados
            </NavLink>
          </nav>
        </div>
      )}

      {buscaAberta && (
        <Suspense fallback={null}>
          <BuscaGlobal aoFechar={() => setBuscaAberta(false)} />
        </Suspense>
      )}

      <main className="app-main" id="conteudo">
        {children}
      </main>

      <footer className="footer no-print">
        <div className="footer-inner">
          <div>
            <strong style={{ color: 'var(--text-soft)' }}>Growth OS</strong> — manual
            educativo e sistema de execução de Growth Marketing.
            <br />
            Seus dados ficam salvos apenas neste navegador.
          </div>
          <nav className="footer-links" aria-label="Links do rodapé">
            <Link to="/glossario">Glossário</Link>
            <Link to="/biblioteca">Materiais</Link>
            <Link to="/meus-dados">Meus dados</Link>
            <Link to="/sobre">Sobre e fontes</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
