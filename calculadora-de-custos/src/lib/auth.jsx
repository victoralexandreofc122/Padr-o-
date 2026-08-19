/* ==========================================================================
   Sessao

   Um contexto so, montado uma vez na raiz. Enquanto ele nao sabe se ha sessao,
   o app mostra "carregando" — sem isso, a tela de login pisca por um instante
   para quem ja esta logado, toda vez que a pagina e recarregada.
   ========================================================================== */

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { mensagemDeErro, supabase, urlDeRetorno } from './supabase.js'

const Contexto = createContext(null)

export function ProvedorDeSessao({ children }) {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    if (!supabase) {
      setCarregando(false)
      return undefined
    }

    let vivo = true

    supabase.auth.getSession().then(({ data }) => {
      if (!vivo) return
      setSessao(data.session ?? null)
      setCarregando(false)
    })

    const { data: inscricao } = supabase.auth.onAuthStateChange((_evento, nova) => {
      setSessao(nova ?? null)
      setCarregando(false)
    })

    return () => {
      vivo = false
      inscricao.subscription.unsubscribe()
    }
  }, [])

  // Convite feito depois que a pessoa já tinha conta não passa pelo gatilho de
  // novo usuário; esta chamada, a cada login, é o que faz o acesso aparecer.
  useEffect(() => {
    if (!supabase || !sessao?.user) return
    supabase.rpc('reivindicar_convites').then(({ error }) => {
      if (error) console.warn('Não foi possível verificar convites:', error.message)
    })
  }, [sessao?.user?.id])

  const entrar = useCallback(async (email, senha) => {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password: senha,
    })
    return { ok: !error, mensagem: mensagemDeErro(error) }
  }, [])

  const sair = useCallback(async () => {
    await supabase.auth.signOut()
  }, [])

  const pedirRecuperacao = useCallback(async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim().toLowerCase(),
      { redirectTo: urlDeRetorno('/definir-senha') }
    )
    return { ok: !error, mensagem: mensagemDeErro(error) }
  }, [])

  const definirSenha = useCallback(async (senha, nome) => {
    const dados = { password: senha }
    if (nome) dados.data = { nome }
    const { error } = await supabase.auth.updateUser(dados)
    if (!error && nome) {
      await supabase
        .from('perfis')
        .update({ nome })
        .eq('id', (await supabase.auth.getUser()).data.user?.id)
    }
    return { ok: !error, mensagem: mensagemDeErro(error) }
  }, [])

  const valor = {
    sessao,
    usuario: sessao?.user ?? null,
    carregando,
    entrar,
    sair,
    pedirRecuperacao,
    definirSenha,
  }

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useSessao() {
  const contexto = useContext(Contexto)
  if (!contexto) throw new Error('useSessao precisa estar dentro de ProvedorDeSessao.')
  return contexto
}
