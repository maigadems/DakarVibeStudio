// Moyens de paiement : Wave (lien Wave Business / API Checkout) ou Orange Money (transfert vers le
// numéro du studio, vérifié à la main). Aucune réservation n'est validée sans paiement reçu.
import React, { useState } from 'react';
import { Check, Copy, Phone } from 'lucide-react';
import { cx, fcfa } from '../lib/format';
import { Alert, Button, Modal } from './ui';

export type PaymentMethod = 'wave' | 'orange_money';

export interface PaymentResult {
  provider: PaymentMethod;
  redirectUrl?: string;
  number?: string;
  amount?: number;
  reference?: string;
}

export const PaymentMethodPicker: React.FC<{ value: PaymentMethod; onChange: (m: PaymentMethod) => void; className?: string }> = ({ value, onChange, className }) => (
  <div className={cx('grid grid-cols-2 gap-2', className)} role="radiogroup" aria-label="Moyen de paiement">
    {([
      { id: 'wave', label: 'Wave', hint: 'Paiement en ligne', dot: 'bg-[#1DC8F2]' },
      { id: 'orange_money', label: 'Orange Money', hint: 'Transfert au studio', dot: 'bg-[#FF7900]' }
    ] as const).map((m) => (
      <button key={m.id} type="button" role="radio" aria-checked={value === m.id} onClick={() => onChange(m.id)}
        className={cx('rounded-2xl border p-3 text-left transition', value === m.id ? 'border-ember bg-ember/10 ring-1 ring-ember/40' : 'border-ink-600 bg-ink-900 hover:border-ember/50')}>
        <p className="flex items-center gap-2 text-sm font-semibold"><span className={cx('h-2.5 w-2.5 rounded-full', m.dot)} />{m.label}</p>
        <p className="mt-0.5 text-xs text-bone-400">{m.hint}</p>
      </button>
    ))}
  </div>
);

// Wave : redirection. Orange Money : instructions à l'écran.
export const followPayment = (r: PaymentResult, showOrangeMoney: (r: PaymentResult) => void) => {
  if (r.redirectUrl) { window.location.href = r.redirectUrl; return; }
  showOrangeMoney(r);
};

export const OrangeMoneyModal: React.FC<{ info: PaymentResult | null; onClose: () => void }> = ({ info, onClose }) => {
  const [copied, setCopied] = useState(false);
  if (!info) return null;
  const digits = String(info.number || '').replace(/\D/g, '').replace(/^221/, '');
  const copy = async () => {
    try { await navigator.clipboard.writeText(digits); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignoré */ }
  };
  return (
    <Modal open={!!info} onClose={onClose} size="sm" title="Payer par Orange Money"
      footer={<Button onClick={onClose}>J’ai compris</Button>}>
      <div className="space-y-4 text-sm">
        <p className="text-bone-300">Envoyez <strong className="text-bone-100">exactement {fcfa(info.amount || 0)}</strong> par Orange Money au numéro du studio :</p>
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#FF7900]/40 bg-[#FF7900]/10 p-4">
          <div>
            <p className="font-display text-xl font-semibold tracking-wide">{info.number}</p>
            <p className="text-xs text-bone-400">Westaf Records · Charles Mbaye Diagne</p>
          </div>
          <Button size="sm" variant="outline" onClick={copy} icon={copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}>{copied ? 'Copié' : 'Copier'}</Button>
        </div>
        <ol className="list-decimal space-y-1 pl-5 text-bone-300">
          <li>Composez <a className="font-semibold text-ember underline" href="tel:%23144%23">#144#</a> ou ouvrez l’application Max it.</li>
          <li>Choisissez « Transfert d’argent » et saisissez le numéro ci-dessus.</li>
          <li>Envoyez {fcfa(info.amount || 0)}{info.reference ? <> (référence de votre réservation : <strong>{info.reference}</strong>)</> : null}.</li>
        </ol>
        <Alert tone="info">
          Votre réservation sera confirmée <strong>dès que le studio aura vérifié la réception</strong> du paiement. Vous serez prévenu sur WhatsApp.
          Sans paiement reçu, rien n’est réservé.
        </Alert>
        <a className="flex items-center gap-2 text-xs text-bone-400 underline" href={`tel:+221${digits}`}><Phone className="h-3.5 w-3.5" />Une question ? Appelez le studio</a>
      </div>
    </Modal>
  );
};
