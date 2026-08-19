/* ==========================================================================
   Cliente do Supabase

   Um so para o app inteiro. A chave "anon" e publica por desenho: ela vai
   embutida no site e qualquer visitante consegue ler. Quem impede uma conta de
   ver os dados da outra sao as politicas de RLS em supabase/migrations.
   ========================================================================== */

import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const chave = import.meta.env.VITE_SUPABASE_ANON_KEY

/** Falta configurar? A tela de erro explica o que fazer, em vez de dar branco. */
export const configurado = Boolean(url && chave)

export const supabase = configurado
  ? createClient(url, chave, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null

/** Endereço para onde os e-mails de convite e de senha devem voltar. */
export function urlDeRetorno(caminho = '/definir-senha') {
  return `${window.location.origin}${caminho}`
}

/**
 * Traduz o erro do Supabase para algo que se possa ler na tela.
 * As mensagens vêm em inglês e algumas são enigmáticas justamente nos casos
 * mais comuns — senha errada e e-mail não confirmado.
 */
export function mensagemDeErro(erro) {
  if (!erro) return null
  const texto = String(erro.message || erro)

  if (/Invalid login credentials/i.test(texto)) {
    return 'E-mail ou senha incorretos.'
  }
  if (/Email not confirmed/i.test(texto)) {
    return 'Confirme o e-mail antes de entrar. Procure a mensagem na sua caixa de entrada.'
  }
  if (/Signups not allowed|signup is disabled/i.test(texto)) {
    return 'O cadastro é por convite. Peça a quem administra o negócio para convidar o seu e-mail.'
  }
  if (/User already registered/i.test(texto)) {
    return 'Esse e-mail já tem conta. Use "entrar" ou recupere a senha.'
  }
  if (/Password should be at least/i.test(texto)) {
    return 'A senha precisa ter pelo menos 8 caracteres.'
  }
  if (/rate limit|too many requests/i.test(texto)) {
    return 'Tentativas demais em pouco tempo. Espere um minuto e tente de novo.'
  }
  if (/Failed to fetch|NetworkError/i.test(texto)) {
    return 'Sem conexão com o servidor. Verifique a internet e tente de novo.'
  }
  return texto
}
