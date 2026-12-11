// Mise en avant de la location du studio sur l'accueil : visuel « viseur de caméra » animé
// (aucune photo), tarif, utilisations qui défilent et accès direct à la réservation de créneaux.
// Animations limitées à transform / opacity (fluides, GPU) et coupées si l'appareil demande moins
// d'animations (prefers-reduced-motion).
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Clapperboard, Film, Megaphone, Mic, Podcast, Sparkles } from 'lucide-react';
import { fcfa } from '../../lib/format';

const USES = ['Clips vidéo', 'Shooting photo', 'Vidéos promotionnelles', 'Interviews', 'Podcasts', 'Contenus audiovisuels'];
const ORBIT = [Clapperboard, Camera, Mic, Podcast, Megaphone, Film];

// Compteur de temps façon caméra (HH:MM:SS:II), seul ce petit composant se met à jour
const Timecode: React.FC = () => {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setT((v) => v + 1), 1000);
    return () => window.clearInterval(id);
  }, []);
  const p = (n: number) => String(n).padStart(2, '0');
  return <span className="tabular-nums">{p(Math.floor(t / 3600))}:{p(Math.floor(t / 60) % 60)}:{p(t % 60)}:00</span>;
};

const Viewfinder: React.FC = () => (
  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-ink-600/70 bg-ink-900">
    {/* Halos lumineux */}
    <div className="pointer-events-none absolute -left-10 top-6 h-56 w-56 animate-glow rounded-full bg-ember/25 blur-[80px] motion-reduce:animate-none" />
    <div className="pointer-events-none absolute -right-10 bottom-0 h-56 w-56 animate-glow rounded-full bg-crimson/25 blur-[80px] [animation-delay:2s] motion-reduce:animate-none" />
    {/* Grille des tiers */}
    <div className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)', backgroundSize: '33.333% 33.333%' }} />
    {/* Coins du viseur */}
    {['left-5 top-5 border-l-2 border-t-2', 'right-5 top-5 border-r-2 border-t-2', 'left-5 bottom-5 border-l-2 border-b-2', 'right-5 bottom-5 border-r-2 border-b-2'].map((c) => (
      <span key={c} className={`pointer-events-none absolute h-8 w-8 rounded-[3px] border-bone/70 ${c}`} />
    ))}
    {/* REC + timecode */}
    <div className="absolute left-9 top-9 flex items-center gap-2 font-display text-xs font-semibold tracking-widest text-bone">
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inset-0 animate-ring rounded-full bg-crimson motion-reduce:animate-none" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-crimson" />
      </span>
      REC
    </div>
    <div className="absolute right-9 top-9 font-display text-xs font-semibold tracking-widest text-bone-400"><Timecode /></div>
    <div className="absolute bottom-9 left-9 font-display text-[10px] font-semibold uppercase tracking-widest2 text-bone-600">4K · 25 ips</div>
    <div className="absolute bottom-9 right-9 font-display text-[10px] font-semibold uppercase tracking-widest2 text-bone-600">Westaf Records</div>

    {/* Cible centrale et icônes en orbite */}
    <div className="absolute left-1/2 top-1/2 h-[62%] w-[62%] max-h-72 max-w-72 -translate-x-1/2 -translate-y-1/2">
      <div className="absolute inset-0 rounded-full border border-dashed border-ember/30 animate-spin-slower motion-reduce:animate-none" />
      <div className="absolute inset-[18%] rounded-full border border-ember/20" />
      <div className="absolute inset-0 animate-spin-slow motion-reduce:animate-none">
        {ORBIT.map((Icon, i) => {
          const a = (i / ORBIT.length) * Math.PI * 2;
          return (
            <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(a) * 50}%`, top: `${50 + Math.sin(a) * 50}%` }}>
              {/* Contre-rotation : les icônes restent droites */}
              <span className="flex h-10 w-10 animate-spin-slow items-center justify-center rounded-2xl border border-ember/30 bg-ink-800/90 text-ember shadow-lg shadow-black/40 [animation-direction:reverse] motion-reduce:animate-none sm:h-11 sm:w-11">
                <Icon className="h-[18px] w-[18px]" />
              </span>
            </span>
          );
        })}
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex h-20 w-20 animate-breathe items-center justify-center rounded-full bg-gradient-to-br from-ember to-crimson shadow-2xl shadow-ember/40 motion-reduce:animate-none">
          <Clapperboard className="h-8 w-8 text-white" />
        </div>
      </div>
    </div>
  </div>
);

export const RentalSpotlight: React.FC<{ price?: number | null }> = ({ price }) => (
  <section className="relative overflow-hidden border-y border-ink-600/60 bg-ink-900 py-24 sm:py-32">
    <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-ember/10 blur-[130px]" />
    <div className="container-x relative">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="reveal rise lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-ember/30 bg-ember/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ember-400">
            <Sparkles className="h-3.5 w-3.5" />Nouveau · Location du studio
          </span>
          <h2 className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-5xl">
            Votre plateau de <span className="serif-accent text-gradient">tournage</span> à Dakar.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone-400">
            Clips, shootings photo, vidéos promotionnelles, interviews, podcasts : louez le studio à l’heure pour toutes vos productions audiovisuelles.
          </p>
          <div className="mt-8 flex items-end gap-3">
            <span className="font-display text-5xl font-semibold text-gradient">{fcfa(price || 50000)}</span>
            <span className="pb-2 text-bone-400">/ heure</span>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/reservation?service=location-studio" className="group relative flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-ember to-crimson px-8 text-[15px] font-bold text-white shadow-xl shadow-ember/30 transition hover:shadow-ember/50">
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/30 to-transparent motion-reduce:hidden" />
              Réserver un créneau <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link to="/location-studio" className="flex h-14 items-center justify-center gap-2 rounded-full border border-ember/60 px-8 text-[15px] font-semibold text-ember-400 transition hover:bg-ember hover:text-white">
              En savoir plus
            </Link>
          </div>
        </div>
        <div className="reveal rise lg:col-span-6" style={{ transitionDelay: '120ms' }}>
          <Viewfinder />
        </div>
      </div>
    </div>

    {/* Utilisations qui défilent */}
    <div className="relative mt-16 overflow-hidden" aria-hidden>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-900 to-transparent" />
      <div className="flex w-max animate-marquee gap-4 motion-reduce:animate-none" style={{ animationDuration: '30s' }}>
        {[...USES, ...USES, ...USES, ...USES].map((u, i) => (
          <span key={i} className="flex items-center gap-3 rounded-full border border-ink-600/70 bg-ink-800/60 px-5 py-2.5 text-sm font-semibold text-bone-200">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" />{u}
          </span>
        ))}
      </div>
    </div>
  </section>
);
