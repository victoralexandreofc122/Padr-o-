// ===========================================================================
// Edge Function: convidar
//
// A unica peca deste projeto que roda em servidor — e ela existe por um motivo
// so: com o cadastro fechado, criar usuario exige a chave `service_role`, que
// jamais pode ir para um site estatico. Aqui ela fica no servidor do Supabase,
// atras de uma verificacao de que quem chamou e mesmo dono do negocio.
//
// Publicar:  supabase functions deploy convidar
// ===========================================================================

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const PAPEIS = ['dono', 'editor', 'leitor']

function responder(corpo: unknown, status = 200) {
  return new Response(JSON.stringify(corpo), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return responder({ erro: 'Método não permitido.' }, 405)

  const url = Deno.env.get('SUPABASE_URL')!
  const anon = Deno.env.get('SUPABASE_ANON_KEY')!
  const servico = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

  const autorizacao = req.headers.get('Authorization') ?? ''
  if (!autorizacao) return responder({ erro: 'Faça login para convidar alguém.' }, 401)

  let corpo: { negocioId?: string; email?: string; papel?: string; redirecionarPara?: string }
  try {
    corpo = await req.json()
  } catch {
    return responder({ erro: 'Corpo da requisição inválido.' }, 400)
  }

  const negocioId = String(corpo.negocioId ?? '').trim()
  const email = String(corpo.email ?? '').trim().toLowerCase()
  const papel = String(corpo.papel ?? 'editor')

  if (!negocioId) return responder({ erro: 'Informe o negócio.' }, 400)
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return responder({ erro: 'E-mail inválido.' }, 400)
  }
  if (!PAPEIS.includes(papel)) return responder({ erro: 'Papel desconhecido.' }, 400)

  // 1. Quem esta chamando? O cliente abaixo carrega o token de quem clicou,
  //    entao tudo o que ele fizer passa pelas mesmas regras da tela.
  const comoUsuario = createClient(url, anon, {
    global: { headers: { Authorization: autorizacao } },
  })

  const { data: sessao, error: erroSessao } = await comoUsuario.auth.getUser()
  if (erroSessao || !sessao?.user) {
    return responder({ erro: 'Sessão inválida. Entre de novo.' }, 401)
  }
  const convidadoPor = sessao.user.id

  if (sessao.user.email?.toLowerCase() === email) {
    return responder({ erro: 'Esse e-mail é o seu — você já tem acesso.' }, 400)
  }

  // 2. Só dono convida. A pergunta vai para o banco, que é a autoridade.
  const { data: ehDono, error: erroDono } = await comoUsuario.rpc('e_dono', {
    negocio: negocioId,
  })
  if (erroDono) return responder({ erro: erroDono.message }, 400)
  if (!ehDono) return responder({ erro: 'Só o dono do negócio pode convidar.' }, 403)

  // 3. Daqui para baixo, chave de serviço: criar usuário e gravar acesso são
  //    operações que nenhuma política de RLS deixaria o cliente fazer.
  const admin = createClient(url, servico, { auth: { persistSession: false } })

  const { data: jaExiste } = await admin
    .from('perfis')
    .select('id, email')
    .ilike('email', email)
    .maybeSingle()

  // 3a. Quem já tem conta entra direto na equipe — mandar um convite de
  //     cadastro para quem já é cadastrado só geraria um e-mail sem sentido.
  if (jaExiste) {
    const { error: erroMembro } = await admin
      .from('membros')
      .upsert(
        { negocio_id: negocioId, usuario_id: jaExiste.id, papel },
        { onConflict: 'negocio_id,usuario_id' }
      )
    if (erroMembro) return responder({ erro: erroMembro.message }, 400)

    await admin.from('convites').insert({
      negocio_id: negocioId,
      email,
      papel,
      status: 'aceito',
      convidado_por: convidadoPor,
      aceito_em: new Date().toISOString(),
    })

    return responder({
      status: 'adicionado',
      mensagem: `${email} já tinha conta e agora tem acesso a este negócio.`,
    })
  }

  // 3b. Quem ainda não tem conta recebe o e-mail de convite; o gatilho
  //     ao_criar_usuario transforma o convite em acesso quando a senha for
  //     definida.
  const redirecionarPara = corpo.redirecionarPara ?? undefined
  const { error: erroConvite } = await admin.auth.admin.inviteUserByEmail(email, {
    redirectTo: redirecionarPara,
  })
  if (erroConvite) return responder({ erro: erroConvite.message }, 400)

  // Convidar de novo antes de a pessoa aceitar não é erro: o e-mail foi
  // reenviado, e o convite pendente é atualizado em vez de duplicado. (Não dá
  // para usar `upsert` aqui: o índice que impede duplicata é parcial, só vale
  // para os pendentes, e o PostgREST exige uma restrição única simples.)
  const { data: pendente } = await admin
    .from('convites')
    .select('id')
    .eq('negocio_id', negocioId)
    .ilike('email', email)
    .eq('status', 'pendente')
    .maybeSingle()

  const { error: erroLinha } = pendente
    ? await admin
        .from('convites')
        .update({ papel, convidado_por: convidadoPor, criado_em: new Date().toISOString() })
        .eq('id', pendente.id)
    : await admin.from('convites').insert({
        negocio_id: negocioId,
        email,
        papel,
        status: 'pendente',
        convidado_por: convidadoPor,
      })

  if (erroLinha) return responder({ erro: erroLinha.message }, 400)

  return responder({
    status: 'convidado',
    mensagem: `Convite enviado para ${email}. O acesso começa quando a senha for definida.`,
  })
})
