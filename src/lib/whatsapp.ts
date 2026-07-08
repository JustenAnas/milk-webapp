// WhatsApp business number (replace with real number)
export const WHATSAPP_NUMBER = "919580995904";

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
