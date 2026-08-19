import { Link } from 'react-router-dom'

export default function NaoEncontrado() {
  return (
    <div className="empty">
      <strong>Página não encontrada</strong>
      <p className="muted">O endereço não existe ou o conteúdo foi apagado.</p>
      <Link className="btn btn-primary btn-sm" to="/">
        Ir para o painel
      </Link>
    </div>
  )
}
