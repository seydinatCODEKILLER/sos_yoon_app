import { PreferencesLangueForm } from "../components/PreferencesLangueForm";
import { ProfilSousPage } from "../components/ProfilSousPage";
import { useProfil } from "../hooks/useProfil";

export default function PreferencesLanguePage() {
  const { data, isLoading, isError } = useProfil();

  return (
    <ProfilSousPage titre="Langue">
      <h2 className="text-[22px] font-bold text-navy">Langue préférée</h2>
      <p className="mt-2 mb-6 text-[15px] leading-snug text-ink/60">
        Choisissez la langue dans laquelle vous enregistrez vos demandes
        vocales. Nous l'utilisons pour bien comprendre ce que vous dites.
      </p>

      {isLoading && (
        // Même hauteur que le contenu final : pas de décalage
        <div className="h-48 animate-pulse rounded-2xl bg-ink/5" aria-hidden />
      )}
      {isError && (
        <p role="alert" className="text-[14px] text-red-600">
          Impossible de charger votre profil. Réessayez plus tard.
        </p>
      )}
      {data && <PreferencesLangueForm langueActuelle={data.languePreferee} />}
    </ProfilSousPage>
  );
}