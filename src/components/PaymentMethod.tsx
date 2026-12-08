// Moyen de paiement unique : Wave (API Checkout ou lien Wave Business). Aucune réservation
// n'est validée sans paiement reçu.
export interface PaymentResult {
  provider: 'wave';
  redirectUrl?: string;
  amount?: number;
  reference?: string;
}

// Redirige vers Wave. Renvoie false si aucun lien n'a été fourni.
export const followPayment = (r: PaymentResult): boolean => {
  if (!r.redirectUrl) return false;
  window.location.href = r.redirectUrl;
  return true;
};
