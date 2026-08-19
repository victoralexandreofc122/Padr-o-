/* ==========================================================================
   Custos & Preco — "Baixar PDF" via impressao do navegador
   ========================================================================== */

/**
 * Imprime o documento aplicando o modo de impressao focada.
 * O CSS em print.css esconde tudo com [data-printable="false"] quando
 * o body tem a classe .printing.
 */
export function imprimir({ titulo } = {}) {
  const tituloOriginal = document.title
  if (titulo) {
    // O nome do arquivo sugerido no "Salvar como PDF" vem do document.title.
    document.title = titulo
  }
  document.body.classList.add('printing')

  const limpar = () => {
    document.body.classList.remove('printing')
    document.title = tituloOriginal
    window.removeEventListener('afterprint', limpar)
  }
  window.addEventListener('afterprint', limpar)

  // Fallback: alguns navegadores nao disparam afterprint de forma confiavel.
  setTimeout(limpar, 3000)

  window.print()
}

/** Baixa qualquer texto como arquivo. */
export function baixarArquivo(conteudo, nomeArquivo, mime = 'text/plain') {
  const blob = new Blob([conteudo], { type: `${mime};charset=utf-8` })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nomeArquivo
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
