// Location du studio pour les productions audiovisuelles et les séances photo.
// Réservation de créneaux à l'heure (service « location-studio »), même parcours que l'enregistrement.
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Camera, Clapperboard, Clock, Film, Megaphone, Mic, Podcast, ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import { api } from '../../lib/api';
import { fcfa } from '../../lib/format';
import { useAsync, useDocumentTitle, useReveal } from '../../lib/hooks';
import type { Service } from '../../lib/types';
import { PageHero } from '../../components/site/Chrome';

export const RENTAL_SLUG = 'location-studio';
const DEFAULT_PRICE = 50000;

const USES: { icon: React.ComponentType<{ className?: string }>; title: string; text: string }[] = [
  { icon: Clapperboard, title: 'Tournage de clips vidéo', text: 'Un espace calme et maîtrisé pour tourner vos scènes de clip, en solo ou avec votre équipe.' },
  { icon: Camera, title: 'Shooting photo', text: 'Portraits d’artiste, pochettes, visuels de communication : installez votre matériel et shootez.' },
  { icon: Megaphone, title: 'Vidéos promotionnelles', text: 'Annonces de sortie, teasers, contenus de marque : un cadre professionnel pour vos messages.' },
  { icon: Mic, title: 'Interviews', text: 'Recevez vos invités dans un lieu dédié, à l’abri du bruit, pour des échanges filmés.' },
  { icon: Podcast, title: 'Podcasts', text: 'Enregistrez et filmez vos épisodes dans un environnement pensé pour le son.' },
  { icon: Film, title: 'Contenus audiovisuels', text: 'Capsules pour les réseaux sociaux, sessions live, making-of : créez vos contenus sur place.' },
  { icon: Sparkles, title: 'Autres productions', text: 'Tout projet qui a besoin d’un espace de tournage. Un doute ? Contactez le studio avant de réserver.' }
];

const STEPS = [
  { icon: CalendarDays, title: 'Choisissez votre créneau', text: 'Sélectionnez le jour, l’heure de début et le nombre d’heures dont vous avez besoin.' },
  { icon: Wallet, title: 'Payez par Wave', text: 'Réglez le montant de la location sur Wave, puis cliquez sur « J’ai payé » dans votre espace.' },
  { icon: ShieldCheck, title: 'Le studio confirme', text: 'Dès que le paiement est vérifié, le créneau vous est réservé et vous êtes prévenu sur WhatsApp.' }
];

const StudioRental: React.FC = () => {
  useDocumentTitle('Location du studio');
  const ref = useReveal<HTMLDivElement>();
  const { data } = useAsync(() => api<{ services: Service[] }>('/public/services', { auth: false }), []);
  const service = data?.services.find((s) => s.slug === RENTAL_SLUG) || null;
  const price = service?.price || DEFAULT_PRICE;
  const bookUrl = `/reservation?service=${RENTAL_SLUG}`;

  return (
    <div ref={ref}>
      <PageHero eyebrow="Location du studio" title={<>Votre plateau pour <span className="serif-accent text-gradient">tourner et shooter.</span></>}
        text="Westaf Records met son studio à disposition des productions audiovisuelles et des séances photo. Réservez l’espace à l’heure, sur les créneaux de votre choix.">
        <div className="mt-9 flex animate-fade-up flex-col gap-4 sm:flex-row sm:items-center" style={{ animationDelay: '240ms' }}>
          <Link to={bookUrl} className="group/btn flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-ember to-crimson px-6 text-sm font-bold text-white shadow-lg shadow-ember/20">
            Réserver un créneau <ArrowRight className="h-4 w-4 transition group-hover/btn:translate-x-1" />
          </Link>
          <p className="text-sm text-bone-400"><span className="font-display text-xl font-semibold text-bone">{fcfa(price)}</span> / heure</p>
        </div>
      </PageHero>

      <section className="container-x pb-20">
        <div className="reveal mb-10 max-w-2xl">
          <p className="eyebrow">Utilisations</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Un espace pour vos productions</h2>
          <p className="mt-3 text-bone-400">Le studio s’adapte à vos projets d’image comme de son.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {USES.map(({ icon: Icon, title, text }, i) => (
            <article key={title} className="reveal rounded-3xl border border-ink-600/70 bg-ink-800/50 p-7" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-ember/30 bg-ember/10 text-ember"><Icon className="h-5 w-5" /></span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-bone-400">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-x pb-24">
        <div className="reveal grid overflow-hidden rounded-[2rem] border border-ink-600/70 bg-ink-800/60 lg:grid-cols-12">
          <div className="flex flex-col justify-center border-b border-ink-600/70 p-8 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
            <p className="eyebrow">Tarif</p>
            <p className="mt-4 font-display text-5xl font-semibold text-gradient">{fcfa(price)}</p>
            <p className="mt-2 text-lg text-bone-200">par heure de location</p>
            <ul className="mt-6 space-y-2.5 text-sm text-bone-400">
              <li className="flex items-center gap-2.5"><Clock className="h-4 w-4 shrink-0 text-ember" />De {service?.min_hours || 1} à {service?.max_hours || 16} h consécutives</li>
              <li className="flex items-center gap-2.5"><CalendarDays className="h-4 w-4 shrink-0 text-ember" />Disponibilités en temps réel</li>
              <li className="flex items-center gap-2.5"><ShieldCheck className="h-4 w-4 shrink-0 text-ember" />Créneau réservé après vérification du paiement</li>
            </ul>
          </div>
          <div className="p-8 sm:p-10 lg:col-span-7">
            <p className="eyebrow">Comment réserver</p>
            <ol className="mt-6 space-y-6">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ember/40 font-display text-sm font-semibold text-ember">{i + 1}</span>
                  <div>
                    <p className="flex items-center gap-2 font-semibold"><Icon className="h-4 w-4 text-ember" />{title}</p>
                    <p className="mt-1 text-sm text-bone-400">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col gap-3 border-t border-ink-600/70 pt-6 sm:flex-row sm:items-center">
              <Link to={bookUrl} className="group/btn flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-ember to-crimson px-6 text-sm font-bold text-white shadow-lg shadow-ember/20">
                Réserver un créneau <ArrowRight className="h-4 w-4 transition group-hover/btn:translate-x-1" />
              </Link>
              <Link to={`/contact?service=${encodeURIComponent('Location du studio')}`} className="text-center text-sm font-semibold text-bone-400 hover:text-ember">Une question ? Contactez le studio</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudioRental;
