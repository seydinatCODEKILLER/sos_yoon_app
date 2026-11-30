import { useId } from "react";
import type { LangueVocale } from "../types/demande.types";

const OPTIONS: { valeur: LangueVocale; libelle: string }[] = [
  { valeur: "FRANCAIS", libelle: "Français" },
  { valeur: "WOLOF", libelle: "Wolof" },
];

interface LangueVocaleChoixProps {
  valeur: LangueVocale;
  onChange: (langue: LangueVocale) => void;
  disabled?: boolean;
  libelle?: string;
}

/** « Je parle : Français | Wolof » : indique au backend comment transcrire le message vocal */
export function LangueVocaleChoix({
  valeur,
  onChange,
  disabled,
  libelle = "Je parle",
}: LangueVocaleChoixProps) {
  const nom = useId();

  return (
    <fieldset
      disabled={disabled}
      className="flex items-center justify-center gap-3 disabled:opacity-60"
    >
      <legend className="sr-only">{libelle}</legend>
      <span aria-hidden className="text-[13px] font-medium text-ink/60">
        {libelle} :
      </span>
      <div className="inline-flex rounded-full bg-ink/6 p-1">
        {OPTIONS.map((option) => {
          const choisie = valeur === option.valeur;
          return (
            <label
              key={option.valeur}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-signal ${
                choisie
                  ? "bg-white text-navy shadow-sm"
                  : "text-ink/55 hover:text-ink/80"
              }`}
            >
              <input
                type="radio"
                name={nom}
                value={option.valeur}
                checked={choisie}
                onChange={() => onChange(option.valeur)}
                className="sr-only"
              />
              {option.libelle}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}