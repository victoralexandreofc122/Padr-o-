import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  KEYS,
  clearAll,
  clearKey,
  downloadBackup,
  importBackup,
  readKey,
  storageSize,
} from '../lib/storage.js'
import { useProgresso } from '../lib/progresso.js'
import { data } from '../lib/format.js'
import { IconDownload, IconLixeira, IconUpload } from '../components/Icons.jsx'

const SECOES = [
  { chave: KEYS.progresso, rotulo: 'Progresso na trilha', conta: (v) => Object.keys(v?.aulas || {}).length, unidade: 'aulas concluídas' },
  { chave: KEYS.quizzes, rotulo: 'Resultados dos testes', conta: (v) => Object.keys(v || {}).length, unidade: 'testes feitos' },
  { chave: KEYS.exercicios, rotulo: 'Respostas dos exercícios', conta: (v) => Object.keys(v || {}).length, unidade: 'exercícios iniciados' },
  { chave: KEYS.hipoteses, rotulo: 'Backlog de hipóteses', conta: (v) => (v || []).length, unidade: 'hipóteses' },
  { chave: KEYS.diagnostico, rotulo: 'Diagnóstico de growth', conta: (v) => Object.keys(v?.respostas || {}).length, unidade: 'perguntas respondidas' },
  { chave: KEYS.kpis, rotulo: 'Painel de KPIs', conta: (v) => Object.keys(v?.valores || {}).length, unidade: 'indicadores preenchidos' },
  { chave: KEYS.notas, rotulo: 'Anotações nas aulas', conta: (v) => Object.keys(v || {}).length, unidade: 'aulas com anotação' },
]

export default function MeusDados() {
  const [aviso, setAviso] = useState(null)
  const [modo, setModo] = useState('substituir')
  const inputRef = useRef(null)
  const { pct, totalConcluidas, total } = useProgresso()

  function aoEscolherArquivo(e) {
    const arquivo = e.target.files?.[0]
    if (!arquivo) return
    const leitor = new FileReader()
    leitor.onload = () => {
      const r = importBackup(String(leitor.result), { modo })
      setAviso(r)
      if (r.ok) window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    leitor.onerror = () =>
      setAviso({ ok: false, mensagem: 'Não foi possível ler o arquivo.' })
    leitor.readAsText(arquivo)
    e.target.value = ''
  }

  function apagarTudo() {
    if (
      !window.confirm(
        'Isso apaga TODOS os seus dados neste navegador: progresso, testes, exercícios, hipóteses, diagnóstico, KPIs e anotações. Esta ação não pode ser desfeita. Exporte um backup antes se quiser preservar. Continuar?'
      )
    )
      return
    clearAll()
    setAviso({ ok: true, mensagem: 'Todos os dados foram apagados deste navegador.' })
  }

  function apagarSecao(chave, rotulo) {
    if (!window.confirm(`Apagar a seção "${rotulo}"? Esta ação não pode ser desfeita.`))
      return
    clearKey(chave)
    setAviso({ ok: true, mensagem: `Seção "${rotulo}" apagada.` })
  }

  return (
    <div className="reading">
      <div className="page-head">
        <div className="page-eyebrow">Seus dados</div>
        <h1 className="page-title">Meus dados</h1>
        <p className="page-sub">
          Tudo o que você escreve aqui fica salvo apenas neste navegador — não há
          servidor nem conta. Exporte um backup para não perder nada ao limpar o
          cache ou trocar de computador.
        </p>
      </div>

      {aviso && (
        <div className={`callout callout-${aviso.ok ? 'ok' : 'danger'}`}>
          <div className="callout-title">{aviso.ok ? 'Pronto' : 'Não foi possível'}</div>
          <p style={{ marginBottom: 0 }}>{aviso.mensagem}</p>
        </div>
      )}

      <section className="card" style={{ marginBottom: 'var(--sp-5)' }}>
        <h3 className="card-title">Resumo</h3>
        <div className="grid grid-3" style={{ marginTop: 'var(--sp-4)' }}>
          <div>
            <div className="stat-valor" style={{ color: 'var(--brand)' }}>
              {pct}%
            </div>
            <div className="stat-rotulo">
              Trilha · {totalConcluidas}/{total} aulas
            </div>
          </div>
          <div>
            <div className="stat-valor">{storageSize()} KB</div>
            <div className="stat-rotulo">Espaço usado no navegador</div>
          </div>
          <div>
            <div className="stat-valor">
              {SECOES.filter((s) => s.conta(readKey(s.chave, null)) > 0).length}
            </div>
            <div className="stat-rotulo">Seções com dados</div>
          </div>
        </div>
      </section>

      <section className="card" style={{ marginBottom: 'var(--sp-5)' }}>
        <h3 className="card-title">O que está salvo</h3>
        <div className="table-wrap" style={{ border: 'none', marginTop: 'var(--sp-3)' }}>
          <table>
            <thead>
              <tr>
                <th>Seção</th>
                <th className="num">Conteúdo</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {SECOES.map((s) => {
                const valor = readKey(s.chave, null)
                const n = s.conta(valor)
                return (
                  <tr key={s.chave}>
                    <td>
                      <strong>{s.rotulo}</strong>
                      {valor?.atualizadoEm && (
                        <div className="xs muted">
                          Atualizado em {data(valor.atualizadoEm, { comHora: true })}
                        </div>
                      )}
                    </td>
                    <td className="num">
                      {n > 0 ? (
                        <span>
                          {n} <span className="muted">{s.unidade}</span>
                        </span>
                      ) : (
                        <span className="muted">vazio</span>
                      )}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      {n > 0 && (
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => apagarSecao(s.chave, s.rotulo)}
                          aria-label={`Apagar ${s.rotulo}`}
                        >
                          <IconLixeira style={{ width: 13, height: 13 }} />
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card" style={{ marginBottom: 'var(--sp-5)' }}>
        <h3 className="card-title">Exportar backup</h3>
        <p className="card-text" style={{ marginBottom: 'var(--sp-4)' }}>
          Gera um arquivo JSON com tudo o que você preencheu. Guarde-o ou envie para
          alguém do time importar.
        </p>
        <button className="btn btn-primary" onClick={downloadBackup}>
          <IconDownload style={{ width: 16, height: 16 }} />
          Baixar backup (JSON)
        </button>
      </section>

      <section className="card" style={{ marginBottom: 'var(--sp-5)' }}>
        <h3 className="card-title">Importar backup</h3>
        <div className="field">
          <label>Como importar</label>
          <div className="pill-nav" style={{ marginBottom: 0 }}>
            <button
              className="pill"
              aria-pressed={modo === 'substituir'}
              onClick={() => setModo('substituir')}
            >
              Substituir tudo
            </button>
            <button
              className="pill"
              aria-pressed={modo === 'mesclar'}
              onClick={() => setModo('mesclar')}
            >
              Mesclar com o que já existe
            </button>
          </div>
          <div className="field-hint">
            {modo === 'substituir'
              ? 'Os dados atuais deste navegador serão sobrescritos pelos do arquivo.'
              : 'Hipóteses e respostas do arquivo são somadas às atuais; itens com o mesmo identificador não são duplicados.'}
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="application/json,.json"
          onChange={aoEscolherArquivo}
          style={{ display: 'none' }}
        />
        <button className="btn" onClick={() => inputRef.current?.click()}>
          <IconUpload style={{ width: 16, height: 16 }} />
          Escolher arquivo de backup
        </button>
      </section>

      <section className="card">
        <h3 className="card-title" style={{ color: 'var(--danger)' }}>
          Zona de risco
        </h3>
        <p className="card-text" style={{ marginBottom: 'var(--sp-4)' }}>
          Apagar tudo remove permanentemente todos os dados deste navegador. Exporte
          um backup antes se houver algo que você queira preservar.
        </p>
        <button className="btn btn-danger" onClick={apagarTudo}>
          <IconLixeira style={{ width: 16, height: 16 }} />
          Apagar todos os meus dados
        </button>
      </section>

      <p className="small muted" style={{ marginTop: 'var(--sp-5)' }}>
        Mais detalhes sobre privacidade e método em{' '}
        <Link to="/sobre">Sobre e fontes</Link>.
      </p>
    </div>
  )
}
