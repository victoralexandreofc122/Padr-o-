import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getQuiz } from '../content/quizzes/index.js'
import { ETAPAS_POR_ID } from '../content/trilha.js'
import { KEYS, useStored } from '../lib/storage.js'
import NaoEncontrado from './NaoEncontrado.jsx'
import { IconSeta, IconTrofeu } from '../components/Icons.jsx'

const LETRAS = ['A', 'B', 'C', 'D', 'E']

export default function Teste() {
  const { quizId } = useParams()
  const quiz = getQuiz(quizId)
  const [resultados, setResultados] = useStored(KEYS.quizzes, {})

  const [respostas, setRespostas] = useState({})
  const [finalizado, setFinalizado] = useState(false)

  if (!quiz) return <NaoEncontrado />

  const etapa = ETAPAS_POR_ID[quiz.etapa]
  const total = quiz.questoes.length
  const respondidas = Object.keys(respostas).length

  const acertos = quiz.questoes.reduce((soma, q, i) => {
    const escolha = respostas[i]
    if (escolha === undefined) return soma
    return soma + (q.alternativas[escolha]?.correta ? 1 : 0)
  }, 0)

  const nota = Math.round((acertos / total) * 100)
  const aprovado = nota >= quiz.notaCorte

  function responder(indiceQuestao, indiceAlternativa) {
    if (finalizado || respostas[indiceQuestao] !== undefined) return
    setRespostas((prev) => ({ ...prev, [indiceQuestao]: indiceAlternativa }))
  }

  function finalizar() {
    const notaFinal = Math.round((acertos / total) * 100)
    const aprovadoFinal = notaFinal >= quiz.notaCorte
    const anterior = resultados?.[quizId]

    setResultados({
      ...(resultados || {}),
      [quizId]: {
        nota: notaFinal,
        acertos,
        total,
        aprovado: aprovadoFinal || anterior?.aprovado === true,
        em: new Date().toISOString(),
        tentativas: (anterior?.tentativas || 0) + 1,
      },
    })
    setFinalizado(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function refazer() {
    setRespostas({})
    setFinalizado(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="reading">
      <nav className="crumbs">
        <Link to="/aulas-testes">Testes</Link>
        {etapa && (
          <>
            <span className="crumbs-sep">/</span>
            <Link to={`/trilha/${etapa.id}`}>{etapa.titulo}</Link>
          </>
        )}
      </nav>

      <div className="page-head">
        <div className="page-eyebrow">
          {etapa ? `Etapa ${etapa.numero}` : 'Avaliação'}
        </div>
        <h1 className="page-title">{quiz.titulo}</h1>
        <p className="page-sub">{quiz.descricao}</p>
      </div>

      {finalizado && (
        <div className="quiz-resultado">
          <div className={'quiz-nota ' + (aprovado ? 'aprovado' : 'reprovado')}>
            {nota}%
          </div>
          <p style={{ fontSize: 'var(--fs-lg)', marginBottom: 'var(--sp-2)' }}>
            {acertos} de {total} corretas
          </p>
          {aprovado ? (
            <p className="soft">
              <IconTrofeu
                style={{ width: 16, height: 16, verticalAlign: 'middle', color: 'var(--ok)' }}
              />{' '}
              Aprovado — você superou a nota de corte de {quiz.notaCorte}%.
            </p>
          ) : (
            <p className="soft">
              A nota de corte é {quiz.notaCorte}%. Revise as explicações abaixo,
              principalmente das questões que você errou, e refaça o teste.
            </p>
          )}
          <div className="row" style={{ justifyContent: 'center', marginTop: 'var(--sp-4)' }}>
            <button className="btn" onClick={refazer}>
              Refazer o teste
            </button>
            {etapa && (
              <Link className="btn btn-ghost" to={`/trilha/${etapa.id}`}>
                Revisar as aulas da etapa
              </Link>
            )}
          </div>
        </div>
      )}

      <div className="quiz-progresso">
        {quiz.questoes.map((q, i) => {
          const escolha = respostas[i]
          let classe = 'quiz-progresso-item'
          if (escolha !== undefined) {
            classe += q.alternativas[escolha]?.correta ? ' certa' : ' errada'
          }
          return <div key={i} className={classe} />
        })}
      </div>

      <p className="small muted" style={{ marginBottom: 'var(--sp-5)' }}>
        {respondidas} de {total} respondidas · a explicação aparece assim que você
        escolhe.
      </p>

      {quiz.questoes.map((questao, i) => {
        const escolha = respostas[i]
        const respondida = escolha !== undefined

        return (
          <div className="quiz-question" key={i}>
            <div className="quiz-num">Questão {i + 1}</div>
            <div className="quiz-enunciado">{questao.pergunta}</div>

            {questao.alternativas.map((alt, j) => {
              let classe = 'quiz-alt'
              if (respondida) {
                if (alt.correta) classe += ' correta'
                else if (j === escolha) classe += ' errada'
              }
              return (
                <button
                  key={j}
                  className={classe}
                  onClick={() => responder(i, j)}
                  disabled={respondida}
                >
                  <span className="quiz-alt-letra">{LETRAS[j]}</span>
                  <span>{alt.texto}</span>
                </button>
              )
            })}

            {respondida && (
              <div className="quiz-explica">
                <strong>
                  {questao.alternativas[escolha].correta
                    ? 'Correto. '
                    : 'Não é a melhor resposta. '}
                </strong>
                {questao.alternativas[escolha].explicacao}
                {!questao.alternativas[escolha].correta && (
                  <>
                    <br />
                    <br />
                    <strong>Resposta correta: </strong>
                    {
                      questao.alternativas.find((a) => a.correta)?.explicacao
                    }
                  </>
                )}
              </div>
            )}
          </div>
        )
      })}

      {!finalizado && (
        <button
          className="btn btn-primary btn-lg btn-block"
          disabled={respondidas < total}
          onClick={finalizar}
        >
          {respondidas < total
            ? `Responda todas as questões (${respondidas}/${total})`
            : 'Ver resultado'}
          <IconSeta style={{ width: 16, height: 16 }} />
        </button>
      )}
    </div>
  )
}
