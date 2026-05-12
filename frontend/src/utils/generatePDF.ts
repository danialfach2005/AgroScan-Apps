import * as Print from 'expo-print';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { formatWeight, formatCurrency } from './formatWeight';

interface SessionData {
  farmerName: string;
  commodity: string;
  pricePerKg: number;
  date: string;
  records: { index: number; weight: number; note?: string }[];
  totalWeight: number;
  totalBags: number;
}

export const generateSessionPDF = async (session: SessionData): Promise<string> => {
  const totalValue = session.totalWeight * session.pricePerKg;

  const rowsHTML = session.records
    .map(
      (r, i) => `
      <tr style="background:${i % 2 === 0 ? '#fff' : '#FFF7ED'}">
        <td style="padding:8px 12px;text-align:center;color:#6B7280">${r.index}</td>
        <td style="padding:8px 12px;font-weight:600;color:#111">${formatWeight(r.weight)} kg</td>
        <td style="padding:8px 12px;color:#6B7280">${r.note ?? '-'}</td>
      </tr>`
    )
    .join('');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        * { margin:0; padding:0; box-sizing:border-box; }
        body { font-family: -apple-system, Arial, sans-serif; color:#111; }
        .header { background:#F97316; color:white; padding:24px; }
        .header h1 { font-size:22px; font-weight:700; }
        .header p { font-size:13px; opacity:0.85; margin-top:4px; }
        .meta { padding:20px 24px; background:#FFF7ED; display:flex; gap:32px; flex-wrap:wrap; }
        .meta-item label { font-size:11px; color:#9CA3AF; }
        .meta-item p { font-size:15px; font-weight:600; color:#111; margin-top:2px; }
        table { width:calc(100% - 48px); margin:24px; border-collapse:collapse; }
        th { background:#F3F4F6; padding:10px 12px; font-size:12px; color:#6B7280; text-align:left; }
        .total-bar { background:#111; color:white; padding:16px 24px; margin-top:24px;
                     display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; }
        .total-bar .lbl { font-size:13px; opacity:0.75; }
        .total-bar .val { font-size:20px; font-weight:700; }
        .footer { padding:16px 24px; text-align:center; color:#9CA3AF; font-size:11px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>🌾 Agroscan — Nota Timbangan</h1>
        <p>Dibuat pada ${new Date().toLocaleString('id-ID')}</p>
      </div>
      <div class="meta">
        <div class="meta-item"><label>Petani</label><p>${session.farmerName}</p></div>
        <div class="meta-item"><label>Komoditas</label><p>${session.commodity}</p></div>
        <div class="meta-item"><label>Harga/kg</label><p>${formatCurrency(session.pricePerKg)}</p></div>
        <div class="meta-item"><label>Tanggal</label><p>${session.date}</p></div>
      </div>
      <table>
        <thead>
          <tr><th style="width:60px">No.</th><th>Berat</th><th>Catatan</th></tr>
        </thead>
        <tbody>${rowsHTML}</tbody>
      </table>
      <div class="total-bar">
        <div><div class="lbl">Total karung</div><div class="val">${session.totalBags} karung</div></div>
        <div><div class="lbl">Total berat</div><div class="val">${formatWeight(session.totalWeight)} kg</div></div>
        <div><div class="lbl">Total nilai</div><div class="val">${formatCurrency(totalValue)}</div></div>
      </div>
      <div class="footer">Dicetak via Agroscan · agroscan.id</div>
    </body>
    </html>
  `;

  const { uri } = await Print.printToFileAsync({ html, base64: false });
  return uri;
};

export const sharePDF = async (uri: string, filename: string) => {
  const dest = `${FileSystem.documentDirectory}${filename}.pdf`;
  await FileSystem.copyAsync({ from: uri, to: dest });
  await Sharing.shareAsync(dest, {
    mimeType: 'application/pdf',
    dialogTitle: 'Bagikan Nota Timbangan',
    UTI: 'com.adobe.pdf',
  });
};
