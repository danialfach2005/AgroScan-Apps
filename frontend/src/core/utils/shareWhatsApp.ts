import { Linking, Share } from 'react-native';

export const shareToWhatsApp = async (
  message: string,
  phoneNumber?: string
): Promise<void> => {
  const encoded = encodeURIComponent(message);

  if (phoneNumber) {
    const url = `whatsapp://send?phone=${phoneNumber}&text=${encoded}`;
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
      return;
    }
  }

  const waUrl = `whatsapp://send?text=${encoded}`;
  const canOpenWA = await Linking.canOpenURL(waUrl);

  if (canOpenWA) {
    await Linking.openURL(waUrl);
  } else {
    await Share.share({ message, title: 'Nota Timbangan Agroscan' });
  }
};
