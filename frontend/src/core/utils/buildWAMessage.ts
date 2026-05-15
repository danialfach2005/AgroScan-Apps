import { formatWeight, formatCurrency, formatDate } from './formatWeight';

interface SessionData {
  farmerName: string;
  commodity: string;
  pricePerKg: number;
  date: string;
  records: { index: number; weight: number; note?: string }[];
  totalWeight: number;
  totalBags: number;
}

export const buildWANota = (session: SessionData): string => {
  const totalValue = session.totalWeight * session.pricePerKg;
  const avg = (session.totalWeight / session.totalBags).toFixed(2);
  const formattedDate = formatDate(session.date);

  return (
    `🌾 *NOTA TIMBANGAN AGROSCAN*\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `👤 Petani    : ${session.farmerName}\n` +
    `🌿 Komoditas : ${session.commodity}\n` +
    `📅 Tanggal   : ${formattedDate}\n` +
    `💰 Harga/kg  : ${formatCurrency(session.pricePerKg)}\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `📦 Jumlah karung : *${session.totalBags} karung*\n` +
    `⚖️  Total berat   : *${formatWeight(session.totalWeight)} kg*\n` +
    `📊 Rata-rata/krg  : ${avg} kg\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `💵 *TOTAL NILAI : ${formatCurrency(totalValue)}*\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `_Dikirim via Agroscan 🌾_`
  );
};
