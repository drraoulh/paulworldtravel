import { OPEN_BY_LINK } from '@/content/goethe';

export default function PreviewBanner() {
  return (
    <p className="bg-navy-deep px-5 py-2 text-center text-xs font-semibold text-white">
      {OPEN_BY_LINK ? 'Version en cours de relecture : quelques détails peuvent encore changer.' : 'Aperçu réservé à l’équipe : ces fiches ne sont pas encore visibles par les candidats.'}
    </p>
  );
}
