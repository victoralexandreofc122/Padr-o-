import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { useSessao } from './lib/auth.jsx'
import { useDados } from './lib/dados.jsx'
import { configurado } from './lib/supabase.js'
import Entrar from './pages/Entrar.jsx'
import DefinirSenha from './pages/DefinirSenha.jsx'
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
const Equipe = lazy(() => import('./pages/Equipe.jsx'))
const Importar = lazy(() => import('./pages/Importar.jsx'))
const Dados = lazy(() => import('./pages/Dados.jsx'))
const Ajuda = lazy(() => import('./pages/Ajuda.jsx'))
const NaoEncontrado = lazy(() => import('./pages/NaoEncontrado.jsx'))

function Carregando({ texto = 'Carregando…' }) {
  return (
    <div className="empty" style={{ border: 'none', background: 'transparent' }}>
      <p className="muted">{texto}</p>
    </div>
  )
}

/** Sem as chaves do Supabase o app não tem como funcionar — melhor dizer isso. */
function FaltaConfigurar() {
  return (
    <div className="tela-centro">
      <div className="card" style={{ maxWidth: '32rem' }}>
        <h1 className="card-title">Falta conectar o banco</h1>
        <p>
          As variáveis <code>VITE_SUPABASE_URL</code> e{' '}
          <code>VITE_SUPABASE_ANON_KEY</code> não estão definidas, então o site não
          consegue falar com o servidor.
        </p>
        <p style={{ marginBottom: 0 }}>
          Em desenvolvimento, copie <code>.env.example</code> para <code>.env</code> e
          preencha com os dados do seu projeto no Supabase. Na Vercel, defina as duas
          em Settings → Environment Variables e publique de novo.
        </p>
      </div>
    </div>
  )
}

/**
 * Portão de entrada. Enquanto a sessão está sendo verificada não decide nada:
 * decidir cedo faria a tela de login piscar para quem já está logado, a cada
 * recarga de página.
 */
function ExigeSessao({ children }) {
  const { usuario, carregando } = useSessao()
  const location = useLocation()

  if (carregando) return <Carregando texto="Verificando sua sessão…" />
  if (!usuario) {
    return <Navigate to="/entrar" replace state={{ de: location.pathname }} />
  }
  return children
}

/** Dentro do app, sem negócio cadastrado não há o que calcular. */
function ExigeNegocio({ children }) {
  const { negocio, carregando } = useDados()
  const location = useLocation()
  const livre = ['/negocios', '/dados', '/ajuda', '/importar'].includes(location.pathname)

  if (carregando) return <Carregando texto="Abrindo seus negócios…" />
  if (!negocio && !livre) return <Navigate to="/negocios" replace />
  return children
}

export default function App() {
  if (!configurado) return <FaltaConfigurar />

  return (
    <Routes>
      <Route path="/entrar" element={<Entrar />} />
      <Route path="/definir-senha" element={<DefinirSenha />} />

      <Route
        path="*"
        element={
          <ExigeSessao>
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
                    <Route path="/equipe" element={<Equipe />} />
                    <Route path="/importar" element={<Importar />} />
                    <Route path="/dados" element={<Dados />} />
                    <Route path="/ajuda" element={<Ajuda />} />
                    <Route path="*" element={<NaoEncontrado />} />
                  </Routes>
                </ExigeNegocio>
              </Suspense>
            </Layout>
          </ExigeSessao>
        }
      />
    </Routes>
  )
}
