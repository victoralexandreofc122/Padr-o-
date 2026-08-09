import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { useDados } from './lib/dados.js'
import Painel from './pages/Painel.jsx'

const Insumos = lazy(() => import('./pages/Insumos.jsx'))
const Pessoas = lazy(() => import('./pages/Pessoas.jsx'))
const Maquinas = lazy(() => import('./pages/Maquinas.jsx'))
const Fixos = lazy(() => import('./pages/Fixos.jsx'))
const Produtos = lazy(() => import('./pages/Produtos.jsx'))
const Produto = lazy(() => import('./pages/Produto.jsx'))
const Comparar = lazy(() => import('./pages/Comparar.jsx'))
const Historico = lazy(() => import('./pages/Historico.jsx'))
const Negocios = lazy(() => import('./pages/Negocios.jsx'))
const Dados = lazy(() => import('./pages/Dados.jsx'))
const Ajuda = lazy(() => import('./pages/Ajuda.jsx'))
const NaoEncontrado = lazy(() => import('./pages/NaoEncontrado.jsx'))

function Carregando() {
  return (
    <div className="empty" style={{ border: 'none', background: 'transparent' }}>
      <p className="muted">Carregando…</p>
    </div>
  )
}

/**
 * Sem negócio cadastrado não há o que calcular: manda para a tela de negócios,
 * que é também a tela de boas-vindas. "/dados" e "/ajuda" ficam de fora — dá
 * para importar um backup ou ler as fórmulas antes de criar qualquer coisa.
 */
function ExigeNegocio({ children }) {
  const { negocio } = useDados()
  const location = useLocation()
  const livre = ['/negocios', '/dados', '/ajuda'].includes(location.pathname)
  if (!negocio && !livre) return <Navigate to="/negocios" replace />
  return children
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<Carregando />}>
        <ExigeNegocio>
          <Routes>
            <Route path="/" element={<Painel />} />
            <Route path="/insumos" element={<Insumos />} />
            <Route path="/pessoas" element={<Pessoas />} />
            <Route path="/maquinas" element={<Maquinas />} />
            <Route path="/fixos" element={<Fixos />} />
            <Route path="/produtos" element={<Produtos />} />
            <Route path="/produto/:produtoId" element={<Produto />} />
            <Route path="/comparar" element={<Comparar />} />
            <Route path="/historico" element={<Historico />} />
            <Route path="/negocios" element={<Negocios />} />
            <Route path="/dados" element={<Dados />} />
            <Route path="/ajuda" element={<Ajuda />} />
            <Route path="*" element={<NaoEncontrado />} />
          </Routes>
        </ExigeNegocio>
      </Suspense>
    </Layout>
  )
}
