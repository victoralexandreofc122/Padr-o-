import { Link } from 'react-router-dom'

export default function NaoEncontrado() {
  return (
    <div className="empty" style={{ marginTop: 'var(--sp-7)' }}>
      <h3>Conteúdo não encontrado</h3>
      <p>
        O endereço acessado não existe ou o conteúdo foi movido. Use a busca
        (<kbd>Ctrl</kbd> + <kbd>K</kbd>) ou volte para o início.
      </p>
      <div
        className="row"
        style={{ justifyContent: 'center', marginTop: 'var(--sp-4)' }}
      >
        <Link className="btn btn-primary" to="/">
          Ir para o início
        </Link>
        <Link className="btn" to="/trilha">
          Ver a trilha
        </Link>
      </div>
    </div>
  )
}
