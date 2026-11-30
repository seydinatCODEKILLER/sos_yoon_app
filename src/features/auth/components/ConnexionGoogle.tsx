import { useLayoutEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { CircleAlert, Loader2 } from "lucide-react";
import { toApiErreur } from "@/shared/lib/apiError";
import { getRouteForSession } from "@/shared/lib/getPostLoginRoute";
import { visiteurRoutes } from "@/features/demandes/lib/visiteurRoutes";
import { useDemandeEnAttente } from "@/features/demandes/store/demandeEnAttente.store";
import { authService } from "../service/authService";
import { useAuthStore } from "../store/auth.store";
import { authErrorMessage } from "../lib/authErrors";
import { GOOGLE_ACTIF } from "../lib/google";
import { CGU_VERSION } from "../lib/legal";

const LIEN_LEGAL = "underline underline-offset-2 hover:text-ink";

/** Codes pour lesquels le message du serveur est plus précis que le message générique */
const MESSAGE_SERVEUR = new Set(["COMPTE_EXISTANT", "EMAIL_DEJA_UTILISE"]);

interface Props {
  /** Libellé du bouton : « Se connecter avec Google » ou « S'inscrire avec Google » */
  mode: "connexion" | "inscription";
  /**
   * Mention des CGU sous le bouton. À désactiver quand la page affiche déjà
   * « En continuant, vous acceptez les CGU… » (page d'inscription).
   */
  afficherCgu?: boolean;
}

/**
 * « Continuer avec Google » pour les particuliers : pas de code SMS.
 * Le numéro de téléphone sera demandé avant l'envoi d'une demande.
 */
export function ConnexionGoogle({ mode, afficherCgu = true }: Props) {
  const navigate = useNavigate();
  const conteneur = useRef<HTMLDivElement>(null);
  const [largeur, setLargeur] = useState(320);
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  useLayoutEffect(() => {
    const l = conteneur.current?.offsetWidth;
    if (l) setLargeur(Math.min(400, Math.max(200, Math.floor(l))));
  }, []);

  if (!GOOGLE_ACTIF) return null;

  async function onSuccess(reponse: CredentialResponse) {
    if (!reponse.credential) {
      setErreur("La connexion Google a échoué. Réessayez.");
      return;
    }
    setErreur(null);
    setEnCours(true);
    try {
      const session = await authService.particulier.connexionGoogle({
        idToken: reponse.credential,
        cguAcceptees: true,
        versionCgu: CGU_VERSION,
      });
      useAuthStore.getState().setSession(session);

      const { demande, inscriptionPourDemande } =
        useDemandeEnAttente.getState();
      if (
        demande &&
        inscriptionPourDemande &&
        session.utilisateur.role === "PARTICULIER"
      ) {
        navigate(visiteurRoutes.envoi, { replace: true });
        return;
      }
      navigate(getRouteForSession(session.utilisateur.role, session.portee), {
        replace: true,
      });
    } catch (e) {
      const err = toApiErreur(e);
      setErreur(
        MESSAGE_SERVEUR.has(err.code) ? err.message : authErrorMessage(e),
      );
    } finally {
      setEnCours(false);
    }
  }

  return (
    <div className="w-full">
      <div className="my-6 flex items-center gap-3 text-xs font-medium uppercase tracking-wide text-ink/40">
        <span className="h-px flex-1 bg-ink/10" />
        ou
        <span className="h-px flex-1 bg-ink/10" />
      </div>

      <div
        ref={conteneur}
        className="relative flex min-h-11 w-full justify-center"
      >
        <GoogleLogin
          onSuccess={(r) => void onSuccess(r)}
          onError={() => setErreur("La connexion Google a échoué. Réessayez.")}
          text={mode === "inscription" ? "signup_with" : "signin_with"}
          theme="outline"
          size="large"
          shape="rectangular"
          logo_alignment="center"
          width={largeur}
        />
        {enCours && (
          <div className="absolute inset-0 grid place-items-center rounded-md bg-white/80">
            <Loader2
              className="size-5 animate-spin text-ink/60"
              aria-label="Connexion en cours"
            />
          </div>
        )}
      </div>

      {erreur && (
        <p
          role="alert"
          className="mt-3 flex items-start gap-2 text-sm text-red-600"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          {erreur}
        </p>
      )}

      {afficherCgu && (
        <p className="mt-3 text-center text-xs leading-relaxed text-ink/55">
          En continuant avec Google, vous acceptez les{" "}
          <Link to="/cgu" target="_blank" className={LIEN_LEGAL}>
            Conditions Générales d'Utilisation
          </Link>{" "}
          et la{" "}
          <Link to="/confidentialite" target="_blank" className={LIEN_LEGAL}>
            Politique de Confidentialité
          </Link>{" "}
          de SOS Yoon.
        </p>
      )}
    </div>
  );
}