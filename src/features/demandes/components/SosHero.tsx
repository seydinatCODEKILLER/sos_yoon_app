import { motion, useReducedMotion } from "motion/react";
import {
  BookOpen,
  Gavel,
  Handshake,
  Landmark,
  Scale,
  ScrollText,
  Stamp,
  type LucideIcon,
} from "lucide-react";

/**
 * Deux orbites de mini-icônes « justice » qui gravitent autour du bouton SOS,
 * en sens opposés et à des vitesses différentes.
 * Le conteneur fait 288 px (size-72), le bouton 160 px (size-40) :
 * les rayons sont choisis pour que les pastilles ne touchent ni le bouton ni le bord.
 */
type OrbiteConfig = {
  rayon: number; // px, du centre du bouton au centre des pastilles
  duree: number; // secondes pour un tour complet
  sens: 1 | -1; // 1 = sens horaire, -1 = sens inverse
  taille: number; // diamètre des pastilles, px
  decalage: number; // angle de départ, degrés
  couleur: string; // couleur des icônes
  icones: LucideIcon[];
};

const ORBITES: OrbiteConfig[] = [
  {
    rayon: 102,
    duree: 30,
    sens: 1,
    taille: 30,
    decalage: 0,
    couleur: "text-signal",
    icones: [Scale, Gavel, Stamp], // balance, marteau, tampon du notaire
  },
  {
    rayon: 130,
    duree: 46,
    sens: -1,
    taille: 32,
    decalage: 45,
    couleur: "text-navy",
    icones: [Landmark, ScrollText, Handshake, BookOpen], // tribunal, acte, accord, code
  },
];

function Orbite({
  rayon,
  duree,
  sens,
  taille,
  decalage,
  couleur,
  icones,
  anime,
}: OrbiteConfig & { anime: boolean }) {
  const tour = 360 * sens;
  const transition = { duration: duree, repeat: Infinity, ease: "linear" } as const;

  return (
    <>
      {/* Trajectoire, en pointillés très légers */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-dashed border-signal/20"
        style={{
          width: rayon * 2,
          height: rayon * 2,
          marginLeft: -rayon,
          marginTop: -rayon,
        }}
      />

      {/* Le plateau tourne ; chaque pastille tourne en sens inverse pour que l'icône reste droite */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        initial={{ rotate: 0 }}
        animate={anime ? { rotate: tour } : { rotate: 0 }}
        transition={anime ? transition : { duration: 0 }}
      >
        {icones.map((Icone, i) => {
          const angle = (360 / icones.length) * i + decalage;
          return (
            <div
              key={i}
              className="absolute left-1/2 top-1/2"
              style={{ transform: `rotate(${angle}deg) translateY(-${rayon}px)` }}
            >
              <motion.span
                className={`grid place-items-center rounded-full bg-white shadow-[0_4px_14px_rgba(23,22,48,0.12)] ring-1 ring-signal/25 ${couleur}`}
                style={{
                  width: taille,
                  height: taille,
                  marginLeft: -taille / 2,
                  marginTop: -taille / 2,
                }}
                initial={{ rotate: -angle }}
                animate={anime ? { rotate: -angle - tour } : { rotate: -angle }}
                transition={anime ? transition : { duration: 0 }}
              >
                <Icone className="size-4" strokeWidth={1.8} />
              </motion.span>
            </div>
          );
        })}
      </motion.div>
    </>
  );
}

export function SosHero({
  onClick,
  compact = false,
}: {
  onClick: () => void;
  compact?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const anime = !reduceMotion;

  return (
    <div
      className={`flex flex-col items-center text-center ${
        compact ? "py-2" : "flex-1 justify-center py-6"
      }`}
    >
      <div className="relative grid size-72 place-items-center">
        {ORBITES.map((o, i) => (
          <Orbite key={i} {...o} anime={anime} />
        ))}

        <motion.button
          type="button"
          onClick={onClick}
          aria-label="SOS — Trouver un professionnel du droit"
          whileHover={reduceMotion ? undefined : { scale: 1.04 }}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          className="relative z-10 flex size-40 flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_30%,#ff7d22,#e8580a)] text-paper shadow-[0_0_70px_10px_rgba(249,97,13,0.35)] outline-none focus-visible:ring-4 focus-visible:ring-signal/40"
        >
          <span className="font-display text-4xl font-bold tracking-wider">
            SOS
          </span>
          <span className="mt-1 max-w-[11ch] text-balance text-[13px] leading-snug text-paper/90">
            Urgence juridique
          </span>
        </motion.button>
      </div>

      <p className="mt-4 text-base font-semibold text-ink">
        Trouver un professionnel du droit
      </p>
      <p className="mt-1 max-w-xs text-pretty text-sm text-ink/55">
        Avocat, huissier, notaire ou juriste-conseil, près de vous
      </p>
    </div>
  );
}