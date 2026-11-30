import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Info, Loader2, Phone } from "lucide-react";
import { Label } from "@/shared/components/ui/label";
import { PhoneField } from "@/features/auth/components/PhoneField";
import {
  formatInternationalPhone,
  normalizeSnPhone,
  toInternationalPhone,
} from "@/features/auth/lib/phone";
import { authErrorMessage } from "@/features/auth/lib/authErrors";
import { toApiErreur } from "@/shared/lib/apiError";
import { toast } from "@/shared/lib/toast";
import {
  changerTelephoneSchema,
  type ChangerTelephoneValues,
} from "../schema/changerTelephone.schema";
import { useDefinirTelephone } from "../hooks/useDefinirTelephone";
import type { ProfilParticulier } from "../types/profil.types";

interface Props {
  /** Numéro déjà saisi (international), pour le corriger ; null s'il n'y en a pas */
  telephoneActuel?: string | null;
  libelleBouton?: string;
  onEnregistre?: (profil: ProfilParticulier) => void;
}

/**
 * Numéro d'un compte créé avec Google. Pas de code SMS pour l'instant :
 * le numéro est enregistré tel quel, et le professionnel l'utilisera pour appeler.
 */
export function TelephoneCompteGoogleForm({
  telephoneActuel = null,
  libelleBouton = "Enregistrer mon numéro",
  onEnregistre,
}: Props) {
  const { mutateAsync, isPending } = useDefinirTelephone();

  const form = useForm<ChangerTelephoneValues>({
    resolver: zodResolver(changerTelephoneSchema),
    defaultValues: {
      telephone: telephoneActuel ? normalizeSnPhone(telephoneActuel) : "",
    },
  });
  const erreur = form.formState.errors.telephone;

  const onSubmit = form.handleSubmit(async (values) => {
    const nouveau = toInternationalPhone(values.telephone);
    try {
      const profil = await mutateAsync(nouveau);
      toast.success("Numéro enregistré", formatInternationalPhone(nouveau));
      onEnregistre?.(profil);
    } catch (e) {
      const err = toApiErreur(e);
      if (err.code === "TELEPHONE_DEJA_UTILISE" || err.code === "VALIDATION_ERREUR") {
        form.setError("telephone", { message: authErrorMessage(e) });
      } else {
        toast.error(authErrorMessage(e));
      }
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex w-full flex-col text-left">
      <div className="space-y-1.5">
        <Label htmlFor="telephone-google" className="text-[15px] font-semibold text-navy">
          Numéro de téléphone
        </Label>
        <PhoneField
          id="telephone-google"
          invalid={!!erreur}
          disabled={isPending}
          {...form.register("telephone")}
        />
        {/* Hauteur réservée : pas de décalage quand l'erreur apparaît */}
        <p
          role={erreur ? "alert" : undefined}
          className={`min-h-5 text-sm ${erreur ? "text-red-600" : "text-ink/50"}`}
        >
          {erreur?.message ?? "Le professionnel qui prend votre demande vous appellera sur ce numéro."}
        </p>
      </div>

      <div className="mt-3 flex items-start gap-3 rounded-2xl border border-ink/10 bg-ink/3 px-5 py-4">
        <Info className="mt-0.5 size-5 shrink-0 text-navy" aria-hidden />
        <p className="text-[14px] leading-snug text-ink/70">
          Vérifiez bien votre numéro : un numéro faux empêche le professionnel de
          vous joindre. Vous pourrez le corriger dans votre profil.
        </p>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-signal px-6 text-[15px] font-semibold text-paper shadow-[0_8px_22px_rgba(249,97,13,0.32)] transition hover:brightness-105 disabled:opacity-60"
      >
        {isPending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> Enregistrement…
          </>
        ) : (
          <>
            <Phone className="size-4" aria-hidden /> {libelleBouton}
          </>
        )}
      </button>
    </form>
  );
}