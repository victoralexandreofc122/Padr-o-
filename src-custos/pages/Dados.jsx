import { useRef, useState } from 'react'
import { useDados } from '../lib/dados.js'
import { clearAll, downloadBackup, importBackup, storageSize } from '../lib/storage.js'
import { custoBaseInsumo, resumoProduto } from '../lib/custos.js'
import { baseDe, rotuloUnidade } from '../lib/unidades.js'
import { baixarCSV } from '../../src/lib/csv.js'
import { moeda, num } from '../../src/lib/format.js'
import { BotaoApagar } from '../components/Campos.jsx'
import { IconDownload, IconUpload } from '../../src/components/Icons.jsx'

export default function Dados() {
  const { negocio, negocios } = useDados()
  const arquivo = useRef(null)
  const [aviso, setAviso] = useState(null)
  const [modo, setModo] = useState('mesclar')

  function aoEscolherArquivo(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const leitor = new FileReader()
    leitor.onload = () => {
      const resultado = importBackup(String(leitor.result), { modo })
      setAviso(resultado)
      if (resultado.ok) setTimeout(() => window.location.reload(), 600)
    }
    leitor.readAsText(file)
    e.target.value = ''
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

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Segurança</div>
        <h1 className="page-title">Meus dados</h1>
        <p className="page-sub">
          Tudo o que você cadastra fica salvo <strong>só neste navegador</strong>. Não
          há conta, servidor nem nuvem — o que significa privacidade total e também
          que limpar os dados do navegador apaga tudo. Faça backup de vez em quando.
        </p>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title">Backup completo</h2>
          <p className="muted small">
            Um arquivo JSON com todos os {num(negocios.length)} negócios, cadastros,
            fichas e histórico. É ele que restaura tudo em outro computador.
          </p>
          <button className="btn btn-primary" onClick={downloadBackup}>
            <IconDownload width="16" height="16" /> Baixar backup
          </button>

          <div className="divider" />

          <h3 className="card-title">Restaurar</h3>
          <div className="pill-nav">
            <button className="pill" aria-pressed={modo === 'mesclar'} onClick={() => setModo('mesclar')}>
              Somar aos meus dados
            </button>
            <button className="pill" aria-pressed={modo === 'substituir'} onClick={() => setModo('substituir')}>
              Substituir tudo
            </button>
          </div>
          <p className="muted small">
            {modo === 'mesclar'
              ? 'Negócios que ainda não existem aqui são adicionados; os atuais ficam intactos.'
              : 'Apaga o que está neste navegador e coloca o conteúdo do arquivo no lugar.'}
          </p>
          <input
            ref={arquivo}
            type="file"
            accept="application/json,.json"
            onChange={aoEscolherArquivo}
            style={{ display: 'none' }}
          />
          <button className="btn btn-ghost" onClick={() => arquivo.current?.click()}>
            <IconUpload width="16" height="16" /> Escolher arquivo
          </button>

          {aviso && (
            <div
              className={'callout ' + (aviso.ok ? 'callout-ok' : 'callout-danger')}
              style={{ marginTop: 'var(--sp-4)', marginBottom: 0 }}
            >
              <div className="callout-title">{aviso.ok ? 'Pronto' : 'Não deu'}</div>
              <p style={{ marginBottom: 0 }}>{aviso.mensagem}</p>
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="card-title">Exportar para planilha</h2>
          <p className="muted small">
            Arquivos CSV com ponto e vírgula e acentuação correta: abrem direto no
            Excel e no Google Planilhas, sem assistente de importação.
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
            <p className="muted small">Crie um negócio para exportar.</p>
          )}

          <div className="divider" />

          <h3 className="card-title">Espaço usado</h3>
          <p className="muted small">
            {storageSize()} KB de dados guardados neste navegador.
          </p>

          <div className="divider" />

          <h3 className="card-title">Apagar tudo</h3>
          <p className="muted small">
            Remove todos os negócios e o histórico deste navegador. Não tem como
            desfazer — baixe o backup antes.
          </p>
          <BotaoApagar
            rotulo="Apagar todos os dados"
            aoConfirmar={() => {
              clearAll()
              window.location.reload()
            }}
          />
        </div>
      </div>
    </div>
  )
}
