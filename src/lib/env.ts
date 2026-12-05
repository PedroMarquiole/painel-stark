/**
 * Demonstração pública (NEXT_PUBLIC_PAINEL_DEMO=1): telas com dados fictícios, sem login.
 * Serve para mostrar o painel a um cliente sem expor nenhum dado real. Ative SÓ num deploy
 * separado da demonstração; o painel real não tem essa variável e continua exigindo login.
 */
export const DEMO = process.env.NEXT_PUBLIC_PAINEL_DEMO === "1"
  // Deploy da branch `demonstracao` na Vercel: o site real publica a partir da main, então nunca entra aqui
  || process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF === "demonstracao";

/**
 * Dados fictícios locais, sem Supabase: no desenvolvimento (PAINEL_OFFLINE=1 com `next dev`)
 * ou na demonstração pública. Em ambos, as telas usam fixtures e nada é gravado.
 */
export const OFFLINE = (process.env.PAINEL_OFFLINE === "1" && process.env.NODE_ENV !== "production") || DEMO;

// Projeto Supabase do painel. Endereço e chave publishable são públicos (vão para o navegador;
// a RLS protege os dados), então servem de padrão quando a hospedagem não define as variáveis.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://vposmagsttyfngdgetxl.supabase.co";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_MeZCXM1Bs7BweInLT8zW_g_Ra4JR7yD";
