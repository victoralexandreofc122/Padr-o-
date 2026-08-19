/* ==========================================================================
   Custos & Preco — Campos de formulario

   O app e feito de tabelas editaveis, entao todo campo precisa: salvar a cada
   tecla, aceitar virgula decimal e nao brigar com o usuario enquanto ele digita
   (o campo so reformata o valor quando perde o foco).
   ========================================================================== */

import { useEffect, useRef, useState } from 'react'
import { lerNumero, paraCampo } from '../lib/numero.js'
import { OPCOES_UNIDADE, unidadesDaFamiliaDe } from '../lib/unidades.js'

/** Campo numerico controlado. `aoMudar` recebe number ou null. */
export function CampoNum({
  valor,
  aoMudar,
  aoSair,
  prefixo,
  sufixo,
  largura,
  alinhar = 'right',
  ...props
}) {
  const [texto, setTexto] = useState(() => paraCampo(valor))
  const focado = useRef(false)

  // Enquanto o campo esta em foco, quem manda e o que foi digitado: reformatar
  // no meio da digitacao apagaria a virgula que o usuario acabou de escrever.
  useEffect(() => {
    if (!focado.current) setTexto(paraCampo(valor))
  }, [valor])

  const input = (
    <input
      type="text"
      inputMode="decimal"
      value={texto}
      style={{ textAlign: alinhar, width: largura || undefined }}
      onFocus={() => {
        focado.current = true
      }}
      onBlur={() => {
        focado.current = false
        setTexto(paraCampo(valor))
        aoSair?.()
      }}
      onChange={(e) => {
        setTexto(e.target.value)
        aoMudar(lerNumero(e.target.value))
      }}
      {...props}
    />
  )

  if (!prefixo && !sufixo) return input
  return (
    <span className="campo-afixo">
      {prefixo && <span className="campo-afixo-txt">{prefixo}</span>}
      {input}
      {sufixo && <span className="campo-afixo-txt">{sufixo}</span>}
    </span>
  )
}

export function CampoTexto({ valor, aoMudar, ...props }) {
  return (
    <input
      type="text"
      value={valor ?? ''}
      onChange={(e) => aoMudar(e.target.value)}
      {...props}
    />
  )
}

/**
 * Seletor de unidade. Quando `familiaDe` recebe uma unidade, o select mostra
 * apenas as unidades compativeis — assim ninguem cadastra farinha em litros
 * e usa em gramas por engano.
 */
export function SelectUnidade({ valor, aoMudar, familiaDe, ...props }) {
  const opcoes = familiaDe ? unidadesDaFamiliaDe(familiaDe) : OPCOES_UNIDADE
  const grupos = opcoes.reduce((acc, o) => {
    ;(acc[o.grupo] = acc[o.grupo] || []).push(o)
    return acc
  }, {})

  return (
    <select value={valor ?? ''} onChange={(e) => aoMudar(e.target.value)} {...props}>
      {Object.entries(grupos).map(([grupo, itens]) => (
        <optgroup key={grupo} label={grupo}>
          {itens.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.rotulo}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  )
}

/** Rotulo + campo, no formato usado nas telas de configuracao. */
export function Campo({ rotulo, dica, children, id }) {
  return (
    <div className="field">
      {rotulo && <label htmlFor={id}>{rotulo}</label>}
      {children}
      {dica && <div className="field-hint">{dica}</div>}
    </div>
  )
}

/** Bloco de resultado: rotulo pequeno em cima, numero grande embaixo. */
export function Indicador({ rotulo, valor, dica, tom }) {
  return (
    <div className={'stat-tile' + (tom ? ` tom-${tom}` : '')}>
      <div className="stat-rotulo">{rotulo}</div>
      <div className="stat-valor">{valor}</div>
      {dica && <div className="stat-dica">{dica}</div>}
    </div>
  )
}

/** Confirmacao em dois toques, para nao apagar cadastro sem querer. */
export function BotaoApagar({ aoConfirmar, rotulo = 'Apagar', titulo }) {
  const [armado, setArmado] = useState(false)

  useEffect(() => {
    if (!armado) return undefined
    const t = setTimeout(() => setArmado(false), 4000)
    return () => clearTimeout(t)
  }, [armado])

  return (
    <button
      type="button"
      className={'btn btn-sm ' + (armado ? 'btn-danger' : 'btn-ghost')}
      title={titulo || rotulo}
      onClick={() => {
        if (armado) {
          aoConfirmar()
          setArmado(false)
        } else {
          setArmado(true)
        }
      }}
    >
      {armado ? 'Confirmar' : rotulo}
    </button>
  )
}

/** Aviso vazio padrao das listas. */
export function Vazio({ titulo, children }) {
  return (
    <div className="empty">
      <strong>{titulo}</strong>
      {children && <p className="muted" style={{ marginBottom: 0 }}>{children}</p>}
    </div>
  )
}
