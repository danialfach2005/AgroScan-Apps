import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { formatWeight } from './formatWeight';

interface SessionData {
  farmerName: string;
  commodity: string;
  pricePerKg: number;
  date: string;
  records: { index: number; weight: number; source?: string; note?: string; timestamp?: string }[];
  totalWeight: number;
  totalBags: number;
}

export const generateCSV = async (session: SessionData): Promise<void> => {
  const header = 'No,Berat (kg),Sumber,Catatan,Waktu\n';
  const rows = session.records
    .map(
      (r) =>
        `${r.index},${formatWeight(r.weight)},${r.source ?? 'scan'},"${r.note ?? ''}",${r.timestamp ?? '-'}`
    )
    .join('\n');

  const avg = session.totalBags > 0
    ? formatWeight(session.totalWeight / session.totalBags)
    : '0';

  const summary =
    `\n\nTotal Karung,${session.totalBags}\n` +
    `Total Berat (kg),${formatWeight(session.totalWeight)}\n` +
    `Rata-rata/karung,${avg}\n` +
    `Harga/kg,${session.pricePerKg}\n` +
    `Total Nilai,"Rp ${(session.totalWeight * session.pricePerKg).toLocaleString('id-ID')}"`;

  const csvContent = header + rows + summary;
  const safeFilename = session.farmerName.replace(/\s+/g, '_');
  const filename = `agroscan_${safeFilename}_${session.date}.csv`;
  const path = `${FileSystem.documentDirectory}${filename}`;

  await FileSystem.writeAsStringAsync(path, csvContent, {
    encoding: FileSystem.EncodingType.UTF8,
  });

  await Sharing.shareAsync(path, {
    mimeType: 'text/csv',
    dialogTitle: 'Simpan atau Bagikan CSV',
    UTI: 'public.comma-separated-values-text',
  });
};
