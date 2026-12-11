// Moyen de paiement unique : Wave (API Checkout ou lien Wave Business).
export interface PaymentResult {
  provider: 'wave';
  redirectUrl?: string;
  amount?: number;
  reference?: string;
  auto?: boolean;
}

// À appeler directement dans le clic (avant tout await) : ouvre un onglet vide que
// followPayment remplira ensuite par le lien Wave, sans être bloqué par le navigateur.
export const openPaymentTab = (): Window | null => window.open('', '_blank');

// Ouvre Wave dans un autre onglet (lien direct : Wave ne renvoie rien au site, le client
// signale « J'ai payé » depuis son espace et le studio vérifie avant de valider). Mode API (auto) : redirection classique.
// Renvoie false si aucun lien n'a été fourni.
export const followPayment = (r: PaymentResult, tab?: Window | null): boolean => {
  if (!r.redirectUrl) { tab?.close(); return false; }
  if (r.auto === false) {
    if (tab && !tab.closed) tab.location.href = r.redirectUrl;
    else window.open(r.redirectUrl, '_blank');
    return false; // on reste sur le site (espace client)
  }
  tab?.close();
  window.location.href = r.redirectUrl;
  return true;
};
