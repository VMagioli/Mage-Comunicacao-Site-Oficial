import React from 'react';
import { createServerSupabaseClient } from '@/lib/supabase-server';
import { AdminSecurityPanel } from '@/src/components/admin/AdminSecurityPanel';

export const dynamic = 'force-dynamic';

export default async function AdminSegurancaPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return <AdminSecurityPanel userEmail={user?.email ?? ''} />;
}
