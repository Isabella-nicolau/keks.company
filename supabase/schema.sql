-- ===========================================================================
-- KEKS COMPANY ® — banco de dados da loja (Supabase / PostgreSQL)
--
-- COMO USAR:
--   1. Crie um projeto em https://supabase.com
--   2. Abra "SQL Editor" > "New query"
--   3. Cole ESTE ARQUIVO INTEIRO e clique em RUN
--   4. Vá em Storage e confirme que o bucket "produtos" foi criado e está público
--   5. Vá em Authentication > Users > "Add user" e crie SEU login do painel
--   6. Copie a URL e a chave anon (Settings > API) pro arquivo .env.local
-- ===========================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Tabelas
-- ---------------------------------------------------------------------------
create table if not exists public.produtos (
  id          uuid primary key default gen_random_uuid(),
  nome        text not null,
  preco       numeric(10, 2) not null check (preco >= 0),
  categoria   text not null default 'camiseta',
  descricao   text not null default '',
  cores       text[] not null default '{}',
  fotos       text[] not null default '{}',
  destaque    boolean not null default false,
  ativo       boolean not null default true,
  criado_em   timestamptz not null default now()
);

-- estoque separado por tamanho (P, M, G, GG, ÚNICO...)
create table if not exists public.estoque (
  id          uuid primary key default gen_random_uuid(),
  produto_id  uuid not null references public.produtos (id) on delete cascade,
  tamanho     text not null,
  quantidade  integer not null default 0 check (quantidade >= 0),
  unique (produto_id, tamanho)
);

create index if not exists estoque_produto_idx on public.estoque (produto_id);

-- ---------------------------------------------------------------------------
-- Segurança (RLS): qualquer visitante LÊ o catálogo, só quem tem login ESCREVE
-- ---------------------------------------------------------------------------
alter table public.produtos enable row level security;
alter table public.estoque  enable row level security;

drop policy if exists "catalogo publico" on public.produtos;
create policy "catalogo publico"
  on public.produtos for select
  to anon, authenticated
  using (ativo = true or auth.role() = 'authenticated');

drop policy if exists "estoque publico" on public.estoque;
create policy "estoque publico"
  on public.estoque for select
  to anon, authenticated
  using (true);

drop policy if exists "admin gerencia produtos" on public.produtos;
create policy "admin gerencia produtos"
  on public.produtos for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "admin gerencia estoque" on public.estoque;
create policy "admin gerencia estoque"
  on public.estoque for all
  to authenticated
  using (true)
  with check (true);

-- ---------------------------------------------------------------------------
-- Baixa automática de estoque
-- Recebe a lista de itens do pedido e desconta tudo de uma vez.
-- Se faltar UMA peça, o pedido inteiro é recusado (nada é descontado).
-- ---------------------------------------------------------------------------
create or replace function public.baixar_estoque(p_itens jsonb)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  item record;
begin
  for item in
    select (e ->> 'produto_id')::uuid as produto_id,
           e ->> 'tamanho'            as tamanho,
           (e ->> 'quantidade')::int  as quantidade
    from jsonb_array_elements(p_itens) as e
  loop
    if item.quantidade is null or item.quantidade <= 0 then
      raise exception 'QUANTIDADE_INVALIDA';
    end if;

    -- o "quantidade >= item.quantidade" garante que dois pedidos simultâneos
    -- não levem a mesma peça: quem chegar depois não encontra linha e o
    -- pedido inteiro é cancelado.
    update public.estoque
       set quantidade = quantidade - item.quantidade
     where produto_id = item.produto_id
       and tamanho    = item.tamanho
       and quantidade >= item.quantidade;

    if not found then
      raise exception 'ESTOQUE_INSUFICIENTE (produto % / tamanho %)',
        item.produto_id, item.tamanho;
    end if;
  end loop;
end;
$$;

grant execute on function public.baixar_estoque(jsonb) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Storage das fotos
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('produtos', 'produtos', true)
on conflict (id) do nothing;

drop policy if exists "fotos publicas" on storage.objects;
create policy "fotos publicas"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'produtos');

drop policy if exists "admin sobe fotos" on storage.objects;
create policy "admin sobe fotos"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'produtos');

drop policy if exists "admin apaga fotos" on storage.objects;
create policy "admin apaga fotos"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'produtos');

-- ---------------------------------------------------------------------------
-- Exemplo de cadastro (opcional — dá pra apagar).
-- Depois use o painel do site (#/admin) pra cadastrar as peças de verdade.
-- ---------------------------------------------------------------------------
with nova as (
  insert into public.produtos (nome, preco, categoria, descricao, cores, fotos, destaque)
  values (
    'Camiseta KEKS Preta',
    89.90,
    'camiseta',
    'Malha pesada 100% algodão, corte oversized.',
    array['Preto'],
    array['/produtos/camiseta-preta-frente.svg', '/produtos/camiseta-preta-costas.svg'],
    true
  )
  returning id
)
insert into public.estoque (produto_id, tamanho, quantidade)
select nova.id, t.tamanho, t.quantidade
from nova,
     (values ('P', 6), ('M', 9), ('G', 4), ('GG', 2)) as t(tamanho, quantidade);
