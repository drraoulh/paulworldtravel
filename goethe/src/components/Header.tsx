'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { AuthChangeEvent, Session } from '@supabase/supabase-js';
import { getSupabase } from '@/lib/supabase/client';
import { LEVELS } from '@/content/goethe';
import { contact } from '@/content/contact';
import Icon from './Icon';

const nav = [
  { href: '/guide/', label: 'Guide des examens' },
  { href: '/#preparations', label: 'Préparations' },
  { href: '/#methode', label: 'La méthode' },
  { href: '/#questions', label: 'Questions' },
];

/** Whether a visitor is signed in, to show "Mon espace" instead of "Connexion". */
function useSignedIn() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }: { data: { session: Session | null } }) => setSignedIn(Boolean(data.session)));
    const { data } = supabase.auth.onAuthStateChange((_e: AuthChangeEvent, session: Session | null) => setSignedIn(Boolean(session)));
    return () => data.subscription.unsubscribe();
  }, []);
  return signedIn;
}

export default function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const signedIn = useSignedIn();
  const account = signedIn ? { href: '/espace/', label: 'Mon espace' } : { href: '/connexion/', label: 'Connexion' };
  const close = () => menu.current?.close();
  return <>
    <a href="#main" className="sr-only z-[100] bg-white p-3 focus:not-sr-only focus:fixed">Aller au contenu</a>
    <header className="sticky top-0 z-40 border-b border-rule bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="Paul World Travel Deutsch, accueil" className="flex shrink-0 items-center gap-2">
          <Image src="/brand/symbole-nav.png" alt="" width={42} height={35} className="h-9 w-auto" />
          <span className="text-sm font-bold leading-tight text-navy">Paul World Travel<span className="block text-xs font-semibold text-green-ink">Allemand A1 à C2</span></span>
        </Link>
        <nav aria-label="Navigation principale" className="ml-4 hidden items-center gap-6 text-[13px] font-bold uppercase tracking-wide text-navy lg:flex">
          <div className="group relative">
            <button className="flex items-center gap-1 uppercase" aria-haspopup="true">Niveaux <Icon name="chevron" className="h-3.5 w-3.5" /></button>
            <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-2 rounded-xl border border-rule bg-white p-2 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {LEVELS.map((l) => <Link key={l.slug} href={`/niveaux/${l.slug}/`} className="block rounded-lg px-3 py-2 normal-case tracking-normal hover:bg-mist"><span className="font-bold">Niveau {l.code}</span><span className="block text-xs font-normal text-slate">{l.uses[0]}</span></Link>)}
            </div>
          </div>
          {nav.map((n) => <Link key={n.href} href={n.href} className="hover:text-green-ink">{n.label}</Link>)}
        </nav>
        <Link href={account.href} className="ml-auto hidden text-[13px] font-bold uppercase tracking-wide text-navy hover:text-green-ink sm:inline">{account.label}</Link>
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="hidden rounded-full bg-green px-5 py-2.5 text-sm font-bold text-navy-deep hover:bg-green-hover sm:inline-flex">Être recontacté</a>
        <button onClick={() => menu.current?.showModal()} aria-label="Ouvrir le menu" className="ml-auto rounded-lg p-2 text-navy sm:ml-0 lg:hidden"><Icon name="menu" className="h-6 w-6" /></button>
      </div>
    </header>
    <dialog ref={menu} aria-label="Menu" className="inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-80 max-w-[90vw] border-0 bg-white p-5 shadow-2xl backdrop:bg-navy/40" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="mb-6 flex justify-end"><button aria-label="Fermer le menu" onClick={close} className="p-2 text-navy"><Icon name="close" className="h-6 w-6" /></button></div>
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-green-ink">Niveaux</p>
      <ul className="mt-2 space-y-1">{LEVELS.map((l) => <li key={l.slug}><Link href={`/niveaux/${l.slug}/`} onClick={close} className="block rounded-lg px-3 py-2 font-bold text-navy hover:bg-mist">Niveau {l.code}</Link></li>)}</ul>
      <ul className="mt-6 space-y-1 border-t border-rule pt-4">{nav.map((n) => <li key={n.href}><Link href={n.href} onClick={close} className="block rounded-lg px-3 py-2 font-semibold text-navy hover:bg-mist">{n.label}</Link></li>)}</ul>
      <Link href={account.href} onClick={close} className="mt-6 block rounded-full border-2 border-navy p-3 text-center font-bold text-navy">{account.label}</Link>
      <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-3 block rounded-full bg-green p-3 text-center font-bold text-navy-deep">Être recontacté</a>
    </dialog>
  </>;
}
