-- ===========================================================================
-- 0002 — Regras de acesso (RLS)
--
-- Quem protege os dados e este arquivo, nao o JavaScript: a chave "anon" que
-- vai embutida no site e publica, e qualquer pessoa pode chamar a API com ela.
-- Sem politica, a tabela fica invisivel; com politica, cada linha so aparece
-- para quem e membro do negocio dela.
--
-- As tres funcoes abaixo sao `security definer` de proposito. Uma politica em
-- `membros` que consultasse `membros` entraria em recursao infinita — e a
-- armadilha classica de RLS no Supabase. Rodando como dona da funcao, a
-- consulta passa por fora do RLS e a recursao desaparece.
-- ===========================================================================

create or replace function public.e_membro(negocio uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.membros m
     where m.negocio_id = negocio and m.usuario_id = auth.uid()
  );
$$;

create or replace function public.pode_editar(negocio uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.membros m
     where m.negocio_id = negocio
       and m.usuario_id = auth.uid()
       and m.papel in ('dono', 'editor')
  );
$$;

create or replace function public.e_dono(negocio uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.membros m
     where m.negocio_id = negocio
       and m.usuario_id = auth.uid()
       and m.papel = 'dono'
  );
$$;

-- Duas pessoas se enxergam quando dividem algum negocio. É o que permite a
-- tela de Equipe mostrar nome e e-mail dos colegas, e nada além disso.
create or replace function public.compartilha_negocio(outro uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
      from public.membros meu
      join public.membros dele on dele.negocio_id = meu.negocio_id
     where meu.usuario_id = auth.uid()
       and dele.usuario_id = outro
  );
$$;

-- --------------------------------------------------------------------------
-- Liga o RLS em tudo
-- --------------------------------------------------------------------------

alter table public.perfis         enable row level security;
alter table public.negocios       enable row level security;
alter table public.membros        enable row level security;
alter table public.convites       enable row level security;
alter table public.insumos        enable row level security;
alter table public.precos_insumo  enable row level security;
alter table public.pessoas        enable row level security;
alter table public.maquinas       enable row level security;
alter table public.custos_fixos   enable row level security;
alter table public.produtos       enable row level security;
alter table public.snapshots      enable row level security;

-- --------------------------------------------------------------------------
-- Perfis
-- --------------------------------------------------------------------------

create policy "perfil visivel para mim e para quem divide negocio comigo"
  on public.perfis for select
  using (id = auth.uid() or public.compartilha_negocio(id));

create policy "posso editar meu proprio perfil"
  on public.perfis for update
  using (id = auth.uid())
  with check (id = auth.uid());

-- --------------------------------------------------------------------------
-- Negocios
--
-- Nao ha politica de INSERT: negocio se cria pela funcao criar_negocio(), que
-- grava o negocio e a linha de dono na mesma transacao.
-- --------------------------------------------------------------------------

create policy "membro ve o negocio"
  on public.negocios for select
  using (public.e_membro(id));

create policy "dono e editor alteram o negocio"
  on public.negocios for update
  using (public.pode_editar(id))
  with check (public.pode_editar(id));

create policy "so o dono apaga o negocio"
  on public.negocios for delete
  using (public.e_dono(id));

-- --------------------------------------------------------------------------
-- Membros e convites — mexer em acesso e coisa de dono
-- --------------------------------------------------------------------------

create policy "membro ve quem mais participa"
  on public.membros for select
  using (public.e_membro(negocio_id));

create policy "dono adiciona membros"
  on public.membros for insert
  with check (public.e_dono(negocio_id));

create policy "dono muda papeis"
  on public.membros for update
  using (public.e_dono(negocio_id))
  with check (public.e_dono(negocio_id));

-- O dono remove quem quiser; qualquer pessoa pode sair sozinha do negocio.
create policy "dono remove membros, e cada um pode sair"
  on public.membros for delete
  using (public.e_dono(negocio_id) or usuario_id = auth.uid());

create policy "dono ve os convites"
  on public.convites for select
  using (public.e_dono(negocio_id));

create policy "dono convida"
  on public.convites for insert
  with check (public.e_dono(negocio_id));

create policy "dono cancela convite"
  on public.convites for update
  using (public.e_dono(negocio_id))
  with check (public.e_dono(negocio_id));

create policy "dono apaga convite"
  on public.convites for delete
  using (public.e_dono(negocio_id));

-- --------------------------------------------------------------------------
-- Cadastros e produtos — ler para todo membro, escrever para dono e editor
--
-- O mesmo trio de politicas se repete em cada tabela filha; o laco abaixo
-- evita seis blocos identicos e garante que nenhuma tabela fique de fora.
-- --------------------------------------------------------------------------

do $$
declare t text;
begin
  foreach t in array array[
    'insumos', 'precos_insumo', 'pessoas', 'maquinas',
    'custos_fixos', 'produtos', 'snapshots'
  ] loop
    execute format(
      'create policy "membro le %1$s" on public.%1$I for select
         using (public.e_membro(negocio_id))', t);
    execute format(
      'create policy "editor cria %1$s" on public.%1$I for insert
         with check (public.pode_editar(negocio_id))', t);
    execute format(
      'create policy "editor altera %1$s" on public.%1$I for update
         using (public.pode_editar(negocio_id))
         with check (public.pode_editar(negocio_id))', t);
    execute format(
      'create policy "editor apaga %1$s" on public.%1$I for delete
         using (public.pode_editar(negocio_id))', t);
  end loop;
end;
$$;

-- --------------------------------------------------------------------------
-- Tempo real
--
-- Sem isto, a alteracao de um colega so aparece ao recarregar a pagina. As
-- mensagens continuam passando pelo RLS: cada cliente so recebe evento das
-- linhas que ele ja teria permissao de ler.
-- --------------------------------------------------------------------------

alter publication supabase_realtime add table public.negocios;
alter publication supabase_realtime add table public.insumos;
alter publication supabase_realtime add table public.pessoas;
alter publication supabase_realtime add table public.maquinas;
alter publication supabase_realtime add table public.custos_fixos;
alter publication supabase_realtime add table public.produtos;
alter publication supabase_realtime add table public.membros;
