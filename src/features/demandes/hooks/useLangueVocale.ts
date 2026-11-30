import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { profilService } from "@/features/profil/services/profilService";
import type { LangueVocale } from "../types/demande.types";

/**
 * Langue du message vocal : pré-remplie avec la langue préférée du profil
 * (particulier connecté), sinon le français. Le citoyen peut la changer avant l'envoi.
 */
export function useLangueVocale() {
  const estParticulier = useAuthStore(
    (s) => s.isAuthenticated && s.user?.role === "PARTICULIER",
  );
  // Même clé que le profil : la donnée est partagée avec l'écran Profil
  const { data: profil } = useQuery({
    queryKey: ["profil"],
    queryFn: () => profilService.obtenir(),
    enabled: estParticulier,
    staleTime: 5 * 60 * 1000,
  });
  const [choix, setChoix] = useState<LangueVocale | null>(null);

  const parDefaut: LangueVocale =
    profil?.languePreferee?.toUpperCase() === "WOLOF" ? "WOLOF" : "FRANCAIS";

  return { langue: choix ?? parDefaut, setLangue: setChoix };
}