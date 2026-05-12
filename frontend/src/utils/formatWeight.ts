export const formatWeight = (kg: number, decimals = 2): string =>
  kg.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export const formatCurrency = (amount: number): string =>
  `Rp ${amount.toLocaleString('id-ID')}`;

export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

export const formatTime = (iso: string): string =>
  new Date(iso).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
