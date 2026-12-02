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
      <header className="border-b border-rule bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link href={owner ? '/admin/' : '/'} className="flex items-center gap-2.5 font-semibold tracking-tight text-night">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/symbole.png" alt="" width={480} height={393} className="h-10 w-auto" />
            <span>Paul World Travel <span className="font-normal text-slate">· Équipe</span></span>
          </Link>
          <nav className="flex gap-1 text-sm">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="rounded px-2.5 py-1.5 text-slate hover:bg-paper hover:text-night">{l.label}</Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3 text-sm">
            <span className="text-slate">{member.full_name}</span>
            <form action={signOut}><button className="rounded border border-rule px-2.5 py-1.5 text-night hover:bg-paper">Se déconnecter</button></form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </div>
  );
}
