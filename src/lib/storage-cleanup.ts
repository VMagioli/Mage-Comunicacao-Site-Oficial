import type { SupabaseClient } from '@supabase/supabase-js';

const BUCKET_NAME = 'blog-covers';
const PUBLIC_PREFIX = `/storage/v1/object/public/${BUCKET_NAME}/`;

export function extractStoragePathFromUrl(url?: string | null): string | null {
  if (!url) return null;
  const idx = url.indexOf(PUBLIC_PREFIX);
  if (idx === -1) return null;
  const path = url.slice(idx + PUBLIC_PREFIX.length).split('?')[0];
  return path ? decodeURIComponent(path) : null;
}

export async function removerImagensOrfasDoStorage(
  supabaseAdmin: SupabaseClient,
  urls: Array<string | null | undefined>
): Promise<void> {
  const paths = Array.from(
    new Set(
      urls
        .map((u) => extractStoragePathFromUrl(u))
        .filter((p): p is string => Boolean(p))
    )
  );

  if (paths.length === 0) return;

  try {
    await supabaseAdmin.storage.from(BUCKET_NAME).remove(paths);
  } catch {
    // Remoção de arquivo órfão é best-effort e não deve impedir exclusão do registro
  }
}
