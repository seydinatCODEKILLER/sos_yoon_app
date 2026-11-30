import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { profilService } from "../services/profilService";
import type { ProfilParticulier } from "../types/profil.types";

/**
 * Compte créé avec Google : enregistre le numéro sans code SMS (PUT /particulier/telephone).
 * Les erreurs sont gérées par le formulaire.
 */
export function useDefinirTelephone() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (nouveauTelephone: string) =>
      profilService.definirTelephone(nouveauTelephone),
    onSuccess: (profil) => {
      queryClient.setQueryData<ProfilParticulier>(["profil"], profil);
      // La session doit connaître le numéro : c'est elle qui autorise l'envoi d'une demande
      useAuthStore.getState().updateUser({
        telephone: profil.telephone,
        telephoneVerifie: profil.telephoneVerifie,
      });
    },
  });
}