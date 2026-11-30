import { Smartphone } from "lucide-react";
import { TelephoneCompteGoogleForm } from "@/features/profil/components/TelephoneCompteGoogleForm";

interface Props {
  /** Phrase sous le titre (ex. « Votre demande est conservée… ») */
  texte?: string;
  libelleBouton?: string;
}

/**
 * Compte créé avec Google, sans numéro : on le demande avant toute demande.
 * Une fois enregistré, la session est mise à jour et la page parente reprend d'elle-même.
 */
export function TelephoneRequis({
  texte = "Avant de raconter votre situation, indiquez le numéro sur lequel un professionnel pourra vous appeler.",
  libelleBouton,
}: Props) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center px-5 pt-6 pb-10 text-center md:pt-12">
      <span className="grid size-14 place-items-center rounded-full bg-signal/10 text-signal">
        <Smartphone className="size-7" aria-hidden />
      </span>
      <h2 className="mt-5 text-[24px] leading-tight font-bold text-navy">
        Votre numéro de téléphone
      </h2>
      <p className="mt-2 mb-6 text-[15px] leading-snug text-ink/60">{texte}</p>
      <TelephoneCompteGoogleForm libelleBouton={libelleBouton} />
    </div>
  );
}