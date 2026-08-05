import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'

import Home from './pages/Home.jsx'
import Trilha from './pages/Trilha.jsx'
import Etapa from './pages/Etapa.jsx'
import Aula from './pages/Aula.jsx'
import Temas from './pages/Temas.jsx'
import Tema from './pages/Tema.jsx'
import Testes from './pages/Testes.jsx'
import Teste from './pages/Teste.jsx'
import Exercicios from './pages/Exercicios.jsx'
import Casos from './pages/Casos.jsx'
import Caso from './pages/Caso.jsx'
import Diagnostico from './pages/Diagnostico.jsx'
import Hipoteses from './pages/Hipoteses.jsx'
import Kpis from './pages/Kpis.jsx'
import Biblioteca from './pages/Biblioteca.jsx'
import Material from './pages/Material.jsx'
import Glossario from './pages/Glossario.jsx'
import MeusDados from './pages/MeusDados.jsx'
import Sobre from './pages/Sobre.jsx'
import NaoEncontrado from './pages/NaoEncontrado.jsx'

export default function App() {
  return (
    <Layout>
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
    </Layout>
  )
}
