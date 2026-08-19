import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDados } from '../lib/dados.jsx'
import { useSessao } from '../lib/auth.jsx'
import * as api from '../lib/api.js'
import { custoBaseInsumo, resumoProduto } from '../lib/custos.js'
import { rotuloUnidade } from '../lib/unidades.js'
import { baixarCSV } from '../lib/csv.js'
import { baixarArquivo } from '../lib/imprimir.js'
import { moeda, num } from '../lib/formato.js'
import { IconDownload } from '../components/Icons.jsx'

export default function Dados() {
  const { negocio, negocios } = useDados()
  const { usuario, definirSenha } = useSessao()

  const [baixando, setBaixando] = useState(false)
  const [aviso, setAviso] = useState(null)
  const [senha, setSenha] = useState('')
  const [repetir, setRepetir] = useState('')
  const [trocandoSenha, setTrocandoSenha] = useState(false)

  /**
   * Backup de tudo o que a conta enxerga.
   *
   * O formato é o mesmo que a tela de Importar lê, e o mesmo que a versão sem
   * login gerava — assim um arquivo antigo continua servindo, e este também
   * volta para dentro do app se um dia precisar.
   */
  async function baixarTudo() {
    setBaixando(true)
    setAviso(null)
    try {
      const completos = []
      for (const meta of negocios) {
        const conteudo = await api.carregarNegocio(meta.id)
        completos.push({ ...meta, ...conteudo })
      }
      baixarArquivo(
        JSON.stringify(
          {
            app: 'custos-preco',
            versaoSchema: 2,
            exportadoEm: new Date().toISOString(),
            dados: { negocios: completos },
          },
          null,
          2
        ),
        `custos-preco-backup-${new Date().toISOString().slice(0, 10)}.json`
      )
    } catch (e) {
      setAviso({ ok: false, mensagem: e.message })
    } finally {
      setBaixando(false)
    }
  }

  function exportarCadastros() {
    if (!negocio) return
    baixarCSV(
      `cadastros-${negocio.nome}`,
      [
        { titulo: 'Tipo', chave: 'tipo' },
        { titulo: 'Nome', chave: 'nome' },
        { titulo: 'Detalhe', chave: 'detalhe' },
        { titulo: 'Valor', chave: 'valor' },
      ],
      [
        ...(negocio.insumos || []).map((i) => ({
          tipo: 'Insumo',
          nome: i.nome,
          detalhe: `${num(i.compra?.quantidade || 0)} ${rotuloUnidade(i.compra?.unidade)} por ${moeda(i.compra?.preco)}`,
          valor: custoBaseInsumo(i) ?? '',
        })),
        ...(negocio.pessoas || []).map((p) => ({
          tipo: 'Mão de obra',
          nome: p.nome,
          detalhe: p.funcao || '',
          valor: p.modo === 'mensal' ? p.salarioMensal ?? '' : p.valorHora ?? '',
        })),
        ...(negocio.maquinas || []).map((m) => ({
          tipo: 'Máquina',
          nome: m.nome,
          detalhe: `${num(m.potenciaKw || 0)} kW`,
          valor: m.manutencaoHora ?? '',
        })),
        ...(negocio.custosFixos || []).map((c) => ({
          tipo: 'Custo fixo',
          nome: c.nome,
          detalhe: c.categoria || '',
          valor: c.valorMensal ?? '',
        })),
      ]
    )
  }

  function exportarFichas() {
    if (!negocio) return
    const linhas = []
    ;(negocio.produtos || []).forEach((p) => {
      const r = resumoProduto(p, negocio)
      r.calculo.linhas.forEach((l) => {
        linhas.push({
          produto: p.nome,
          tipo: l.tipo,
          item: l.nome,
          detalhe: l.detalhe,
          custo: l.custoLote ?? '',
        })
      })
      linhas.push({
        produto: p.nome,
        tipo: 'TOTAL',
        item: 'Custo total do lote',
        detalhe: `${num(r.calculo.totais.rendimento || 0)} ${rotuloUnidade(r.calculo.totais.unidadeRendimento)}`,
        custo: r.calculo.totais.custoTotal,
      })
    })
    baixarCSV(
      `fichas-tecnicas-${negocio.nome}`,
      [
        { titulo: 'Produto', chave: 'produto' },
        { titulo: 'Tipo', chave: 'tipo' },
        { titulo: 'Item', chave: 'item' },
        { titulo: 'Detalhe', chave: 'detalhe' },
        { titulo: 'Custo no lote', chave: 'custo' },
      ],
      linhas
    )
  }

  async function trocarSenha(e) {
    e.preventDefault()
    setAviso(null)
    if (senha.length < 8) {
      setAviso({ ok: false, mensagem: 'A senha precisa ter pelo menos 8 caracteres.' })
      return
    }
    if (senha !== repetir) {
      setAviso({ ok: false, mensagem: 'As duas senhas não são iguais.' })
      return
    }
    setTrocandoSenha(true)
    const r = await definirSenha(senha)
    setTrocandoSenha(false)
    setAviso(r.ok ? { ok: true, mensagem: 'Senha alterada.' } : { ok: false, mensagem: r.mensagem })
    if (r.ok) {
      setSenha('')
      setRepetir('')
    }
  }

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Sua conta</div>
        <h1 className="page-title">Meus dados</h1>
        <p className="page-sub">
          Você está em <strong>{usuario?.email}</strong>. O que você cadastra fica na
          conta, no servidor — trocar de aparelho não perde nada, e limpar o cache do
          navegador também não. Ainda assim, vale guardar um backup de vez em quando.
        </p>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title">Backup completo</h2>
          <p className="muted small">
            Um arquivo JSON com os {num(negocios.length)} negócios que você enxerga,
            incluindo cadastros, fichas técnicas e histórico.
          </p>
          <button className="btn btn-primary" onClick={baixarTudo} disabled={baixando}>
            <IconDownload width="16" height="16" />{' '}
            {baixando ? 'Reunindo os dados…' : 'Baixar backup'}
          </button>

          <div className="divider" />

          <h3 className="card-title">Trazer dados de fora</h3>
          <p className="muted small">
            Um arquivo de backup, ou o conteúdo que ficou guardado no navegador na
            versão sem login.
          </p>
          <Link className="btn btn-ghost" to="/importar">
            Abrir a tela de importação
          </Link>
        </div>

        <div className="card">
          <h2 className="card-title">Exportar para planilha</h2>
          <p className="muted small">
            CSV com ponto e vírgula e acentuação correta: abre direto no Excel e no
            Google Planilhas, sem assistente de importação.
          </p>
          {negocio ? (
            <div className="stack-sm">
              <button className="btn btn-ghost btn-block" onClick={exportarCadastros}>
                Cadastros de {negocio.nome}
              </button>
              <button className="btn btn-ghost btn-block" onClick={exportarFichas}>
                Fichas técnicas item a item
              </button>
            </div>
          ) : (
            <p className="muted small">Abra um negócio para exportar.</p>
          )}

          <div className="divider" />

          <h3 className="card-title">Trocar a senha</h3>
          <form onSubmit={trocarSenha} className="stack-sm">
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="senha-nova">Nova senha</label>
              <input
                id="senha-nova"
                type="password"
                autoComplete="new-password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="mínimo de 8 caracteres"
              />
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="senha-repetir">Repita</label>
              <input
                id="senha-repetir"
                type="password"
                autoComplete="new-password"
                value={repetir}
                onChange={(e) => setRepetir(e.target.value)}
              />
            </div>
            <button className="btn btn-ghost" disabled={trocandoSenha || !senha}>
              {trocandoSenha ? 'Salvando…' : 'Alterar senha'}
            </button>
          </form>
        </div>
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
        <div className="callout-title">Apagar um negócio</div>
        <p style={{ marginBottom: 0 }}>
          Apagar é por negócio, e só o dono pode — em{' '}
          <Link to="/negocios">Negócios</Link>. Some tudo o que está dentro: insumos,
          fichas, histórico e o acesso de quem foi convidado. Não tem como desfazer.
        </p>
      </div>
    </div>
  )
}
