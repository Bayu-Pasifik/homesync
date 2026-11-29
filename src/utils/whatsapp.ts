import { content } from '../data/content';

/** Chat link with the message already filled in for one package. */
export function whatsappLink(packageId: string) {
  const { whatsapp, whatsappMessage } = content.site;
  const name = content.packages.find((item) => item.id === packageId)?.name ?? '';
  const message = whatsappMessage.replace('{package}', name);
  return `https://wa.me/${whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}
