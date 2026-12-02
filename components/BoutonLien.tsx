import { Link } from "@/data/config";
import { Logo } from "@/components/Logos";
import Tampon from "@/components/Tampon";
import { marqueur, serif } from "@/components/polices";

// Un lien = une bulle : titre centré, logo à droite, tampon éventuel collé sur le bord haut.
export default function BoutonLien({ link }: { link: Link }) {
  const bientot = link.url === "#";

  if (bientot) {
    return (
      <li className="relative flex h-[60px] items-center justify-center rounded-full border border-dashed border-white/15">
        <span className={`${serif.className} text-[22px] text-white/45`}>{link.title}</span>
        <span
          className={`${marqueur.className} absolute right-5 text-[14px] text-white/75`}
          style={{ transform: "rotate(-4deg)" }}
        >
          bientôt
        </span>
      </li>
    );
  }

  return (
    <li className={link.tampon ? "mt-2" : ""}>
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-[60px] items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-colors duration-300 hover:bg-white/[0.09] hover:border-white/30"
      >
        <span className={`${serif.className} text-[22px] leading-none`}>{link.title}</span>
        {link.logo && (
          <span className="absolute right-5 top-1/2 -translate-y-1/2 flex items-center text-white/70 transition-colors group-hover:text-white">
            <Logo name={link.logo} width={link.logo === "leboncoin" ? 74 : 20} />
          </span>
        )}
        {link.tampon && (
          <span className="absolute -top-3 right-24">
            <Tampon texte={link.tampon} />
          </span>
        )}
      </a>
    </li>
  );
}
