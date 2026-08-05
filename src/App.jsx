import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'

// A Home é carregada junto com o app; o resto entra sob demanda para que a
// primeira tela não precise baixar as 30 aulas, os 18 temas e os 33 casos.
import Home from './pages/Home.jsx'

const Trilha = lazy(() => import('./pages/Trilha.jsx'))
const Etapa = lazy(() => import('./pages/Etapa.jsx'))
const Aula = lazy(() => import('./pages/Aula.jsx'))
const Temas = lazy(() => import('./pages/Temas.jsx'))
const Tema = lazy(() => import('./pages/Tema.jsx'))
const Testes = lazy(() => import('./pages/Testes.jsx'))
const Teste = lazy(() => import('./pages/Teste.jsx'))
const Exercicios = lazy(() => import('./pages/Exercicios.jsx'))
const Casos = lazy(() => import('./pages/Casos.jsx'))
const Caso = lazy(() => import('./pages/Caso.jsx'))
const Diagnostico = lazy(() => import('./pages/Diagnostico.jsx'))
const Hipoteses = lazy(() => import('./pages/Hipoteses.jsx'))
const Kpis = lazy(() => import('./pages/Kpis.jsx'))
const Biblioteca = lazy(() => import('./pages/Biblioteca.jsx'))
const Material = lazy(() => import('./pages/Material.jsx'))
const Glossario = lazy(() => import('./pages/Glossario.jsx'))
const MeusDados = lazy(() => import('./pages/MeusDados.jsx'))
const Sobre = lazy(() => import('./pages/Sobre.jsx'))
const NaoEncontrado = lazy(() => import('./pages/NaoEncontrado.jsx'))

function Carregando() {
  return (
    <div className="empty" style={{ border: 'none', background: 'transparent' }}>
      <p className="muted">Carregando…</p>
    </div>
  )
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<Carregando />}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/trilha" element={<Trilha />} />
          <Route path="/trilha/:etapaId" element={<Etapa />} />
          <Route path="/aula/:aulaId" element={<Aula />} />

          <Route path="/temas" element={<Temas />} />
          <Route path="/tema/:temaId" element={<Tema />} />

          <Route path="/aulas-testes" element={<Testes />} />
          <Route path="/teste/:quizId" element={<Teste />} />

          <Route path="/exercicios" element={<Exercicios />} />

          <Route path="/casos" element={<Casos />} />
          <Route path="/caso/:casoId" element={<Caso />} />

          <Route path="/diagnostico" element={<Diagnostico />} />
          <Route path="/hipoteses" element={<Hipoteses />} />

          <Route path="/kpis" element={<Kpis />} />
          <Route path="/kpis/:aba" element={<Kpis />} />

          <Route path="/biblioteca" element={<Biblioteca />} />
          <Route path="/material/:materialId" element={<Material />} />

          <Route path="/glossario" element={<Glossario />} />
          <Route path="/meus-dados" element={<MeusDados />} />
          <Route path="/sobre" element={<Sobre />} />

          {/* Atalhos antigos / alternativos */}
          <Route path="/testes" element={<Navigate to="/aulas-testes" replace />} />

          <Route path="*" element={<NaoEncontrado />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
