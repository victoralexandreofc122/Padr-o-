import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProgresso } from '../lib/progresso.js'
import { ETAPAS, ETAPAS_POR_ID, TOTAL_AULAS } from '../content/trilha.js'
import { KEYS, useStored } from '../lib/storage.js'
import { nivelMaturidade } from '../lib/scoring.js'
import {
  IconAlvo,
  IconBanco,
  IconCaneta,
  IconEstetoscopio,
  IconGrafico,
  IconLampada,
  IconLivro,
  IconPasta,
  IconProva,
  IconSeta,
} from '../components/Icons.jsx'

const MODULOS = [
  {
    to: '/trilha',
    icone: IconLivro,
    titulo: 'Trilha guiada',
    texto:
      'Do zero ao avançado em 6 etapas e 30 aulas, com progresso salvo e ordem pensada para não pular o que importa.',
  },
  {
    to: '/temas',
    icone: IconPasta,
    titulo: 'Temas específicos',
    texto:
      'Aprofundamentos por modelo de negócio e por disciplina: SaaS, e-commerce, marketplace, CRO, pricing, comunidade.',
  },
  {
    to: '/aulas-testes',
    icone: IconProva,
    titulo: 'Testes',
    texto:
      'Avalie o que fixou. Questões com explicação em todas as alternativas, nota e histórico de tentativas.',
  },
  {
    to: '/exercicios',
    icone: IconCaneta,
    titulo: 'Exercícios',
    texto:
      'Prática aplicada ao seu negócio, com modelo de resposta e checklist de qualidade. Tudo salvo e imprimível.',
  },
  {
    to: '/casos',
    icone: IconAlvo,
    titulo: 'Casos de sucesso',
    texto:
      'Casos reais destrinchados até o princípio replicável — com as fontes dos números sempre declaradas.',
  },
  {
    to: '/diagnostico',
    icone: IconEstetoscopio,
    titulo: 'Diagnóstico de growth',
    texto:
      'Avalie a maturidade da empresa em 9 dimensões, descubra o gargalo real e receba um plano de 30/60/90 dias.',
  },
  {
    to: '/hipoteses',
    icone: IconLampada,
    titulo: 'Criador de hipóteses',
    texto:
      'Monte hipóteses testáveis, priorize com ICE, RICE ou PXL e gerencie o backlog de experimentos.',
  },
  {
    to: '/kpis',
    icone: IconGrafico,
    titulo: 'Sistema de KPIs',
    texto:
      'Biblioteca de indicadores, painéis prontos por tipo de negócio e calculadoras de CAC, LTV, payback e amostra.',
  },
  {
    to: '/biblioteca',
    icone: IconBanco,
    titulo: 'Materiais',
    texto:
      'Playbooks, checklists, templates e planilhas para baixar em PDF ou CSV e usar na operação.',
  },
]

/**
 * O conteúdo (aulas, temas, casos…) é pesado e não precisa bloquear a primeira
 * tela: a Home renderiza com o progresso salvo e completa os números depois.
 */
function useAcervo() {
  const [acervo, setAcervo] = useState(null)

  useEffect(() => {
    let ativo = true
    Promise.all([
      import('../content/aulas/index.js'),
      import('../content/temas/index.js'),
      import('../content/casos.js'),
      import('../content/kpis.js'),
      import('../content/materiais.js'),
    ]).then(([aulas, temas, casos, kpis, materiais]) => {
      if (!ativo) return
      setAcervo({
        getAula: aulas.getAula,
        aulas: aulas.AULAS.length,
        temas: temas.TEMAS.length,
        casos: casos.CASOS.length,
        kpis: kpis.KPIS.length,
        materiais: materiais.MATERIAIS.length,
      })
    })
    return () => {
      ativo = false
    }
  }, [])

  return acervo
}

export default function Home() {
  const { pct, totalConcluidas, proximaAula, progressoEtapa } = useProgresso()
  const [diagnostico] = useStored(KEYS.diagnostico, null)
  const [hipoteses] = useStored(KEYS.hipoteses, [])
  const acervo = useAcervo()

  const aula = acervo && proximaAula ? acervo.getAula(proximaAula) : null
  const etapaDaProxima = aula ? ETAPAS_POR_ID[aula.etapa] : null
  const nivel =
    diagnostico?.scoreGlobal != null ? nivelMaturidade(diagnostico.scoreGlobal) : null
  const backlogAberto = (hipoteses || []).filter(
    (h) => h.status === 'backlog' || h.status === 'rodando'
  ).length

  return (
    <div>
      <section className="hero">
        <div className="page-eyebrow">Manual + sistema de execução</div>
        <h1 className="hero-titulo">
          Tudo sobre <span className="destaque">Growth Marketing</span>, em um lugar
          só
        </h1>
        <p className="hero-sub">
          Aprenda o método completo com uma trilha guiada e, ao mesmo tempo, execute:
          diagnostique a sua empresa, descubra o gargalo real, gere hipóteses
          priorizadas e monte o painel de KPIs. Funciona para qualquer tipo de
          negócio — e tudo fica salvo no seu navegador.
        </p>
        <div className="row">
          <Link className="btn btn-primary btn-lg" to="/trilha">
            {totalConcluidas > 0 ? 'Continuar a trilha' : 'Começar pela trilha'}
            <IconSeta style={{ width: 16, height: 16 }} />
          </Link>
          <Link className="btn btn-lg" to="/diagnostico">
            Diagnosticar minha empresa
          </Link>
        </div>
      </section>

      {/* Painel de progresso */}
      <section className="grid grid-4" style={{ marginBottom: 'var(--sp-7)' }}>
        <div className="stat-tile">
          <div className="stat-valor" style={{ color: 'var(--brand)' }}>
            {pct}%
          </div>
          <div className="stat-rotulo">
            Trilha concluída · {totalConcluidas} de {TOTAL_AULAS} aulas
          </div>
          <div className="progress" style={{ marginTop: 'var(--sp-3)' }}>
            <div className="progress-bar" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="stat-tile">
          <div
            className="stat-valor"
            style={{ color: nivel ? `var(--${nivel.cor})` : 'var(--text-mute)' }}
          >
            {diagnostico?.scoreGlobal != null
              ? Math.round(diagnostico.scoreGlobal)
              : '—'}
          </div>
          <div className="stat-rotulo">
            {nivel ? `Maturidade: ${nivel.nome}` : 'Diagnóstico ainda não feito'}
          </div>
        </div>

        <div className="stat-tile">
          <div className="stat-valor">{backlogAberto}</div>
          <div className="stat-rotulo">
            {backlogAberto === 1 ? 'Hipótese no backlog' : 'Hipóteses no backlog'}
          </div>
        </div>

        <div className="stat-tile">
          <div className="stat-valor">
            {acervo ? acervo.aulas + acervo.temas + acervo.casos : '—'}
          </div>
          <div className="stat-rotulo">
            {acervo
              ? `Conteúdos: ${acervo.aulas} aulas, ${acervo.temas} temas, ${acervo.casos} casos`
              : 'Carregando acervo…'}
          </div>
        </div>
      </section>

      {/* Próxima aula */}
      {aula && (
        <section style={{ marginBottom: 'var(--sp-7)' }}>
          <h2 className="section-title">Continue de onde parou</h2>
          <Link to={`/aula/${aula.id}`} className="card card-link">
            <div className="row-between">
              <div>
                <div className="xs muted" style={{ marginBottom: 4 }}>
                  {etapaDaProxima
                    ? `Etapa ${etapaDaProxima.numero} · ${etapaDaProxima.titulo}`
                    : 'Próxima aula'}
                </div>
                <div className="card-title" style={{ marginBottom: 4 }}>
                  {aula.titulo}
                </div>
                <p className="card-text">{aula.resumo}</p>
              </div>
              <IconSeta style={{ width: 20, height: 20, flexShrink: 0 }} />
            </div>
          </Link>
        </section>
      )}

      {/* Módulos */}
      <section style={{ marginBottom: 'var(--sp-7)' }}>
        <h2 className="section-title">O que tem aqui dentro</h2>
        <div className="grid grid-3">
          {MODULOS.map((m) => {
            const Icone = m.icone
            return (
              <Link key={m.to} to={m.to} className="modulo-card">
                <div className="modulo-icone">
                  <Icone />
                </div>
                <div className="card-title">{m.titulo}</div>
                <p className="card-text">{m.texto}</p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Etapas */}
      <section style={{ marginBottom: 'var(--sp-7)' }}>
        <div className="row-between" style={{ marginBottom: 'var(--sp-4)' }}>
          <h2 className="section-title" style={{ margin: 0 }}>
            A trilha em 6 etapas
          </h2>
          <Link to="/trilha" className="btn btn-ghost btn-sm">
            Ver tudo
          </Link>
        </div>
        <div className="stack">
          {ETAPAS.map((etapa) => {
            const p = progressoEtapa(etapa.id)
            return (
              <Link
                key={etapa.id}
                to={`/trilha/${etapa.id}`}
                className={
                  'etapa-card' +
                  (p.pct === 100 ? ' concluida' : p.pct > 0 ? ' em-andamento' : '')
                }
              >
                <div className="etapa-num">{etapa.numero}</div>
                <div>
                  <div className="etapa-nome">{etapa.titulo}</div>
                  <p className="etapa-desc">{etapa.resumo}</p>
                </div>
                <div className="etapa-prog">
                  <div className="small" style={{ marginBottom: 6 }}>
                    {p.feitas}/{p.total} aulas
                  </div>
                  <div className="progress" style={{ width: 100 }}>
                    <div className="progress-bar" style={{ width: `${p.pct}%` }} />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Números do acervo */}
      <section className="card">
        <h3 className="card-title">O que está incluído</h3>
        <div className="grid grid-4" style={{ marginTop: 'var(--sp-4)' }}>
          {[
            [acervo?.aulas, 'aulas na trilha guiada'],
            [acervo?.temas, 'temas específicos'],
            [acervo?.casos, 'casos de sucesso'],
            [acervo?.kpis, 'KPIs documentados'],
            [acervo?.materiais, 'materiais para baixar'],
            ['9', 'dimensões no diagnóstico'],
            ['3', 'métodos de priorização'],
            ['10+', 'calculadoras de growth'],
          ].map(([valor, rotulo]) => (
            <div key={rotulo}>
              <div className="stat-valor" style={{ fontSize: 'var(--fs-xl)' }}>
                {valor ?? '—'}
              </div>
              <div className="stat-rotulo">{rotulo}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
