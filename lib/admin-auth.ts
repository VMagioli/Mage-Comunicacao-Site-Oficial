import { createClient } from '@supabase/supabase-js';

const ADMIN_EMAILS = [
  'vitor@magecomunicacao.com.br',
  'lana@magecomunicacao.com.br',
  'magioli@magecomunicacao.com.br',
] as const;

export const ADMIN_SESSION_COOKIE = 'mage_admin_alive';

export function verificarSeEhAdmin(email?: string | null): boolean {
  if (!email) return false;
  const emailNormalizado = email.trim().toLowerCase();
  return ADMIN_EMAILS.some((emailAdmin) => emailAdmin === emailNormalizado);
}

/**
 * Validação em profundidade: verifica primeiro na tabela `public.admin_users` no banco
 * e faz fallback seguro para a allowlist de e-mails caso a tabela ainda não tenha sido criada.
 */
export async function verificarAdminNoBanco(
  userId?: string | null,
  email?: string | null
): Promise<boolean> {
  if (!userId || !email) return false;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (url && serviceKey) {
    try {
      const supabaseAdmin = createClient(url, serviceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });

      const { data, error } = await supabaseAdmin
        .from('admin_users')
        .select('user_id')
        .eq('user_id', userId)
        .maybeSingle();

      if (!error) {
        return Boolean(data);
      }
      // Se a tabela ainda não existir (42P01), cai no fallback abaixo
    } catch {
      // Fallback abaixo
    }
  }

  return verificarSeEhAdmin(email);
}
