export const STORE_NAME = "Cadu Imports";
export const STORE_ADDRESS = "Av. Marginal Maria Chica, 958 - Penápolis/SP";
export const STORE_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE_ADDRESS)}`;
export const WHATSAPP_DISPLAY = "(18) 99194-9189";
export const WHATSAPP_NUMBER = "5518991949189";
export const INSTAGRAM_HANDLE = "@caduimports23";
export const INSTAGRAM_URL = "https://www.instagram.com/caduimports23/";

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
