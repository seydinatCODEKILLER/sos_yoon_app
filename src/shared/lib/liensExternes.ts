/**
 * Adresses des interfaces du dev IA (Soxna Yoon, SOS Yoon Pro), fixées au build.
 * Vides : les pages intégrées au front s'affichent comme avant.
 */
export const LIENS_EXTERNES = {
  soxna:
    (import.meta.env.VITE_SOXNA_PAGE_URL as string | undefined)?.trim() ||
    undefined,
  chatbotPro:
    (import.meta.env.VITE_CHATBOT_PRO_PAGE_URL as string | undefined)?.trim() ||
    undefined,
};