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
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2">
          <Link href={owner ? '/admin/' : '/'} className="flex min-w-0 items-center gap-2.5 font-semibold tracking-tight text-night">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/symbole.png" alt="" width={480} height={393} className="h-10 w-auto shrink-0" />
            <span className="truncate text-[15px] sm:text-base">Paul World Travel<span className="hidden font-normal text-slate sm:inline"> · Équipe</span></span>
          </Link>
          <div className="ml-auto flex items-center gap-3 text-sm sm:order-3">
            <span className="hidden text-slate md:inline">{member.full_name}</span>
            <form action={signOut}>
              <button className="inline-flex min-h-10 items-center rounded border border-rule px-3 text-night hover:bg-paper">
                <span className="sm:hidden">Quitter</span><span className="hidden sm:inline">Se déconnecter</span>
              </button>
            </form>
          </div>
          <nav className="-mx-1 flex w-full gap-1 overflow-x-auto text-sm sm:mx-0 sm:w-auto">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="inline-flex min-h-10 items-center whitespace-nowrap rounded px-3 text-slate hover:bg-paper hover:text-night">{l.label}</Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-5 sm:py-6">{children}</main>
    </div>
  );
}
