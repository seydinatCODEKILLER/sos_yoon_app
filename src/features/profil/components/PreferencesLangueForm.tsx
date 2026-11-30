import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Info, Loader2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { toast } from "@/shared/lib/toast";
import { useModifierLangue } from "../hooks/useProfil";
import { profilRoutes } from "../lib/profilRoutes";
import type { LanguePreferee } from "../types/profil.types";

const OPTIONS: { valeur: LanguePreferee; titre: string; description: string }[] = [
  {
    valeur: "FRANCAIS",
    titre: "Français",
    description: "Vos messages vocaux sont compris en français.",
  },
  {
    valeur: "WOLOF",
    titre: "Wolof",
    description: "Vos messages vocaux sont compris en wolof, puis traduits pour le professionnel.",
  },
];

/** Une langue non choisie est traitée comme le français par le backend */
function normaliser(langue: string | null): LanguePreferee {
  return langue?.toUpperCase() === "WOLOF" ? "WOLOF" : "FRANCAIS";
}

export function PreferencesLangueForm({
  langueActuelle,
}: {
  langueActuelle: string | null;
}) {
  const navigate = useNavigate();
  const { mutateAsync: modifier, isPending } = useModifierLangue();
  const initiale = normaliser(langueActuelle);
  const [langue, setLangue] = useState<LanguePreferee>(initiale);
  // Une langue jamais choisie (null) mérite d'être enregistrée même sans changement visible
  const inchange = langue === initiale && langueActuelle !== null;

  async function enregistrer() {
    if (inchange) {
      navigate(profilRoutes.accueil);
      return;
    }
    try {
      await modifier(langue);
      toast.success("Langue enregistrée.");
      navigate(profilRoutes.accueil, { replace: true });
    } catch {
      toast.error("Impossible d'enregistrer. Réessayez.");
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <fieldset disabled={isPending}>
        <legend className="sr-only">Langue préférée</legend>
        <div className="divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-white shadow-sm">
          {OPTIONS.map((option) => {
            const choisie = langue === option.valeur;
            return (
              <label
                key={option.valeur}
                className="flex cursor-pointer items-start justify-between gap-4 px-5 py-5 transition-colors first:rounded-t-2xl last:rounded-b-2xl hover:bg-ink/2 has-focus-visible:outline-2 has-focus-visible:outline-signal"
              >
                <input
                  type="radio"
                  name="langue"
                  value={option.valeur}
                  checked={choisie}
                  onChange={() => setLangue(option.valeur)}
                  className="sr-only"
                />
                <span>
                  <span className="block text-[16px] leading-snug font-semibold text-navy">
                    {option.titre}
                  </span>
                  <span className="mt-1 block text-[14px] leading-snug text-ink/60">
                    {option.description}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={`mt-1 grid size-6 shrink-0 place-items-center rounded-full border-2 transition-colors ${
                    choisie ? "border-signal bg-signal text-paper" : "border-ink/25"
                  }`}
                >
                  {choisie && <Check className="size-3.5" strokeWidth={3} />}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-ink/10 bg-ink/3 px-5 py-4">
        <Info className="mt-0.5 size-5 shrink-0 text-navy" aria-hidden />
        <p className="text-[14px] leading-snug text-ink/70">
          Le professionnel peut toujours écouter votre message vocal original.
          Vous pouvez changer de langue à tout moment.
        </p>
      </div>

      <Button
        type="button"
        onClick={enregistrer}
        disabled={isPending || inchange}
        className="mt-6 h-14 w-full rounded-xl bg-signal px-6 text-[15px] font-semibold text-paper shadow-[0_8px_22px_rgba(249,97,13,0.32)] hover:bg-signal/90 disabled:opacity-50 disabled:shadow-none"
      >
        {isPending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Enregistrement…
          </>
        ) : (
          "Enregistrer la langue"
        )}
      </Button>
    </div>
  );
}