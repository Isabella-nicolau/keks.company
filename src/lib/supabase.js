import { createClient } from '@supabase/supabase-js'

/* ==========================================================================
   Conexão com o Supabase.
   As chaves ficam no arquivo .env.local (copie do .env.example).
   Se as chaves NÃO estiverem preenchidas, o site cai automaticamente no
   MODO SIMPLES e usa o catálogo de src/data/produtos.js.
   ========================================================================== */

const url = import.meta.env.VITE_SUPABASE_URL
const chave = import.meta.env.VITE_SUPABASE_ANON_KEY

export const temSupabase = Boolean(url && chave)

export const supabase = temSupabase ? createClient(url, chave) : null
