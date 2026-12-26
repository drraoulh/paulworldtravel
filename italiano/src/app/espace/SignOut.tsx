'use client';

import { getSupabase } from '@/lib/supabase/client';

export default function SignOut() {
  const out = async () => {
    await getSupabase()?.auth.signOut();
    window.location.assign('/');
  };
  return <button onClick={out} className="rounded-full border-2 border-navy px-5 py-2 text-sm font-bold text-navy hover:bg-navy hover:text-white">Me déconnecter</button>;
}
