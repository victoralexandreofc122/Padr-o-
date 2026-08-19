-- ===========================================================================
-- 0001 — Esquema
--
-- Tabelas normalizadas, e nao um JSON por negocio: com duas pessoas editando,
-- gravar o documento inteiro faria a ultima gravacao apagar o trabalho da
-- outra. Linha a linha, dois editores em insumos diferentes nao se atropelam.
--
-- A excecao deliberada sao os itens da ficha tecnica e o bloco de precificacao,
-- guardados em jsonb dentro de `produtos`: sao sempre lidos e escritos junto
-- com o produto e nunca consultados de forma cruzada, entao uma tabela a parte
-- so traria ordenacao e junção para nao ganhar nada.
-- ===========================================================================

create extension if not exists pgcrypto;

-- --------------------------------------------------------------------------
-- Pessoas e acesso
-- --------------------------------------------------------------------------

-- Espelho de auth.users. Existe porque auth.users nao e legivel pelo cliente,
-- e a tela de Equipe precisa mostrar quem sao os membros.
create table public.perfis (
  id        uuid primary key references auth.users (id) on delete cascade,
  email     text not null,
  nome      text,
  criado_em timestamptz not null default now()
);

create type public.papel_membro as enum ('dono', 'editor', 'leitor');

create table public.negocios (
  id            uuid primary key default gen_random_uuid(),
  nome          text not null default 'Novo negócio',
  segmento      text not null default 'generico',
  -- kWh, horas produtivas, metodo de rateio, margem e taxas padrao
  config        jsonb not null default '{}'::jsonb,
  criado_por    uuid references auth.users (id) on delete set null,
  criado_em     timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table public.membros (
  negocio_id uuid not null references public.negocios (id) on delete cascade,
  usuario_id uuid not null references auth.users (id) on delete cascade,
  papel      public.papel_membro not null default 'editor',
  criado_em  timestamptz not null default now(),
  primary key (negocio_id, usuario_id)
);
create index membros_por_usuario on public.membros (usuario_id);

create table public.convites (
  id            uuid primary key default gen_random_uuid(),
  negocio_id    uuid not null references public.negocios (id) on delete cascade,
  email         text not null,
  papel         public.papel_membro not null default 'editor',
  status        text not null default 'pendente'
                check (status in ('pendente', 'aceito', 'cancelado')),
  convidado_por uuid references auth.users (id) on delete set null,
  criado_em     timestamptz not null default now(),
  aceito_em     timestamptz
);

-- Um convite pendente por e-mail em cada negocio: convidar duas vezes atualiza,
-- nao duplica.
create unique index convites_pendentes_unicos
  on public.convites (negocio_id, lower(email))
  where status = 'pendente';

-- --------------------------------------------------------------------------
-- Cadastros do negocio
-- --------------------------------------------------------------------------

create table public.insumos (
  id                uuid primary key default gen_random_uuid(),
  negocio_id        uuid not null references public.negocios (id) on delete cascade,
  nome              text not null default '',
  categoria         text not null default 'materia-prima'
                    check (categoria in ('materia-prima', 'embalagem', 'outro')),
  fornecedor        text not null default '',
  compra_quantidade numeric,
  compra_unidade    text not null default 'kg',
  compra_preco      numeric,
  -- Perda e rendimento, nao acrescimo: 20% de perda em R$ 10/kg faz o quilo
  -- aproveitado custar R$ 12,50 — a divisao acontece no motor de calculo.
  perda_pct         numeric not null default 0,
  criado_em         timestamptz not null default now(),
  atualizado_em     timestamptz not null default now()
);
create index insumos_por_negocio on public.insumos (negocio_id);

-- Historico de preco: aqui e tabela de verdade, e nao mais um array embutido
-- no insumo, para dar para consultar a variacao sem carregar tudo.
create table public.precos_insumo (
  id         uuid primary key default gen_random_uuid(),
  insumo_id  uuid not null references public.insumos (id) on delete cascade,
  negocio_id uuid not null references public.negocios (id) on delete cascade,
  data       timestamptz not null default now(),
  preco      numeric,
  quantidade numeric,
  unidade    text,
  custo_base numeric
);
create index precos_por_insumo on public.precos_insumo (insumo_id, data);

create table public.pessoas (
  id             uuid primary key default gen_random_uuid(),
  negocio_id     uuid not null references public.negocios (id) on delete cascade,
  nome           text not null default '',
  funcao         text not null default '',
  modo           text not null default 'hora' check (modo in ('hora', 'mensal')),
  valor_hora     numeric,
  salario_mensal numeric,
  encargos_pct   numeric not null default 80,
  horas_mes      numeric not null default 176,
  criado_em      timestamptz not null default now(),
  atualizado_em  timestamptz not null default now()
);
create index pessoas_por_negocio on public.pessoas (negocio_id);

create table public.maquinas (
  id              uuid primary key default gen_random_uuid(),
  negocio_id      uuid not null references public.negocios (id) on delete cascade,
  nome            text not null default '',
  potencia_kw     numeric,
  -- Serve para manutencao, gas, combustivel e depreciacao por hora.
  manutencao_hora numeric not null default 0,
  criado_em       timestamptz not null default now(),
  atualizado_em   timestamptz not null default now()
);
create index maquinas_por_negocio on public.maquinas (negocio_id);

create table public.custos_fixos (
  id            uuid primary key default gen_random_uuid(),
  negocio_id    uuid not null references public.negocios (id) on delete cascade,
  nome          text not null default '',
  categoria     text not null default 'estrutura',
  valor_mensal  numeric,
  criado_em     timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
create index custos_fixos_por_negocio on public.custos_fixos (negocio_id);

create table public.produtos (
  id                     uuid primary key default gen_random_uuid(),
  negocio_id             uuid not null references public.negocios (id) on delete cascade,
  nome                   text not null default 'Novo produto',
  tipo                   text not null default 'produto'
                         check (tipo in ('produto', 'servico')),
  categoria              text not null default '',
  rendimento_quantidade  numeric not null default 1,
  rendimento_unidade     text not null default 'un',
  rendimento_descricao   text not null default '',
  -- Tempo ativo paga gente e puxa o rateio; tempo de espera (fermentacao,
  -- cura, secagem) entra so no ciclo de producao.
  tempo_ativo_min        numeric not null default 0,
  tempo_espera_min       numeric not null default 0,
  itens                  jsonb not null default '[]'::jsonb,
  precificacao           jsonb not null default '{}'::jsonb,
  criado_em              timestamptz not null default now(),
  atualizado_em          timestamptz not null default now()
);
create index produtos_por_negocio on public.produtos (negocio_id);

-- Fotos datadas do calculo, para comparar o custo de hoje com o de antes.
create table public.snapshots (
  id             uuid primary key default gen_random_uuid(),
  negocio_id     uuid not null references public.negocios (id) on delete cascade,
  produto_id     uuid references public.produtos (id) on delete set null,
  produto_nome   text not null default '',
  data           timestamptz not null default now(),
  custo_unitario numeric,
  custo_lote     numeric,
  custo_direto   numeric,
  rateio_fixos   numeric,
  rendimento     numeric,
  preco          numeric,
  lucro_unidade  numeric,
  margem_pct     numeric,
  criado_por     uuid references auth.users (id) on delete set null
);
create index snapshots_por_negocio on public.snapshots (negocio_id, data);

-- --------------------------------------------------------------------------
-- atualizado_em automatico
-- --------------------------------------------------------------------------

create or replace function public.tocar_atualizado_em()
returns trigger
language plpgsql
as $$
begin
  new.atualizado_em := now();
  return new;
end;
$$;

do $$
declare t text;
begin
  foreach t in array array[
    'negocios', 'insumos', 'pessoas', 'maquinas', 'custos_fixos', 'produtos'
  ] loop
    execute format(
      'create trigger %I_tocar before update on public.%I
         for each row execute function public.tocar_atualizado_em()',
      t, t
    );
  end loop;
end;
$$;

-- --------------------------------------------------------------------------
-- Novo usuario: cria o perfil e reivindica os convites do seu e-mail
-- --------------------------------------------------------------------------

create or replace function public.ao_criar_usuario()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfis (id, email, nome)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'nome', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;

  insert into public.membros (negocio_id, usuario_id, papel)
    select c.negocio_id, new.id, c.papel
      from public.convites c
     where lower(c.email) = lower(new.email)
       and c.status = 'pendente'
  on conflict (negocio_id, usuario_id) do nothing;

  update public.convites
     set status = 'aceito', aceito_em = now()
   where lower(email) = lower(new.email)
     and status = 'pendente';

  return new;
end;
$$;

create trigger ao_criar_usuario
  after insert on auth.users
  for each row execute function public.ao_criar_usuario();

-- O gatilho acima so cobre quem acabou de nascer. Quem ja tinha conta e foi
-- convidado depois precisa desta chamada, que o app faz a cada login.
create or replace function public.reivindicar_convites()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  meu_email text;
  quantos   integer;
begin
  select email into meu_email from auth.users where id = auth.uid();
  if meu_email is null then
    return 0;
  end if;

  insert into public.perfis (id, email, nome)
    select auth.uid(), meu_email, split_part(meu_email, '@', 1)
  on conflict (id) do nothing;

  insert into public.membros (negocio_id, usuario_id, papel)
    select c.negocio_id, auth.uid(), c.papel
      from public.convites c
     where lower(c.email) = lower(meu_email)
       and c.status = 'pendente'
  on conflict (negocio_id, usuario_id) do nothing;

  with aceitos as (
    update public.convites
       set status = 'aceito', aceito_em = now()
     where lower(email) = lower(meu_email)
       and status = 'pendente'
    returning 1
  )
  select count(*) into quantos from aceitos;

  return coalesce(quantos, 0);
end;
$$;

-- --------------------------------------------------------------------------
-- Criar negocio
--
-- Precisa ser funcao, e nao insert direto: quem acabou de criar o negocio
-- ainda nao e membro dele, entao um insert comum passaria pela politica de
-- escrita e esbarraria na de leitura na hora de devolver a linha. Aqui o
-- negocio e a linha de dono nascem na mesma transacao.
-- --------------------------------------------------------------------------

create or replace function public.criar_negocio(
  p_nome text,
  p_segmento text default 'generico',
  p_config jsonb default '{}'::jsonb
)
returns public.negocios
language plpgsql
security definer
set search_path = public
as $$
declare
  novo public.negocios;
begin
  if auth.uid() is null then
    raise exception 'É preciso estar autenticado para criar um negócio.';
  end if;

  insert into public.negocios (nome, segmento, config, criado_por)
  values (coalesce(nullif(p_nome, ''), 'Novo negócio'), p_segmento, p_config, auth.uid())
  returning * into novo;

  insert into public.membros (negocio_id, usuario_id, papel)
  values (novo.id, auth.uid(), 'dono');

  return novo;
end;
$$;
