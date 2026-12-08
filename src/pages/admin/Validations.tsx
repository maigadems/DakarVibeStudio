// Onglet « Validations » : tous les paiements à vérifier (Orange Money, Wave sans API, espèces).
// Un clic ouvre la réservation : « Paiement reçu » => le système valide ; « Paiement non reçu » => refusé.
import React, { useState } from 'react';
import { CheckCircle2, RefreshCw } from 'lucide-react';
import { api } from '../../lib/api';
import { useAsync, useDocumentTitle } from '../../lib/hooks';
import { cx, fDate, fDateShort, fRange, fcfa, fTime } from '../../lib/format';
import { Badge, Button, Empty, ErrorState, PageHeader, Spinner } from '../../components/ui';
import { ReservationDetail } from './Reservations';

interface ValidationItem {
  type: 'initial' | 'balance' | 'milestone';
  reservation_id: string;
  nom: string;
  telephone: string;
  service_name: string;
  statut: string;
  start_at: string | null;
  end_at: string | null;
  amount: number;
  montant_total: number;
  method: 'wave' | 'orange_money' | 'especes' | 'studio';
  created_at: string;
}

const METHOD: Record<ValidationItem['method'], { label: string; cls: string }> = {
  wave: { label: 'Wave', cls: 'bg-[#1DC8F2]/15 text-[#7FE3FA] border-[#1DC8F2]/40' },
  orange_money: { label: 'Orange Money', cls: 'bg-[#FF7900]/15 text-[#FFB066] border-[#FF7900]/40' },
  especes: { label: 'Espèces', cls: 'bg-sage/15 text-[#B9DCC9] border-sage/40' },
  studio: { label: 'Saisie studio', cls: 'bg-ink-700 text-bone-300 border-ink-600' }
};
const TYPE: Record<ValidationItem['type'], string> = { initial: 'Réservation', balance: 'Solde', milestone: 'Étape de commande' };

export const AdminValidations: React.FC = () => {
  useDocumentTitle('Validations');
  const { data, loading, error, reload } = useAsync(() => api<{ items: ValidationItem[] }>('/admin/validations').then((r) => r.items), []);
  const [openId, setOpenId] = useState<string | null>(null);
  const items = data || [];

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Paiements" title="Validations"
        subtitle="Paiements à vérifier. Ouvrez une ligne, vérifiez la réception sur Wave Business ou Orange Money, puis approuvez (le système valide) ou refusez."
        actions={<Button variant="subtle" size="sm" onClick={reload} icon={<RefreshCw className="h-4 w-4" />}>Actualiser</Button>} />

      {loading && <Spinner />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {!loading && !error && !items.length && (
        <Empty icon={<CheckCircle2 className="h-6 w-6" />} title="Rien à valider" text="Aucun paiement en attente de vérification." />
      )}

      {!!items.length && (
        <div className="card divide-y divide-ink-600/70 overflow-hidden">
          {items.map((it) => (
            <button key={`${it.type}-${it.reservation_id}-${it.created_at}`} type="button" onClick={() => setOpenId(it.reservation_id)}
              className="flex w-full flex-col gap-3 p-4 text-left transition hover:bg-ink-800/60 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{it.nom}</p>
                  <span className={cx('rounded-full border px-2 py-0.5 text-[11px] font-semibold', METHOD[it.method].cls)}>{METHOD[it.method].label}</span>
                  <Badge tone={it.type === 'initial' ? 'amber' : 'blue'}>{TYPE[it.type]}</Badge>
                  {it.statut === 'expiree' && <Badge tone="neutral">Délai dépassé</Badge>}
                </div>
                <p className="mt-1 truncate text-sm text-bone-400">
                  {it.service_name}{it.start_at ? ` · ${fDate(it.start_at)} · ${fRange(it.start_at, it.end_at)}` : ''} · +{String(it.telephone).replace(/^\+/, '')}
                </p>
                <p className="mt-0.5 text-xs text-bone-600">Demandé le {fDateShort(it.created_at)} à {fTime(it.created_at)}</p>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                <p className="font-display text-xl font-semibold">{fcfa(it.amount)}</p>
                <span className="rounded-full bg-ember px-3 py-1.5 text-xs font-semibold text-white">Vérifier</span>
              </div>
            </button>
          ))}
        </div>
      )}

      <ReservationDetail id={openId} onClose={() => { setOpenId(null); reload(); }} onChanged={reload} />
    </div>
  );
};

export default AdminValidations;
