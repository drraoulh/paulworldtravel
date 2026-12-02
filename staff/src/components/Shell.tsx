import Link from 'next/link';
import { signOut } from '@/app/actions';
import type { Member } from '@/lib/auth';

export default function Shell({ member, children }: { member: Member; children: React.ReactNode }) {
  const owner = member.role === 'owner';
  const links = owner
    ? [{ href: '/admin/', label: 'Tableau de bord' }, { href: '/admin/equipe/', label: 'Équipe' }]
    : [{ href: '/', label: 'Ma caisse' }];
  return (
    <div className="min-h-screen">
      <header className="border-b border-rule bg-night text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link href={owner ? '/admin/' : '/'} className="font-semibold tracking-tight">
            Paul World Travel <span className="font-normal text-white/70">· Équipe</span>
          </Link>
          <nav className="flex gap-1 text-sm">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="rounded px-2.5 py-1.5 text-white/85 hover:bg-white/10 hover:text-white">{l.label}</Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3 text-sm">
            <span className="text-white/80">{member.full_name}</span>
            <form action={signOut}><button className="rounded border border-white/30 px-2.5 py-1.5 hover:bg-white/10">Se déconnecter</button></form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </div>
  );
}
