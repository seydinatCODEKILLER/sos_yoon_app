import { LoginFormShell } from "../components/LoginFormShell";
import { LoginParticulierForm } from "../components/LoginParticulierForm";
import { ConnexionGoogle } from "../components/ConnexionGoogle";

export function LoginParticulierPage() {
  return (
    <LoginFormShell
      profil="particulier"
      title="Connexion"
      subtitle="Espace particulier"
      registerTo="/register/particulier"
    >
      <LoginParticulierForm />
      <ConnexionGoogle mode="connexion" />
    </LoginFormShell>
  );
}