import { imprimir } from '../lib/print.js'
import { IconImprimir } from './Icons.jsx'

/**
 * Cabeçalho que só aparece no PDF impresso — dá identidade ao documento
 * e evita a folha solta sem contexto.
 */
export function PrintHead({ titulo, subtitulo }) {
  return (
    <div className="print-head print-only">
      <div className="print-head-brand">Growth OS</div>
      <div className="print-head-title">{titulo}</div>
      {subtitulo && <div className="print-head-meta">{subtitulo}</div>}
      <div className="print-head-meta">
        Gerado em {new Date().toLocaleDateString('pt-BR')}
      </div>
    </div>
  )
}

export function PrintFoot({ texto }) {
  return (
    <div className="print-foot print-only">
      {texto || 'Growth OS — manual educativo e sistema de execução de Growth Marketing.'}
    </div>
  )
}

export function PrintButton({ titulo, rotulo = 'Baixar PDF', className = 'btn btn-ghost btn-sm' }) {
  return (
    <button
      className={`${className} no-print`}
      onClick={() => imprimir({ titulo })}
      title="Abre a impressão do navegador — escolha 'Salvar como PDF'"
    >
      <IconImprimir style={{ width: 15, height: 15 }} />
      {rotulo}
    </button>
  )
}

/**
 * Marca a região imprimível. Tudo que estiver fora de um <Printable>
 * some quando o modo de impressão focada é ativado.
 */
export function Printable({ children, className }) {
  return (
    <div data-printable="true" className={className}>
      {children}
    </div>
  )
}

export function NaoImprimir({ children, className }) {
  return (
    <div data-printable="false" className={className}>
      {children}
    </div>
  )
}
