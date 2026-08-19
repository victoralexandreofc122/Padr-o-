import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDados } from '../lib/dados.jsx'
import { num } from '../lib/formato.js'
import { IconUpload } from '../components/Icons.jsx'

const CHAVE_ANTIGA = 'custos:dados'

/**
 * A ponte com a versao anterior.
 *
 * Antes de existir login, o app guardava tudo em uma chave do navegador. Quem
 * ja tinha meses de cadastro nao pode ser obrigado a redigitar: esta tela le
 * aquele formato — do proprio navegador ou do arquivo de backup exportado — e
 * sobe tudo para a conta.
 */
export default function Importar() {
  const { criarNegocioDoModelo } = useDados()
  const navigate = useNavigate()
  const arquivo = useRef(null)

  const [doNavegador, setDoNavegador] = useState(null)
  const [aviso, setAviso] = useState(null)
  const [importando, setImportando] = useState(false)

  useEffect(() => {
    try {
      const bruto = window.localStorage.getItem(CHAVE_ANTIGA)
      if (!bruto) return
      const dados = JSON.parse(bruto)
      if (Array.isArray(dados?.negocios) && dados.negocios.length) setDoNavegador(dados)
    } catch {
      // Chave ilegível é o mesmo que chave ausente: segue para o arquivo.
    }
  }, [])

  async function importar(negocios, origem) {
    setImportando(true)
    setAviso(null)
    const criados = []
    try {
      for (const antigo of negocios) {
        // Cada negócio antigo entra como um modelo: `criarNegocioDoModelo` já
        // troca os ids legíveis por uuid e remenda as referências das fichas.
        await criarNegocioDoModelo(antigo, antigo.nome)
        criados.push(antigo.nome)
      }
      setAviso({
        ok: true,
        mensagem: `${criados.length} negócio(s) importado(s) de ${origem}: ${criados.join(', ')}.`,
      })
      setTimeout(() => navigate('/'), 1200)
    } catch (e) {
      setAviso({
        ok: false,
        mensagem: `Parou em "${negocios[criados.length]?.nome ?? '—'}": ${e.message}`,
      })
    } finally {
      setImportando(false)
    }
  }

  function aoEscolherArquivo(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const leitor = new FileReader()
    leitor.onload = () => {
      try {
        const parsed = JSON.parse(String(leitor.result))
        const negocios = parsed?.dados?.negocios || parsed?.negocios
        if (!Array.isArray(negocios) || !negocios.length) {
          setAviso({ ok: false, mensagem: 'O arquivo não tem nenhum negócio dentro.' })
          return
        }
        importar(negocios, 'arquivo')
      } catch {
        setAviso({ ok: false, mensagem: 'Arquivo inválido: não é um JSON válido.' })
      }
    }
    leitor.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="reading">
      <div className="page-head">
        <div className="page-eyebrow">Migração</div>
        <h1 className="page-title">Trazer dados da versão anterior</h1>
        <p className="page-sub">
          Se você já usava a calculadora quando ela guardava tudo no navegador, dá para
          subir aquele conteúdo para a sua conta — insumos, equipe, custos fixos e
          fichas técnicas, com as referências entre eles intactas.
        </p>
      </div>

      {doNavegador && (
        <div className="card" style={{ marginBottom: 'var(--sp-5)' }}>
          <h2 className="card-title">Encontrei dados neste navegador</h2>
          <p className="muted small">
            {num(doNavegador.negocios.length)} negócio(s):{' '}
            {doNavegador.negocios.map((ng) => ng.nome).join(', ')}.
          </p>
          <button
            className="btn btn-primary"
            disabled={importando}
            onClick={() => importar(doNavegador.negocios, 'este navegador')}
          >
            {importando ? 'Importando…' : 'Importar para a minha conta'}
          </button>
          <p className="field-hint">
            Nada é apagado do navegador: o conteúdo antigo continua onde está, e o que
            sobe para a conta é uma cópia.
          </p>
        </div>
      )}

      <div className="card">
        <h2 className="card-title">Importar de um arquivo</h2>
        <p className="muted small">
          Serve o JSON gerado em “Meus dados › Baixar backup”, tanto da versão antiga
          quanto desta.
        </p>
        <input
          ref={arquivo}
          type="file"
          accept="application/json,.json"
          onChange={aoEscolherArquivo}
          style={{ display: 'none' }}
        />
        <button
          className="btn btn-ghost"
          disabled={importando}
          onClick={() => arquivo.current?.click()}
        >
          <IconUpload width="16" height="16" /> Escolher arquivo
        </button>
      </div>

      {aviso && (
        <div
          className={'callout ' + (aviso.ok ? 'callout-ok' : 'callout-danger')}
          style={{ marginTop: 'var(--sp-5)' }}
        >
          <div className="callout-title">{aviso.ok ? 'Pronto' : 'Não deu'}</div>
          <p style={{ marginBottom: 0 }}>{aviso.mensagem}</p>
        </div>
      )}

      <div className="callout callout-warn" style={{ marginTop: 'var(--sp-5)' }}>
        <div className="callout-title">Importar duas vezes duplica</div>
        <p style={{ marginBottom: 0 }}>
          Cada importação cria negócios novos, sem tentar adivinhar se já existe algo
          parecido. Se importar sem querer, apague o duplicado em{' '}
          <strong>Negócios</strong>.
        </p>
      </div>
    </div>
  )
}
