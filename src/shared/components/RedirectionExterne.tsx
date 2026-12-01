import { useEffect, type ReactNode } from "react";
import { ExternalLink, Loader2 } from "lucide-react";

/**
 * Ouvre une application externe à la place d'une page du front.
 * - `url` renseignée : redirection immédiate (le bouton « Retour » ramène à la page précédente de SOS Yoon).
 * - `url` vide : la page intégrée (`children`) s'affiche comme avant.
 */
export function RedirectionExterne({
  url,
  nom,
  children,
}: {
  url: string | undefined;
  nom: string;
  children: ReactNode;
}) {
  useEffect(() => {
    // replace : on ne laisse pas cette page de transition dans l'historique
    if (url) window.location.replace(url);
  }, [url]);

  if (!url) return <>{children}</>;

  return (
    <div className="grid min-h-dvh place-items-center bg-paper px-6 text-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="size-7 animate-spin text-signal" aria-hidden />
        <p className="text-[15px] text-ink/70">Ouverture de {nom}…</p>
        <a
          href={url}
          className="inline-flex items-center gap-2 text-sm font-semibold text-signal underline underline-offset-2"
        >
          Ouvrir {nom}
          <ExternalLink className="size-4" aria-hidden />
        </a>
      </div>
    </div>
  );
}