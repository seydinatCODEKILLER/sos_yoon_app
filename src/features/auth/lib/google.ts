/**
 * Client ID Google (public, ce n'est pas un secret). Fixé au moment du build.
 * Vide : le bouton « Continuer avec Google » n'est pas affiché.
 */
export const GOOGLE_CLIENT_ID: string =
  (import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined)?.trim() ?? "";

export const GOOGLE_ACTIF = GOOGLE_CLIENT_ID !== "";