import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MATERIAIS, TIPOS_MATERIAL } from '../content/materiais.js'
import { baixarCSVMatriz } from '../lib/csv.js'
import {
  IconBanco,
  IconCheckCirculo,
  IconDownload,
  IconGrafico,
  IconLivro,
  IconRelogio,
} from '../components/Icons.jsx'

const ICONES = {
  playbook: IconLivro,
  checklist: IconCheckCirculo,
  template: IconBanco,
  planilha: IconGrafico,
}

export default function Biblioteca() {
  const [tipo, setTipo] = useState('todos')

  const filtrados =
    tipo === 'todos' ? MATERIAIS : MATERIAIS.filter((m) => m.tipo === tipo)

  return (
    <div>
      <div className="page-head">
        <div className="page-eyebrow">Materiais</div>
        <h1 className="page-title">Biblioteca</h1>
        <p className="page-sub">
          Playbooks, checklists e templates para ler no site ou baixar em PDF, e
          planilhas em CSV que abrem direto no Excel e no Google Sheets.
        </p>
      </div>

      <div className="pill-nav">
        <button
          className="pill"
          aria-pressed={tipo === 'todos'}
          onClick={() => setTipo('todos')}
        >
          Todos ({MATERIAIS.length})
        </button>
        {TIPOS_MATERIAL.map((t) => (
          <button
            key={t.id}
            className="pill"
            aria-pressed={tipo === t.id}
            onClick={() => setTipo(t.id)}
          >
            {t.rotulo} ({MATERIAIS.filter((m) => m.tipo === t.id).length})
          </button>
        ))}
      </div>

      <div className="callout callout-info">
        <div className="callout-title">Como baixar em PDF</div>
        <p style={{ marginBottom: 0 }}>
          Abra o material e clique em "Baixar PDF": o navegador abre a impressão e
          você escolhe <strong>Salvar como PDF</strong> no destino. O documento sai
          com layout próprio de página A4, sem menu nem botões.
        </p>
      </div>

      <div className="grid grid-2">
        {filtrados.map((m) => {
          const Icone = ICONES[m.tipo] || IconLivro
          return (
            <div className="material-card" key={m.id}>
              <div className={`material-icone ${m.tipo}`}>
                <Icone />
              </div>
              <div>
                <div className="row-between" style={{ marginBottom: 'var(--sp-2)' }}>
                  <span className="tag">{m.tipoRotulo}</span>
                  <span className="tag nowrap">
                    <IconRelogio style={{ width: 12, height: 12 }} />
                    {m.tempo} min
                  </span>
                </div>
                <div className="card-title" style={{ marginBottom: 4 }}>
                  {m.titulo}
                </div>
                <p className="card-text" style={{ marginBottom: 'var(--sp-3)' }}>
                  {m.resumo}
                </p>
                <div className="row">
                  <Link to={`/material/${m.id}`} className="btn btn-sm">
                    Abrir
                  </Link>
                  {m.csv && (
                    <button
                      className="btn btn-sm btn-ghost"
                      onClick={() => baixarCSVMatriz(m.csv.nome, m.csv.matriz)}
                    >
                      <IconDownload style={{ width: 14, height: 14 }} />
                      Baixar CSV
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
