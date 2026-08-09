import { useMemo, useState } from 'react'
import { useDados, novoInsumo, registrarPreco } from '../lib/dados.js'
import { custoBaseInsumo } from '../lib/custos.js'
import { baseDe, rotuloUnidade } from '../lib/unidades.js'
import { moedaFina } from '../lib/numero.js'
import { moeda, normalizar } from '../../src/lib/format.js'
import { baixarCSV } from '../../src/lib/csv.js'
import { BotaoApagar, CampoNum, CampoTexto, SelectUnidade, Vazio } from '../components/Campos.jsx'
import { IconDownload, IconMais } from '../../src/components/Icons.jsx'

const CATEGORIAS = [
  { id: 'materia-prima', rotulo: 'Matéria-prima' },
  { id: 'embalagem', rotulo: 'Embalagem' },
  { id: 'outro', rotulo: 'Outro' },
]

export default function Insumos() {
  const { negocio, adicionarItem, atualizarItem, removerItem } = useDados()
  const [filtro, setFiltro] = useState('todos')
  const [busca, setBusca] = useState('')

  const lista = useMemo(() => {
    const termo = normalizar(busca)
    return (negocio?.insumos || []).filter((i) => {
      if (filtro !== 'todos' && i.categoria !== filtro) return false
      if (!termo) return true
      return normalizar(`${i.nome} ${i.fornecedor || ''}`).includes(termo)
    })
  }, [negocio, filtro, busca])

  function editar(insumo, patch) {
    atualizarItem('insumos', insumo.id, (atual) => ({
      ...atual,
      ...patch,
      compra: { ...atual.compra, ...(patch.compra || {}) },
    }))
  }

  /**
   * Chamado quando o campo de compra perde o foco: se o custo por unidade
   * mudou, entra uma linha no histórico. Digitar "4", "48" e "48,90" gera um
   * único registro, e não três.
   */
  function fixarHistorico(insumoId) {
    atualizarItem('insumos', insumoId, (atual) => ({
      ...atual,
      historicoPreco: registrarPreco(atual, custoBaseInsumo(atual)),
    }))
  }

  function exportar() {
    baixarCSV(
      `insumos-${negocio.nome}`,
      [
        { titulo: 'Insumo', chave: 'nome' },
        { titulo: 'Categoria', chave: 'categoria' },
        { titulo: 'Fornecedor', chave: 'fornecedor' },
        { titulo: 'Quantidade comprada', chave: 'quantidade' },
        { titulo: 'Unidade', chave: 'unidade' },
        { titulo: 'Preço da compra', chave: 'preco' },
        { titulo: 'Perda (%)', chave: 'perda' },
        { titulo: 'Custo por unidade base', chave: 'custoBase' },
        { titulo: 'Unidade base', chave: 'base' },
      ],
      (negocio.insumos || []).map((i) => ({
        nome: i.nome,
        categoria: CATEGORIAS.find((c) => c.id === i.categoria)?.rotulo || i.categoria,
        fornecedor: i.fornecedor || '',
        quantidade: i.compra?.quantidade ?? '',
        unidade: rotuloUnidade(i.compra?.unidade),
        preco: i.compra?.preco ?? '',
        perda: i.perdaPct ?? 0,
        custoBase: custoBaseInsumo(i) ?? '',
        base: rotuloUnidade(baseDe(i.compra?.unidade)),
      }))
    )
  }

  if (!negocio) return null

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Cadastro</div>
        <h1 className="page-title">Insumos e embalagens</h1>
        <p className="page-sub">
          Cadastre como você compra — 25 kg de farinha por R$ 105 — e o app calcula
          quanto custa cada grama. Toda ficha técnica que usa esse insumo passa a
          valer o preço novo no mesmo instante.
        </p>
      </div>

      <div className="row-between" style={{ marginBottom: 'var(--sp-4)' }}>
        <div className="row">
          <div className="pill-nav" style={{ margin: 0 }}>
            <button className="pill" aria-pressed={filtro === 'todos'} onClick={() => setFiltro('todos')}>
              Todos
            </button>
            {CATEGORIAS.map((c) => (
              <button
                key={c.id}
                className="pill"
                aria-pressed={filtro === c.id}
                onClick={() => setFiltro(c.id)}
              >
                {c.rotulo}
              </button>
            ))}
          </div>
          <input
            type="search"
            placeholder="Buscar insumo…"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            style={{ maxWidth: '14rem', margin: 0 }}
          />
        </div>

        <div className="row">
          {(negocio.insumos || []).length > 0 && (
            <button className="btn btn-ghost btn-sm" onClick={exportar}>
              <IconDownload width="15" height="15" /> CSV
            </button>
          )}
          <button
            className="btn btn-primary btn-sm"
            onClick={() =>
              adicionarItem(
                'insumos',
                novoInsumo({ categoria: filtro === 'todos' ? 'materia-prima' : filtro })
              )
            }
          >
            <IconMais width="15" height="15" /> Novo insumo
          </button>
        </div>
      </div>

      {lista.length === 0 ? (
        <Vazio titulo="Nenhum insumo por aqui">
          Comece cadastrando o que você compra com mais frequência — é o que mais
          mexe no custo quando o preço sobe.
        </Vazio>
      ) : (
        <div className="table-wrap">
          <table className="tabela-edit">
            <thead>
              <tr>
                <th>Insumo</th>
                <th>Categoria</th>
                <th>Fornecedor</th>
                <th className="num">Comprei</th>
                <th>Unid.</th>
                <th className="num">Paguei</th>
                <th className="num">Perda</th>
                <th className="num">Custo unitário</th>
                <th className="col-acao" />
              </tr>
            </thead>
            <tbody>
              {lista.map((insumo) => {
                const base = custoBaseInsumo(insumo)
                const unidadeBase = baseDe(insumo.compra?.unidade)
                return (
                  <tr key={insumo.id}>
                    <td style={{ minWidth: '11rem' }}>
                      <CampoTexto
                        valor={insumo.nome}
                        aoMudar={(v) => editar(insumo, { nome: v })}
                        placeholder="Ex.: Farinha de trigo"
                        style={{ width: '100%' }}
                      />
                    </td>
                    <td className="col-mini">
                      <select
                        value={insumo.categoria}
                        onChange={(e) => editar(insumo, { categoria: e.target.value })}
                        style={{ width: '8.5rem' }}
                      >
                        {CATEGORIAS.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.rotulo}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <CampoTexto
                        valor={insumo.fornecedor}
                        aoMudar={(v) => editar(insumo, { fornecedor: v })}
                        placeholder="—"
                        style={{ width: '8rem' }}
                      />
                    </td>
                    <td className="col-num">
                      <CampoNum
                        valor={insumo.compra?.quantidade}
                        aoMudar={(v) => editar(insumo, { compra: { quantidade: v } })}
                        aoSair={() => fixarHistorico(insumo.id)}
                        placeholder="0"
                        largura="5rem"
                      />
                    </td>
                    <td className="col-mini">
                      <SelectUnidade
                        valor={insumo.compra?.unidade}
                        aoMudar={(v) => {
                          editar(insumo, { compra: { unidade: v } })
                          fixarHistorico(insumo.id)
                        }}
                        style={{ width: '6.5rem' }}
                      />
                    </td>
                    <td className="col-num">
                      <CampoNum
                        valor={insumo.compra?.preco}
                        aoMudar={(v) => editar(insumo, { compra: { preco: v } })}
                        aoSair={() => fixarHistorico(insumo.id)}
                        prefixo="R$"
                        placeholder="0,00"
                        largura="6rem"
                      />
                    </td>
                    <td className="col-num">
                      <CampoNum
                        valor={insumo.perdaPct}
                        aoMudar={(v) => editar(insumo, { perdaPct: v })}
                        aoSair={() => fixarHistorico(insumo.id)}
                        sufixo="%"
                        placeholder="0"
                        largura="3.5rem"
                      />
                    </td>
                    <td className="num forte">
                      {base === null ? (
                        <span className="muted">—</span>
                      ) : (
                        <>
                          {moedaFina(base)}
                          <span className="muted small"> /{rotuloUnidade(unidadeBase)}</span>
                        </>
                      )}
                    </td>
                    <td className="col-acao">
                      <BotaoApagar
                        rotulo="Apagar"
                        aoConfirmar={() => removerItem('insumos', insumo.id)}
                        titulo={`Apagar ${insumo.nome || 'insumo'}`}
                      />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="callout callout-brand" style={{ marginTop: 'var(--sp-5)' }}>
        <div className="callout-title">Sobre a perda</div>
        <p style={{ marginBottom: 0 }}>
          A perda é o que se compra e não vira produto: casca, aparo, quebra, sobra
          no fundo da embalagem. Ela encarece o que sobrou —{' '}
          <strong>20% de perda em um quilo de R$ 10 faz cada quilo aproveitado
          custar {moeda(12.5)}</strong>, não R$ 12.
        </p>
      </div>
    </div>
  )
}
