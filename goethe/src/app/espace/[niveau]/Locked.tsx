import Link from 'next/link';
import Icon from '@/components/Icon';
import { Container } from '@/components/ui';

export default function Locked({ code }: { code: string }) {
  return (
    <section className="bg-mist py-16">
      <Container className="max-w-xl text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy"><Icon name="lock" className="h-6 w-6" /></span>
        <h1 className="mt-4 text-2xl font-extrabold text-navy-deep">Les cours {code} ouvrent bientôt</h1>
        <p className="mt-3 text-slate">Notre formateur relit les fiches avant leur mise en ligne. Vous serez prévenu par email et sur WhatsApp dès leur ouverture.</p>
        <Link href="/espace/" className="mt-6 inline-flex rounded-full border-2 border-navy px-6 py-2.5 text-sm font-bold text-navy hover:bg-navy hover:text-white">Retour à mon espace</Link>
      </Container>
    </section>
  );
}
